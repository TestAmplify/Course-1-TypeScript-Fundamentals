# ✅ Lesson 01 — What Are Modules

Module: 07 — Modules, Imports, and Folder Structure
Track: Test Automation Engineer — Course 1 (TypeScript Fundamentals)

# 🎯 Lesson Objective

By the end of this lesson, you will understand:

- What modules are
- Why modules keep code organized
- How modules enable reuse across files
- Where modules show up in automation projects

# 📝 Text Mode (Full Explanation)

What Is a Module?

A module is a file whose code is isolated and can export/import values.

Example:

```
// utils/math.ts
export function add(a: number, b: number) {
  return a + b;
}
```

Used In Another File:

```
// app.ts
import { add } from "./utils/math";
console.log(add(2, 3));
```

Why Modules Matter in Automation

✔ Separate page objects
✔ Reusable test utilities
✔ Shared config and constants
✔ Clear boundaries between features

Module Rules

- One responsibility per file
- Export only what’s needed
- Keep imports clean and explicit

# 🧪 Mini Code Challenge

Create `helpers/string.ts` exporting `toUpper(s: string): string`. Import and use it.

# 📝 Assignment

Write:

“Where Modules Improve Maintainability in My Automation Codebase”

# ❓ Quick Quiz

- What is a module?
- How do modules relate to files?
- Why do modules help with reuse?

# 🤖 AI Tutor Prompts

“Show simple module examples used in Playwright test suites.”

# 💡 Lightbulb Reflection

Which part of modules feels most helpful for you?

# 🎯 Interview Prep

“Explain modules and why they matter in TypeScript.”

# ▶️ How to Run the Example

- `cd examples/module-08`
- `npm install`
- `npm run build`
- `npm start`

Then open `examples/module-08/src/index.ts` and add module imports/exports per this lesson.
