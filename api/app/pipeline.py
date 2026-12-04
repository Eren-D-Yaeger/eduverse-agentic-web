def evaluate_lesson_gate(topic: str, claims: list[dict], teacher_approved: bool = False) -> dict:
    unverified = [c["text"] for c in claims if not c.get("verified", False) or not c.get("source")]
    export_allowed = (len(unverified) == 0) or teacher_approved
    gate_status = "APPROVED_OVERRIDE" if (unverified and teacher_approved) else ("BLOCKED" if unverified else "VERIFIED")
    return {
        "topic": topic,
        "total_claims": len(claims),
        "unverified_count": len(unverified),
        "unverified_claims": unverified,
        "export_allowed": export_allowed,
        "gate_status": gate_status,
    }


def check_diagnostic(choice: str) -> dict:
    c = choice.strip().upper()
    if c == "B":
        return {
            "correct": True,
            "mastery_pct": 100,
            "hint": "Verified: SafetyGuard locks export until ungrounded claims are cited or reviewed by a teacher.",
        }
    return {
        "correct": False,
        "mastery_pct": 35,
        "hint": f"Choice {c} misses the evidence gate. Check SafetyGuard Rule #1: unverified historical claims stay locked before class export.",
    }
