export interface ClaimItem {
  text: string;
  verified: boolean;
  source: string;
}

export interface GateResponse {
  topic: string;
  total_claims: number;
  unverified_count: number;
  unverified_claims: string[];
  export_allowed: boolean;
  gate_status: "VERIFIED" | "BLOCKED" | "APPROVED_OVERRIDE";
}

export interface DiagnosticResponse {
  correct: boolean;
  mastery_pct: number;
  hint: string;
}

export class EduVerseClient {
  constructor(private readonly baseUrl = "http://127.0.0.1:8003") {}

  async evaluateGate(topic: string, claims: ClaimItem[], teacher_approved = false): Promise<GateResponse> {
    const r = await fetch(`${this.baseUrl}/api/v1/lesson/evaluate`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ topic, claims, teacher_approved }),
    });
    if (!r.ok) throw new Error(`Gate API failed: ${r.status}`);
    return r.json();
  }

  async checkDiagnostic(choice: "A" | "B" | "C"): Promise<DiagnosticResponse> {
    const r = await fetch(`${this.baseUrl}/api/v1/diagnostic/check`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ choice }),
    });
    if (!r.ok) throw new Error(`Diagnostic API failed: ${r.status}`);
    return r.json();
  }
}
