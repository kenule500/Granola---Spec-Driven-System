Here is the fully updated, polished, and 100% accurate `README.md`. I have corrected the `mkdir` command to remove the folders you already have, updated the agent loading section to reflect your use of **GitHub Copilot**, and checked off the CI/CD box in the roadmap since we just built it!

***

```markdown
# OpenSpec + Agent Governance System

A tool‑agnostic, governance‑first Spec‑Driven Development system built on top of **OpenSpec**. It adds deterministic validation, full requirement‑to‑test traceability, human approval gates, and anti‑hallucination controls through **10 specialized agents**.

> OpenSpec provides the spec/CLI foundation. This system adds the governance spine that makes AI‑generated specs and code safe for enterprise use.

---

## Why This Exists

OpenSpec’s built‑in workflow is useful, but it lacks:

- Strict machine‑readable validation
- Complete traceability from requirements → tests
- Human approval gates at every critical phase
- Anti‑hallucination controls for AI agents
- Integrated security and performance governance

This system wraps OpenSpec with those controls without modifying OpenSpec itself.

---

## Core Components

| Component | Purpose |
|-----------|---------|
| **OpenSpec** | Underlying spec/plan/tasks format and CLI |
| **10 Governance Agents** | Constitution, Specification, Architecture, Cascade, Discover‑skills, Documentation, Implementation, Performance, Review, Security |
| **JSON Schemas** | Machine‑readable rules for `spec`, `plan`, `tasks`, `traceability`, and `workflow‑state` |
| **Governance Validator** | Deterministic script that checks all governance JSON |
| **Human Approval Gates** | Explicit checkpoints before major phases |
| **CI/CD** | GitHub Actions workflow that enforces dual validation on PRs |

---

## Canonical Directory Structure

```text
project-root/
├── .openspec/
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
│   └── performance/                 # Performance reports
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

## The 10 Agents

| Agent | Role |
|-------|------|
| **Constitution** | Discovers repo facts, creates/updates context files, merges into constitution with security defaults and approval. |
| **Specification** | Translates ideas into OpenSpec spec/plan/tasks + governance JSON, with two approval gates. |
| **Architecture** | Designs system architecture, ADRs, security docs, and interactive HTML/CSS/JS prototypes. |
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
Architecture Agent (optional)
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

This creates the baseline `.openspec/` files and folders.

### 2. Create additional governance folders

```bash
mkdir -p .openspec/schemas \
         .openspec/specs/backlog \
         .openspec/specs/ongoing \
         .openspec/specs/completed \
         .openspec/governance \
         .openspec/context \
         .openspec/security \
         .openspec/performance
```

> **Important:** Do **not** create `.openspec/workflow-state.json` with `mkdir`. It is a file, not a folder.

### 3. Create initial `workflow-state.json`

```bash
echo '{ "features": [] }' > .openspec/workflow-state.json
```

### 4. Add the 5 JSON schema files

Place these files into `.openspec/schemas/`:

- `spec.schema.json`
- `plan.schema.json`
- `tasks.schema.json`
- `traceability.schema.json`
- `workflow-state.schema.json`

*(Note: If migrating from an older setup, ensure you move these from `.github/schemas/` to `.openspec/schemas/` so the validator can find them).*

### 5. Add the validator script

Save the validator to:

```text
.github/scripts/validate-governance.js
```

### 6. Add the CI workflow

Save the GitHub Actions workflow to:

```text
.github/workflows/specflow-governance.yml
```

### 7. Create `package.json` or add and install dependencies

At the project root, create `package.json`:

```json
{
  "devDependencies": {
    "ajv": "^8.12.0",
    "@fission-ai/openspec": "latest"
  }
}
```

Then run:

```bash
npm install
```

### 8. Load the 10 agent prompts (GitHub Copilot)

To keep the AI context window clean, use the **Router Pattern**:

1. Create a folder named `.agents/` in your project root.
2. Save your 10 agent definitions inside it (e.g., `01-constitution.md`, `02-specification.md`, etc.).
3. Create `.github/copilot-instructions.md` in your project root. Add a brief instruction telling Copilot: *"Read the `.agents/` directory. When I ask you to act as a specific agent, read that specific file and follow its rules strictly."*

---

## Validation

### Local validation

Run the governance validator:

```bash
node .github/scripts/validate-governance.js
```

Run OpenSpec’s own validation:

```bash
openspec validate
```

Both must pass.

### CI validation

The GitHub Actions workflow runs:

```yaml
- name: Run OpenSpec Native Validation
  run: npx @fission-ai/openspec validate

- name: Run Custom Governance Validator
  run: node .github/scripts/validate-governance.js
```

If either fails, the PR is blocked.

---

## Why Not Use OpenSpec’s Built-In Commands?

OpenSpec commands (`/opsx:explore`, `/opsx:propose`, `/opsx:apply`, `/opsx:sync`, `/opsx:archive`) provide a basic workflow, but lack:

- Strict JSON schema validation
- Complete requirement-to-test traceability
- Human approval gates at every phase
- Anti-hallucination controls (no invention, source citation)
- Integrated security and performance governance

This system wraps or replaces those commands with a governed, deterministic layer.

---

## Tool-Agnostic

This system is not tied to VS Code. It works with any AI coding tool that can:

- Read/write files
- Run shell commands (`openspec validate`, `node validate-governance.js`)

Simply convert the agent Markdown definitions to the tool’s native format (e.g., `CLAUDE.md`, Cline rules, custom slash commands).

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