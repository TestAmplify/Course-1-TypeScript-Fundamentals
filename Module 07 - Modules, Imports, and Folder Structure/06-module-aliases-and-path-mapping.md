# ✅ Lesson 06 — Module Aliases and Path Mapping

Module: 07 — Modules, Imports, and Folder Structure

# 🎯 Lesson Objective

You will learn:

- What module aliases are
- How path mapping simplifies imports
- How to configure TypeScript for clean paths

# 📝 Text Mode (Full Explanation)

Why Use Aliases?

Long relative paths are hard to maintain:

```
import { LoginPage } from "../../pages/login/LoginPage";
```

Aliases keep imports clean:

```
import { LoginPage } from "@/pages/login";
```

TypeScript Path Mapping (tsconfig.json)

```
{
  "compilerOptions": {
    "baseUrl": "./src",
    "paths": {
      "@/*": ["*"]
    }
  }
}
```

Node/Tooling Integration

In runtimes that don’t read tsconfig paths, use matching aliases via your bundler/test runner configuration.

Automation Benefits

✔ consistent imports
✔ easier moves/renames
✔ less relative path noise

# 🧪 Mini Code Challenge

Draft a `tsconfig.json` with `baseUrl` and `paths` for `@/*`. Show one import using the alias.

# 📝 Assignment

Write:

“How Path Mapping Will Clean Up My Test Imports”

# ❓ Quick Quiz

- What is an alias?
- How do paths map in TypeScript?
- Why prefer aliases over long relative paths?

# 🤖 AI Tutor Prompts

“Help me configure path aliases for a Playwright + TypeScript project.”

# 💡 Lightbulb Reflection

Which imports are ugliest today and need aliases?

# 🎯 Interview Prep

“Explain path mapping and why teams use it.”

# ▶️ How to Run the Example

- `cd examples/module-08`
- `npm install`
- `npm run build`
- `npm start`

The alias `@/*` is configured in `examples/module-08/tsconfig.json`. Import modules using `@/` from `src/index.ts`.
