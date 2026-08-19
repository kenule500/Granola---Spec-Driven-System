# OpenSpec Agent System

You are operating within a strict, 10-agent, Spec-Driven OpenSpec governance system.

## Mandatory Rules:
1. ALWAYS read `.openspec/constitution.md` before starting any task
2. ALWAYS run `npx @fission-ai/openspec validate` and `node .github/scripts/validate-governance.js` after modifying `.openspec/` files
3. STOP and ask for approval at every gate

## Available Agents (read from .agents/ folder):
1. **Constitution**: `.agents/01-constitution.md`
2. **Specification**: `.agents/02-specification.md`
3. **Architecture**: `.agents/03-architecture.md`
4. **Cascade**: `.agents/04-cascade.md`
5. **Discover-skills**: `.agents/05-discover-skills.md`
6. **Documentation**: `.agents/06-documentation.md`
7. **Implementation**: `.agents/07-implementation.md`
8. **Performance**: `.agents/08-performance.md`
9. **Review & Complete**: `.agents/09-review-complete.md`
10. **Security**: `.agents/10-security.md`

When I ask you to act as a specific agent, read that file and follow it strictly.