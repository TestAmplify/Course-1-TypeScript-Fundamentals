# ✅ Lesson 03 — Default vs Named Exports

Module: 07 — Modules, Imports, and Folder Structure

# 🎯 Lesson Objective

You will understand:

- The difference between default and named exports
- When to use each
- How to keep module APIs consistent

# 📝 Text Mode (Full Explanation)

Default Export

```
// service.ts
export default class Service {}
```

Importing Default

```
import Service from "./service";
```

Named Export

```
// utils.ts
export function format(s: string) { return s.trim(); }
export function slug(s: string) { return s.toLowerCase().replace(/\s+/g, "-"); }
```

Importing Named

```
import { format, slug } from "./utils";
```

Choosing Between Them

- Default: modules with a single primary export
- Named: modules exposing multiple utilities

Consistency Tips

- Avoid mixing default and many named exports in the same file
- Keep names stable to prevent import churn

# 🧪 Mini Code Challenge

Create one file with a default export and one with two named exports. Import both.

# 📝 Assignment

Write:

“When I Choose Default vs Named Exports — With Examples”

# ❓ Quick Quiz

- What does default export mean?
- How do you import named functions?
- When is a default export appropriate?

# 🤖 AI Tutor Prompts

“Provide 5 cases to choose default vs named exports.”

# 💡 Lightbulb Reflection

Which style will you standardize in your projects?

# 🎯 Interview Prep

“Explain default vs named exports with code.”

# ▶️ How to Run the Example

- `cd examples/module-08`
- `npm install`
- `npm run build`
- `npm start`

Create one module with a default export and another with named exports in `src/`, then import them in `src/index.ts`.
