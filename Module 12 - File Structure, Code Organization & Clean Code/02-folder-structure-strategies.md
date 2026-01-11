# ✅ Lesson 02 — Folder Structure Strategies

Module: 12 — File Structure, Code Organization & Clean Code

# 🎯 Lesson Objective

You will learn:

- Feature-based vs layer-based structures
- How to choose structures that scale
- How to keep imports and boundaries clean

# 📝 Text Mode (Full Explanation)

Feature-Based Structure

```
src/
  auth/
    AuthService.ts
    LoginPage.ts
    index.ts
  dashboard/
    DashboardPage.ts
    index.ts
  utils/
    dates.ts
    index.ts
```

Layer-Based Structure

```
src/
  pages/
  services/
  utils/
  config/
```

Guidelines

- Group related code together
- Keep top-level folders predictable and few
- Publish folder APIs with `index.ts` to avoid deep imports
- Avoid God folders with unrelated modules

Scaling Considerations

- Prefer feature-based for fast navigation and ownership
- Use layer-based where cross-cutting concerns dominate
- Adopt aliases to keep imports stable as code moves

# 🧪 Mini Code Challenge

Design a folder structure for a mid-size automation suite (10–20 features). Explain your top-level folders and index strategy.

# 📝 Assignment

Write:

“My 1–2 rule(s) for when to create a new folder”

# ❓ Quick Quiz

- What are the tradeoffs between feature and layer structures?
- Why use `index.ts` at the folder level?
- How do aliases help during refactors?

# 🤖 AI Tutor Prompts

“Propose a folder layout for a team of 5 across 15 features.”

# 💡 Lightbulb Reflection

Which structure best fits your team’s current workflow?

# 🎯 Interview Prep

“Explain a folder restructuring you led and its impact.”
