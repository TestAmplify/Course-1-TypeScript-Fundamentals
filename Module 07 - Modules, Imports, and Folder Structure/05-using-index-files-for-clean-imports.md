# ✅ Lesson 05 — Using Index Files for Clean Imports

Module: 07 — Modules, Imports, and Folder Structure

# 🎯 Lesson Objective

You will understand:

- What an `index.ts` file does
- How to centralize exports per folder
- How index files keep imports short and clean

# 📝 Text Mode (Full Explanation)

Basic Index Pattern

```
// src/pages/login/index.ts
export * from "./LoginPage";
export * from "./selectors";
```

Consuming the Index

```
import { LoginPage } from "@/pages/login";
```

Folder-Level API

Index files define a stable API for a folder, preventing deep path imports.

Benefits

✔ shorter imports
✔ clear public surface
✔ easier refactors

# 🧪 Mini Code Challenge

Create an `index.ts` for a `utils` folder that re-exports `strings` and `numbers` modules. Import from `utils` in a test file.

# 📝 Assignment

Write:

“How Index Files Simplify My Imports”

# ❓ Quick Quiz

- What does `index.ts` typically export?
- Why prefer folder-level imports?
- How do index files improve refactors?

# 🤖 AI Tutor Prompts

“Show index patterns for pages, api, and utils folders.”

# 💡 Lightbulb Reflection

Which folder would benefit most from an index file?

# 🎯 Interview Prep

“Explain index files and clean import design.”

# ▶️ How to Run the Example

- `cd examples/module-08`
- `npm install`
- `npm run build`
- `npm start`

See `examples/module-08/src/pages/login/index.ts` for a folder-level index re-export and import it via `@/pages/login`.
