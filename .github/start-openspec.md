
# Run Setup Guide

## 1. Initialize OpenSpec natively

Run:

```bash
npx @fission-ai/openspec init
```

---

## 2. Create the missing `openspec/` governance folders

Run:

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

---

## 3. Move your Schemas to `openspec/schemas/`

**Drag these 5 files from `.github/schemas/` to `openspec/schemas/`:**

- `spec.schema.json`
- `plan.schema.json`
- `tasks.schema.json`
- `traceability.schema.json`
- `workflow-state.schema.json`

Then delete the empty `.github/schemas/` folder.

---

## 4. Create initial `workflow-state.json`

Create `openspec/workflow-state.json` with:

```json
{
  "features": []
}
```

Or via terminal:

```bash
echo '{ "features": [] }' > openspec/workflow-state.json
```

---

## 5. Verify dependencies

Run:

```bash
npm install
```

This ensures `ajv` and `@fission-ai/openspec` are installed.

---

## 6. Run the Constitution Agent

In Copilot Chat, invoke:

> "Act as the Constitution Agent. Analyze my package.json and src folder, and initialize the project constitution."

---

## 7. Start your first feature

After constitution is approved:

> "Act as the Specification Agent. I want to build a user-login feature."

Follow the gates:

1. **Specification Agent** → Gate 1 (spec + traceability) → Gate 2 (plan + tasks)
2. **UI/UX Agent** (optional) → designs prototype
3. **Implementation Agent** → writes code
4. **Security / Performance Agents** (optional)
5. **Review & Complete Agent** → final audit and merge

---

## Final verification

Run:

```bash
node .github/scripts/validate-governance.js
```

Should report:

```text
✅ Governance validation complete.
```

---

**That’s it! You’re ready to go.** 🚀