# ✅ Lesson 02 — Importing and Exporting

Module: 07 — Modules, Imports, and Folder Structure

# 🎯 Lesson Objective

You will learn:

- How to export values from a module
- How to import values into another file
- How to keep imports/export clean and maintainable

# 📝 Text Mode (Full Explanation)

Named Exports

```
// math.ts
export const PI = 3.14;
export function circleArea(r: number) { return PI * r * r; }
```

Importing Named Exports

```
import { PI, circleArea } from "./math";
```

Default Exports

```
// logger.ts
export default function log(msg: string) { console.log(msg); }
```

Importing Default Exports

```
import log from "./logger";
```

Re-exporting From an Index

```
// utils/index.ts
export * from "./math";
export { default as log } from "./logger";
```

Why Imports/Exports Matter in Automation

✔ Shared page utilities
✔ Reusable data builders
✔ Centralized helpers for API and config

# 🧪 Mini Code Challenge

Create two files: `a.ts` exporting a function, `b.ts` importing and calling it.

# 📝 Assignment

Write:

“How Clean Imports Reduce Confusion in Test Suites”

# ❓ Quick Quiz

- What’s the difference between named and default export?
- How do you re-export from an index file?
- Why split code into multiple modules?

# 🤖 AI Tutor Prompts

“Give me import/export practice with small utilities.”

# 💡 Lightbulb Reflection

Which import style feels more readable for you?

# 🎯 Interview Prep

“Explain import/export patterns in TypeScript projects.”

# ▶️ How to Run the Example

- `cd examples/module-08`
- `npm install`
- `npm run build`
- `npm start`

Practice by creating files under `examples/module-08/src/` and importing/exporting them in `src/index.ts`.
