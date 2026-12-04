# EduVerse Agent — Evidence-Gated Trilingual Cultural Storybook & AI Teaching Co-Pilot

> **Live Demo:** https://eren-d-yaeger.github.io/eduverse-agentic-web/  
> **Agent Discovery Manifest:** https://eren-d-yaeger.github.io/eduverse-agentic-web/.well-known/agent.json  
> **License:** MIT (Open Source)

EduVerse Agent is an open-web, browser-native **4-Agent orchestration workbench** designed for cross-disciplinary cultural education. It turns urban heritage topics (Hong Kong Neon Signs, Jinan Karst Springs, Dunhuang Silk Road Murals) into **synchronized Mandarin, Cantonese, and English interactive storybooks**, Web Speech narration, and ready-to-teach **Classroom Activity Cards**—protected by a code-level **SafetyGuard hallucination export gate**.

## Architecture (4-Agent Pipeline)

1. **Planner**: Decomposes the topic into a 45-minute cross-disciplinary lesson plan and 4-act storyboard.
2. **FactChecker**: Attaches verifiable archival sources and verbatim excerpts to every claim; flags missing provenance as `unverified`.
3. **TrilingualWriter**: Generates synchronized Mandarin / Cantonese / English storybook pages, SVG illustrations, audio narration, and teacher activity cards (learning objectives, tiered Q&A with reference answers, and homework).
4. **SafetyGuard**: Enforces a hard export gate—if any `unverified` hallucination exists, lesson export is locked until explicit human teacher review, and every decision is logged to a downloadable JSON compliance audit file.

## Key Trust & Open Agentic Web Features

- **Standard Discovery Manifest**: Publishes `.well-known/agent.json` declaring agent capabilities, trust guarantees, and audit formats.
- **Zero-Key Offline Deterministic Mode + Live OpenAI-Compatible API Mode**: Persistent UI mode badge prevents disguising pre-baked demos as live inference; live API errors trigger explicit fallback notices.
- **Interactive Hallucination Stress Test**: Judges can toggle *"Simulate unverified hallucination"* directly in the UI to test real-time SafetyGuard blocking and human-in-the-loop release.

## Quick Start

Open `index.html` directly in any modern browser, or run locally:

```bash
node server.mjs
# Visit http://127.0.0.1:4321
```


Reproducible 48-Case Trilingual Evidence-Gating Benchmark (python api/eval_grounding.py)
Dataset: 24 grounded lessons + 22 unverified-claim lessons + 2 teacher-reviewed overrides across Mandarin (zh-CN), Cantonese (zh-HK), and English (en).
- Exact Gate Accuracy: 100.0% | Hallucination Block Rate: 100.0% | False Lock Rate: 0.0% | Avg Latency: 0.0013 ms
- Persistence: SQLite teacher review & citation hash audit log (api/app/review_store.py)
Known Limitations: Deterministic gate relies on upstream citation tags; subtle date-drift inside an already-tagged excerpt requires semantic NLI verification in v2.
