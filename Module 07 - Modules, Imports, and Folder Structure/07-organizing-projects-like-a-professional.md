# ✅ Lesson 07 — Organizing Projects Like a Professional

Module: 07 — Modules, Imports, and Folder Structure

# 🎯 Lesson Objective

You will understand:

- How to design clean module boundaries
- How to standardize imports across a team
- How to scale folder structures over time

# 📝 Text Mode (Full Explanation)

Core Guidelines

- Organize by feature first, layer second
- Keep top-level folders predictable: `pages`, `tests`, `utils`, `config`
- Use index files for public folder APIs
- Use aliases for stable imports

Example Structure

```
src/
  pages/
    login/
      LoginPage.ts
      index.ts
    dashboard/
      DashboardPage.ts
      index.ts
  tests/
    login.spec.ts
    dashboard.spec.ts
  utils/
    index.ts
  config/
    testConfig.ts
```

Automate Consistency

- Enforce import style with linters
- Add README per folder explaining purpose
- Provide templates for new pages/tests

Benefits

✔ faster onboarding
✔ fewer merge conflicts
✔ cleaner imports
✔ easier refactors

# 🧪 Mini Code Challenge

Sketch an improved structure for your current project and list the import changes you’d make.

# 📝 Assignment

Write:

“My Project Organization Plan for the Next Sprint”

# ❓ Quick Quiz

- Why use index files?
- Why prefer feature-based folders?
- How do aliases help teams?

# 🤖 AI Tutor Prompts

“Give me a checklist for organizing a TypeScript automation repo.”

# 💡 Lightbulb Reflection

Which organization rule will give you the biggest win right now?

# 🎯 Interview Prep

“Explain how you organize TypeScript projects as they grow.”

# ▶️ How to Run the Example

- `cd examples/module-08`
- `npm install`
- `npm run build`
- `npm start`

Review the example tree under `examples/module-08/src/` and refactor to a feature-first structure.
