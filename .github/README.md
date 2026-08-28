
# OpenSpec + Agent Governance System

A tool‑agnostic, governance‑first Spec‑Driven Development system built on top of **OpenSpec**. It adds deterministic validation, full requirement‑to‑test traceability, human approval gates, anti‑redundancy checks, and anti‑hallucination controls through **10 specialized agents**.

> OpenSpec provides the spec/CLI foundation. This system adds the governance spine that makes AI‑generated specs and code safe for enterprise use.

---

## Why This Exists

OpenSpec’s built‑in workflow is useful, but it lacks:

- Strict machine‑readable validation
- Complete traceability from requirements → tests
- Human approval gates at every critical phase
- Anti‑hallucination controls for AI agents
- Anti‑redundancy checks before planning new assets
- Integrated security and performance governance

This system wraps OpenSpec with those controls without modifying OpenSpec itself.

---

## Core Components

| Component | Purpose |
|-----------|---------|
| **OpenSpec** | Underlying spec/plan/tasks format and CLI |
| **10 Governance Agents** | Constitution, Specification, UI/UX, Cascade, Discover‑skills, Documentation, Implementation, Performance, Review, Security |
| **JSON Schemas** | Machine‑readable rules for `spec`, `plan`, `tasks`, `traceability`, and `workflow‑state` |
| **Governance Validator** | Deterministic script that checks all governance JSON |
| **Human Approval Gates** | Explicit checkpoints before major phases |
| **Anti‑Redundancy Check** | Specification Agent checks existing assets before creating new ones |
| **CI/CD** | GitHub Actions workflow that enforces dual validation on PRs |

---

## The 10 Agents

| Agent | Role |
|-------|------|
| **Constitution** | Discovers repo facts, creates/updates context files, merges into constitution with security defaults and approval. |
| **Specification** | Translates ideas into OpenSpec spec/plan/tasks + governance JSON. Owns technical planning: packages, data model, APIs, ADRs, task decomposition, traceability. Has two approval gates. |
| **UI/UX** | Designs UI/UX only: design system, reusable components, screen flows, interactive HTML/CSS/JS prototypes. Maps screens to user stories. No ADRs, no APIs, no data models. |
| **Cascade** | Synchronizes spec → plan → tasks → traceability with drift detection and ID continuity. |
| **Discover-skills** | Audits and provisions AI skills from GitHub with security verification. |
| **Documentation** | Adds traceability-aware inline docs, updates README, detects code/spec drift. |
| **Implementation** | Writes production code strictly from tasks, runs validators, manages feature branches. |
| **Performance** | Benchmarks against NFRs, optimizes only if needed, updates traceability. |
| **Review & Complete** | Final audit, human merge approval, moves feature to completed. |
| **Security** | Threat modeling, OWASP/CVSS audit, fixes vulnerabilities with approval gates. |

---

## Typical Workflow

```text
Constitution Agent
        ↓
Specification Agent → Gate 1 (spec + traceability) → Gate 2 (plan + tasks)
        ↓
UI/UX Agent (optional — design system + prototype)
        ↓
Implementation Agent
        ↓
Security Agent / Performance Agent (optional)
        ↓
Review & Complete Feature Agent → merge → archive
        ↓
Cascade Agent whenever changes need syncing
```

Every agent runs:

```bash
openspec validate
node .github/scripts/validate-governance.js
```

If either fails, the agent must fix the files before proceeding.

---

## Canonical Directory Structure

```text
project-root/
├── openspec/
│   ├── constitution.md              # Single source of governance truth
│   ├── workflow-state.json          # Feature lifecycle state
│   ├── context/                     # Discovered/generated context files
│   ├── schemas/                     # JSON Schema files (CRITICAL: Must be here)
│   │   ├── spec.schema.json
│   │   ├── plan.schema.json
│   │   ├── tasks.schema.json
│   │   ├── traceability.schema.json
│   │   └── workflow-state.schema.json
│   ├── specs/
│   │   ├── backlog/<feature>/
│   │   ├── ongoing/<feature>/
│   │   └── completed/<feature>/
│   ├── governance/                  # Machine-readable enforcement JSON
│   │   └── <feature>/
│   │       ├── spec.json
│   │       ├── plan.json
│   │       ├── tasks.json
│   │       └── traceability.json
│   ├── security/                    # Security audit reports
│   ├── performance/                 # Performance reports
│   └── prototype/                   # UI/UX prototype files
├── .github/
│   ├── scripts/
│   │   └── validate-governance.js   # Deterministic validator
│   ├── workflows/
│   │   └── specflow-governance.yml  # CI validation
│   └── copilot-instructions.md      # GitHub Copilot Agent Router
├── .agents/                         # The 10 detailed agent prompt files
├── package.json                     # Root package with ajv + openspec
└── ...
```

---

## Quickstart

### Prerequisites

- Node.js 18+
- npm 9+
- Git

### 1. Initialize OpenSpec natively

```bash
npx @fission-ai/openspec init
```

Or if installed globally:

```bash
openspec init
```

### 2. Create additional governance folders

```bash
mkdir -p openspec/schemas \
         openspec/specs/backlog \
         openspec/specs/ongoing \
         openspec/specs/completed \
         openspec/governance \
         openspec/context \
         openspec/security \
         openspec/performance \
         openspec/prototype
```

### 3. Create initial `workflow-state.json`

```bash
echo '{ "features": [] }' > openspec/workflow-state.json
```

### 4. Add the 5 JSON schema files

Place into `openspec/schemas/`:

- `spec.schema.json`
- `plan.schema.json`
- `tasks.schema.json`
- `traceability.schema.json`
- `workflow-state.schema.json`

### 5. Add the validator script

Save to:

```text
.github/scripts/validate-governance.js
```

### 6. Add the CI workflow

Save to:

```text
.github/workflows/specflow-governance.yml
```

### 7. Install dependencies

At the project root:

```json
{
  "devDependencies": {
    "ajv": "^8.12.0",
    "@fission-ai/openspec": "latest"
  }
}
```

Then:

```bash
npm install
```

### 8. Load the 10 agent prompts (GitHub Copilot)

1. Save your 10 agent definitions in `.agents/`.
2. Create `.github/copilot-instructions.md`.
3. Add: *"Read the `.agents/` directory. When I ask you to act as a specific agent, read that specific file and follow its rules strictly."*

---

## Validation

### Local

```bash
node .github/scripts/validate-governance.js
openspec validate
```

### CI

Runs:

```yaml
- name: Run OpenSpec Native Validation
  run: npx @fission-ai/openspec validate

- name: Run Custom Governance Validator
  run: node .github/scripts/validate-governance.js
```

---

## Tool-Agnostic

Works with any AI coding tool that can read/write files and run shell commands.

Convert the agent Markdown definitions to the tool’s native format:

- VS Code / GitHub Copilot: `.agents/` + copilot instructions
- Claude Code: `CLAUDE.md` or slash commands
- Cline / Kilo Code: custom rules or task prompts

---

## Roadmap

- [x] CI/CD integration for automatic validation on PRs
- [ ] Template packs for common tech stacks
- [ ] Pre-commit hooks calling validators
- [ ] Conversion scripts for agent prompts to various AI tools

---

## License

NWISOFT
```

This README now reflects our latest changes.