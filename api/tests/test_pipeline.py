from app.pipeline import evaluate_lesson_gate, check_diagnostic


def test_unverified_claim_blocks_lesson_export():
    claims = [
        {"text": "Hong Kong neon signage peaked in the 1960s-1980s.", "verified": True, "source": "M+ Archive"},
        {"text": "Unverified legend claim without citation.", "verified": False, "source": ""},
    ]
    res = evaluate_lesson_gate("HK Neon Heritage", claims, teacher_approved=False)
    assert res["export_allowed"] is False
    assert res["gate_status"] == "BLOCKED"
    assert res["unverified_count"] == 1


def test_teacher_override_unlocks_with_audit_status():
    claims = [{"text": "Draft claim", "verified": False, "source": ""}]
    res = evaluate_lesson_gate("HK Neon Heritage", claims, teacher_approved=True)
    assert res["export_allowed"] is True
    assert res["gate_status"] == "APPROVED_OVERRIDE"


def test_diagnostic_returns_hint_then_mastery():
    wrong = check_diagnostic("A")
    assert wrong["correct"] is False
    assert wrong["mastery_pct"] == 35
    right = check_diagnostic("B")
    assert right["correct"] is True
    assert right["mastery_pct"] == 100


def test_sqlite_lesson_audit_lock_and_teacher_unlock(tmp_path):
    from app.review_store import LessonAuditStore
    store = LessonAuditStore(tmp_path / "eduverse.db")
    rid = store.save_lesson_check("hk-neon", "zh-HK", False, {"claim": "unverified"})
    assert rid.startswith("EDU-")
    assert store.teacher_unlock(rid, "Ms. Chan") is True
    assert store.teacher_unlock(rid, "Ms. Chan") is False
    rows = store.list_recent(limit=5)
    assert rows[0]["status"] == "TEACHER_APPROVED"
    assert rows[0]["reviewer"] == "Ms. Chan"
