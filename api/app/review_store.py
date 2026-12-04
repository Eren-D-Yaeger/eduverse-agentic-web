"""SQLite-backed teacher review & archival citation audit store for EduVerse Agent."""
from __future__ import annotations

import hashlib
import json
import sqlite3
import uuid
from datetime import datetime, timezone
from pathlib import Path
from typing import Any, Dict, List


class LessonAuditStore:
    def __init__(self, db_path: str | Path = "eduverse_audit.db") -> None:
        self.db_path = str(db_path)
        self._init_db()

    def _connect(self) -> sqlite3.Connection:
        conn = sqlite3.connect(self.db_path)
        conn.row_factory = sqlite3.Row
        return conn

    def _init_db(self) -> None:
        with self._connect() as conn:
            conn.execute(
                """
                CREATE TABLE IF NOT EXISTS lesson_reviews (
                    review_id TEXT PRIMARY KEY,
                    created_at TEXT NOT NULL,
                    theme TEXT NOT NULL,
                    language TEXT NOT NULL,
                    citation_hash TEXT NOT NULL,
                    safety_gate_passed INTEGER NOT NULL,
                    status TEXT NOT NULL DEFAULT 'LOCKED_FOR_REVIEW',
                    reviewer TEXT,
                    reviewed_at TEXT,
                    payload_json TEXT NOT NULL
                )
                """
            )
            conn.commit()

    def save_lesson_check(
        self,
        theme: str,
        language: str,
        safety_gate_passed: bool,
        payload: Dict[str, Any],
    ) -> str:
        review_id = f"EDU-{uuid.uuid4().hex[:8].upper()}"
        now = datetime.now(timezone.utc).isoformat()
        raw = json.dumps(payload, sort_keys=True, ensure_ascii=False)
        cit_hash = hashlib.sha256(raw.encode("utf-8")).hexdigest()[:16]
        status = "APPROVED_AUTO" if safety_gate_passed else "LOCKED_FOR_REVIEW"
        with self._connect() as conn:
            conn.execute(
                """
                INSERT INTO lesson_reviews (
                    review_id, created_at, theme, language, citation_hash,
                    safety_gate_passed, status, payload_json
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
                """,
                (review_id, now, theme, language, cit_hash, 1 if safety_gate_passed else 0, status, raw),
            )
            conn.commit()
        return review_id

    def teacher_unlock(self, review_id: str, teacher_name: str) -> bool:
        now = datetime.now(timezone.utc).isoformat()
        with self._connect() as conn:
            cur = conn.execute(
                """
                UPDATE lesson_reviews
                SET status = 'TEACHER_APPROVED', reviewer = ?, reviewed_at = ?
                WHERE review_id = ? AND status = 'LOCKED_FOR_REVIEW'
                """,
                (teacher_name, now, review_id),
            )
            conn.commit()
            return cur.rowcount > 0

    def list_recent(self, limit: int = 20) -> List[Dict[str, Any]]:
        with self._connect() as conn:
            rows = conn.execute(
                "SELECT * FROM lesson_reviews ORDER BY created_at DESC LIMIT ?", (limit,)
            ).fetchall()
        return [dict(r) for r in rows]
