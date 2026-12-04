from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from .pipeline import evaluate_lesson_gate, check_diagnostic

app = FastAPI(title="EduVerse Evidence-Gate API", version="1.0.0")
app.add_middleware(CORSMiddleware, allow_origins=["*"], allow_methods=["*"], allow_headers=["*"])


class ClaimItem(BaseModel):
    text: str
    verified: bool = False
    source: str = ""


class GateRequest(BaseModel):
    topic: str = Field(..., min_length=2)
    claims: list[ClaimItem]
    teacher_approved: bool = False


class DiagnosticRequest(BaseModel):
    choice: str = Field(..., pattern="^[A-Ca-c]$")


@app.get("/healthz")
def healthz():
    return {"status": "ok", "service": "eduverse-api"}


@app.post("/api/v1/lesson/evaluate")
def lesson_evaluate(req: GateRequest):
    return evaluate_lesson_gate(req.topic, [c.model_dump() for c in req.claims], req.teacher_approved)


@app.post("/api/v1/diagnostic/check")
def diagnostic_check(req: DiagnosticRequest):
    return check_diagnostic(req.choice)
