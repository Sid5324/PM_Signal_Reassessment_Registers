"""Synthetic SQLite contract checks, not evidence of a deployed D1 runtime."""

from pathlib import Path
import sqlite3
import unittest


SCHEMA = Path(__file__).resolve().parents[1] / "migrations" / "0001_project_context.sql"
NOW = "2026-12-19T00:00:00.000Z"


class ProjectSchemaTests(unittest.TestCase):
    def setUp(self):
        self.db = sqlite3.connect(":memory:")
        self.db.execute("PRAGMA foreign_keys = ON")
        self.db.executescript(SCHEMA.read_text(encoding="utf-8"))
        self.add_project("p1", "owner-a")

    def tearDown(self):
        self.db.close()

    def add_project(self, project_id, owner_id, name="Research", question="What matters?"):
        self.db.execute(
            "INSERT INTO pmsig_r1_projects (project_id,owner_id,name,research_question,created_at,updated_at) VALUES (?,?,?,?,?,?)",
            (project_id, owner_id, name, question, NOW, NOW),
        )

    def test_create_edit_archive_and_restore_preserves_project_and_products(self):
        self.db.execute("INSERT INTO pmsig_r1_project_products VALUES (?,?,?,?)", ("p1", 1, "Atlas", "atlas"))
        self.db.execute("UPDATE pmsig_r1_projects SET name=?, research_question=?, archived=1 WHERE project_id=? AND owner_id=?", ("Updated", "Why?", "p1", "owner-a"))
        self.assertEqual(self.db.execute("SELECT name,research_question,archived FROM pmsig_r1_projects WHERE project_id=?", ("p1",)).fetchone(), ("Updated", "Why?", 1))
        self.assertEqual(self.db.execute("SELECT name FROM pmsig_r1_project_products WHERE project_id=?", ("p1",)).fetchone(), ("Atlas",))
        self.db.execute("UPDATE pmsig_r1_projects SET archived=0 WHERE project_id=? AND owner_id=?", ("p1", "owner-a"))
        self.assertEqual(self.db.execute("SELECT archived FROM pmsig_r1_projects WHERE project_id=?", ("p1",)).fetchone(), (0,))

    def test_owner_scoped_queries_do_not_mutate_other_owner(self):
        self.add_project("p2", "owner-b")
        self.db.execute("UPDATE pmsig_r1_projects SET archived=1 WHERE project_id=? AND owner_id=?", ("p2", "owner-a"))
        self.assertEqual(self.db.execute("SELECT archived FROM pmsig_r1_projects WHERE project_id=?", ("p2",)).fetchone(), (0,))
        rows = self.db.execute("SELECT project_id FROM pmsig_r1_projects WHERE owner_id=? AND archived=? ORDER BY updated_at,project_id", ("owner-a", 0)).fetchall()
        self.assertEqual(rows, [("p1",)])

    def test_project_required_fields_and_archive_state(self):
        for name, question in ((" ", "valid"), ("valid", " ")):
            with self.assertRaises(sqlite3.IntegrityError):
                self.add_project("invalid", "owner-a", name, question)
        with self.assertRaises(sqlite3.IntegrityError):
            self.db.execute("UPDATE pmsig_r1_projects SET archived=2 WHERE project_id=?", ("p1",))

    def test_product_slots_limit_and_duplicates(self):
        for slot, name in enumerate(("atlas", "nova", "orbit"), 1):
            self.db.execute("INSERT INTO pmsig_r1_project_products VALUES (?,?,?,?)", ("p1", slot, name.title(), name))
        with self.assertRaises(sqlite3.IntegrityError):
            self.db.execute("INSERT INTO pmsig_r1_project_products VALUES (?,?,?,?)", ("p1", 4, "Fourth", "fourth"))
        with self.assertRaises(sqlite3.IntegrityError):
            self.db.execute("UPDATE pmsig_r1_project_products SET normalized_name=? WHERE project_id=? AND slot=?", ("atlas", "p1", 2))

    def test_product_reference_and_project_delete_are_restricted(self):
        with self.assertRaises(sqlite3.IntegrityError):
            self.db.execute("INSERT INTO pmsig_r1_project_products VALUES (?,?,?,?)", ("missing", 1, "Atlas", "atlas"))
        self.db.execute("INSERT INTO pmsig_r1_project_products VALUES (?,?,?,?)", ("p1", 1, "Atlas", "atlas"))
        with self.assertRaises(sqlite3.IntegrityError):
            self.db.execute("DELETE FROM pmsig_r1_projects WHERE project_id=?", ("p1",))

    def test_index_supports_owner_scoped_active_listing(self):
        plan = self.db.execute("EXPLAIN QUERY PLAN SELECT project_id FROM pmsig_r1_projects WHERE owner_id=? AND archived=? ORDER BY updated_at,project_id", ("owner-a", 0)).fetchall()
        self.assertTrue(any("pmsig_r1_projects_owner_archive_updated" in row[3] for row in plan))


if __name__ == "__main__":
    unittest.main()
