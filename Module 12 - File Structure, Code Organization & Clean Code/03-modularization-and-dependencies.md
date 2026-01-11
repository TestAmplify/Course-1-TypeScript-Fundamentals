# ✅ Lesson 03 — Modularization and Dependencies

Module: 12 — File Structure, Code Organization & Clean Code

# 🎯 Lesson Objective

You will understand:

- How to define module boundaries and public APIs
- How to avoid cycles and reduce coupling
- How to manage dependency direction

# 📝 Text Mode (Full Explanation)

Module Boundaries

- Each folder publishes a clear API via `index.ts`
- Internal files stay private; avoid importing deep paths externally
- Keep responsibilities cohesive within modules

Dependency Direction

- Depend “down” on lower-level utilities
- Avoid high-level modules importing each other directly
- Use interfaces to invert dependencies where needed

Cycle Prevention

- Avoid bi-directional imports between modules
- Extract shared interfaces to dedicated folders
- Re-export via a single barrel to centralize dependencies

# 🧪 Mini Code Challenge

Find one import cycle risk in your project. Propose a boundary or shared interface to break it.

# 📝 Assignment

Write:

“Define the public API for one feature; list what stays private”

# ❓ Quick Quiz

- Why avoid deep imports into folders?
- What are import cycles and why harmful?
- How do interfaces help invert dependencies?

# 🤖 AI Tutor Prompts

“Suggest dependency direction rules for a multi-feature TypeScript repo.”

# 💡 Lightbulb Reflection

Which boundary change would reduce coupling the most?

# 🎯 Interview Prep

“Explain how you prevent import cycles and enforce boundaries.”
