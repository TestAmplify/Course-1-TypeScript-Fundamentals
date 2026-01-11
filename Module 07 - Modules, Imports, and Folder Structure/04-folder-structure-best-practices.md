# ✅ Lesson 04 — Folder Structure Best Practices

Module: 07 — Modules, Imports, and Folder Structure

# 🎯 Lesson Objective

You will learn:

- How to organize files by feature or layer
- How to keep imports simple and stable
- How to design scalable automation folders

# 📝 Text Mode (Full Explanation)

Common Layouts

Feature-based:

```
src/
  pages/
    login/
      LoginPage.ts
      index.ts
  api/
    client/
      ApiClient.ts
      index.ts
  utils/
    strings.ts
    numbers.ts
```

Layer-based:

```
src/
  pages/
  tests/
  utils/
  config/
```

Best Practices

- Group related files together
- Keep names descriptive and consistent
- Avoid giant folders with unrelated code
- Prefer short import paths via index files

Automation Focus

✔ Dedicated `pages` for POMs
✔ `tests` grouped by area
✔ `utils` for shared helpers
✔ `config` for app/test settings

# 🧪 Mini Code Challenge

Sketch a folder layout for a small Playwright project with pages, tests, and utils.

# 📝 Assignment

Write:

“My Preferred Folder Structure and Why”

# ❓ Quick Quiz

- What are two common ways to structure projects?
- Why group by feature?
- Why use index files?

# 🤖 AI Tutor Prompts

“Show example folder trees for small vs large test suites.”

# 💡 Lightbulb Reflection

Which structure fits your team’s workflow?

# 🎯 Interview Prep

“Explain folder structure choices for a TypeScript automation project.”

# ▶️ How to Run the Example

- `cd examples/module-08`
- `npm install`
- `npm run build`
- `npm start`

Explore the structure under `examples/module-08/src/` and adjust folders to match the patterns from this lesson.
