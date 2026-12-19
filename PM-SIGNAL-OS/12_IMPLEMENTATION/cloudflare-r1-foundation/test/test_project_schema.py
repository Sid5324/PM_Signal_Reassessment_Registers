"""Synthetic SQLite contract checks, not a deployed D1 or API security test."""

from concurrent.futures import ThreadPoolExecutor
from contextlib import closing
from pathlib import Path
import sqlite3
import tempfile
import threading
import unittest


SCHEMA = Path(__file__).resolve().parents[1] / "migrations" / "0001_project_context.sql"
NOW = "2026-12-19T00:00:00.000Z"
GUARDED_EDIT = """UPDATE pmsig_r1_projects SET name=?, revision=revision+1
    WHERE workspace_id=? AND project_id=? AND revision=? AND archived=0
    AND EXISTS (SELECT 1 FROM pmsig_r1_memberships m
      WHERE m.workspace_id=pmsig_r1_projects.workspace_id AND m.user_id=?
        AND m.active=1 AND m.role IN ('owner','editor'))"""


def seed(db):
    db.execute("PRAGMA foreign_keys = ON")
    db.executescript(SCHEMA.read_text(encoding="utf-8"))
    for workspace in ("ws-a", "ws-b"):
        db.execute("INSERT INTO pmsig_r1_workspaces (workspace_id,name,created_at) VALUES (?,?,?)", (workspace, workspace, NOW))
    db.executemany("INSERT INTO pmsig_r1_memberships (workspace_id,user_id,role,active) VALUES (?,?,?,?)", [
        ("ws-a", "alice", "owner", 1), ("ws-a", "bob", "editor", 1),
        ("ws-a", "visitor", "viewer", 1), ("ws-a", "revoked", "editor", 0),
        ("ws-b", "mallory", "owner", 1),
    ])
    db.executemany("INSERT INTO pmsig_r1_projects (project_id,workspace_id,name,research_question,created_at,updated_at) VALUES (?,?,?,?,?,?)", [
        ("p1", "ws-a", "Research", "What matters?", NOW, NOW),
        ("p2", "ws-b", "Other", "What matters?", NOW, NOW),
    ])
    db.commit()


class ProjectSchemaTests(unittest.TestCase):
    def setUp(self):
        self.db = sqlite3.connect(":memory:")
        seed(self.db)

    def tearDown(self):
        self.db.close()

    def test_create_edit_archive_and_restore_keeps_products(self):
        self.db.execute("INSERT INTO pmsig_r1_project_products VALUES (?,?,?,?,?)", ("ws-a", "p1", 1, "Atlas", "atlas"))
        self.assertEqual(self.db.execute(GUARDED_EDIT, ("Updated", "ws-a", "p1", 0, "bob")).rowcount, 1)
        self.db.execute("UPDATE pmsig_r1_projects SET archived=1 WHERE workspace_id=? AND project_id=?", ("ws-a", "p1"))
        self.assertEqual(self.db.execute(GUARDED_EDIT, ("No change", "ws-a", "p1", 1, "alice")).rowcount, 0)
        self.assertEqual(self.db.execute("SELECT name FROM pmsig_r1_project_products WHERE project_id=?", ("p1",)).fetchone(), ("Atlas",))
        self.db.execute("UPDATE pmsig_r1_projects SET archived=0 WHERE workspace_id=? AND project_id=?", ("ws-a", "p1"))
        self.assertEqual(self.db.execute("SELECT name,archived,revision FROM pmsig_r1_projects WHERE project_id=?", ("p1",)).fetchone(), ("Updated", 0, 1))

    def test_guarded_write_rejects_other_workspace_viewer_and_revoked(self):
        for actor in ("mallory", "visitor", "revoked", "missing"):
            self.assertEqual(self.db.execute(GUARDED_EDIT, ("Unauthorized", "ws-a", "p1", 0, actor)).rowcount, 0)
        self.assertEqual(self.db.execute(GUARDED_EDIT, ("Wrong workspace", "ws-b", "p1", 0, "mallory")).rowcount, 0)
        self.assertEqual(self.db.execute("SELECT name,revision FROM pmsig_r1_projects WHERE project_id=?", ("p1",)).fetchone(), ("Research", 0))

    def test_stale_revision_cannot_overwrite_a_newer_edit(self):
        self.assertEqual(self.db.execute(GUARDED_EDIT, ("First", "ws-a", "p1", 0, "alice")).rowcount, 1)
        self.assertEqual(self.db.execute(GUARDED_EDIT, ("Stale", "ws-a", "p1", 0, "bob")).rowcount, 0)
        self.assertEqual(self.db.execute("SELECT name,revision FROM pmsig_r1_projects WHERE project_id=?", ("p1",)).fetchone(), ("First", 1))

    def test_project_required_fields_and_membership_roles(self):
        with self.assertRaises(sqlite3.IntegrityError):
            self.db.execute("UPDATE pmsig_r1_projects SET name=? WHERE project_id=?", (" ", "p1"))
        with self.assertRaises(sqlite3.IntegrityError):
            self.db.execute("UPDATE pmsig_r1_projects SET archived=2 WHERE project_id=?", ("p1",))
        with self.assertRaises(sqlite3.IntegrityError):
            self.db.execute("INSERT INTO pmsig_r1_memberships (workspace_id,user_id,role,active) VALUES (?,?,?,?)", ("ws-a", "x", "admin", 1))

    def test_three_product_slots_and_normalized_uniqueness(self):
        for slot, name in enumerate(("atlas", "nova", "orbit"), 1):
            self.db.execute("INSERT INTO pmsig_r1_project_products VALUES (?,?,?,?,?)", ("ws-a", "p1", slot, name.title(), name))
        with self.assertRaises(sqlite3.IntegrityError):
            self.db.execute("INSERT INTO pmsig_r1_project_products VALUES (?,?,?,?,?)", ("ws-a", "p1", 4, "Fourth", "fourth"))
        with self.assertRaises(sqlite3.IntegrityError):
            self.db.execute("UPDATE pmsig_r1_project_products SET normalized_name=? WHERE project_id=? AND slot=?", ("atlas", "p1", 2))

    def test_cross_workspace_reference_and_delete_are_restricted(self):
        with self.assertRaises(sqlite3.IntegrityError):
            self.db.execute("INSERT INTO pmsig_r1_project_products VALUES (?,?,?,?,?)", ("ws-b", "p1", 1, "Atlas", "atlas"))
        self.db.execute("INSERT INTO pmsig_r1_project_products VALUES (?,?,?,?,?)", ("ws-a", "p1", 1, "Atlas", "atlas"))
        with self.assertRaises(sqlite3.IntegrityError):
            self.db.execute("DELETE FROM pmsig_r1_projects WHERE project_id=?", ("p1",))

    def test_workspace_index_supports_active_listing(self):
        plan = self.db.execute("EXPLAIN QUERY PLAN SELECT project_id FROM pmsig_r1_projects WHERE workspace_id=? AND archived=? ORDER BY updated_at,project_id", ("ws-a", 0)).fetchall()
        self.assertTrue(any("pmsig_r1_projects_workspace_archive_updated" in row[3] for row in plan))

    def test_two_parallel_writers_with_same_revision_have_one_winner(self):
        with tempfile.TemporaryDirectory() as directory:
            path = Path(directory) / "synthetic.sqlite"
            with closing(sqlite3.connect(path)) as db:
                seed(db)
            gate = threading.Barrier(2)

            def edit(actor):
                with closing(sqlite3.connect(path, timeout=10)) as db:
                    with db:
                        gate.wait(timeout=5)
                        result = db.execute(GUARDED_EDIT, (actor, "ws-a", "p1", 0, actor))
                        return result.rowcount

            with ThreadPoolExecutor(max_workers=2) as pool:
                counts = list(pool.map(edit, ("alice", "bob")))
            self.assertEqual(sorted(counts), [0, 1])
            with closing(sqlite3.connect(path)) as db:
                self.assertEqual(db.execute("SELECT revision FROM pmsig_r1_projects WHERE project_id=?", ("p1",)).fetchone(), (1,))


if __name__ == "__main__":
    unittest.main()
