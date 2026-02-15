# ✅ Lesson 01 — Import and Export Basics

Module: 06 — Project Structure and Imports

# 🎯 Lesson Objective

You will understand:

* What imports and exports are
* Why code is split across files
* How to share logic between files
* How this applies to test helpers

# 📝 Text Mode (Full Explanation)

Why Split Code Into Files?

Large projects organize code into smaller pieces.

Example:

* helpers.ts
* login.ts
* config.ts

Exporting Code

```
export function greet() {
  console.log("Hello");
}
```

Importing Code

```
import { greet } from "./helpers";

greet();
```

Why This Matters in Automation

Used for:

✔ Helper functions
✔ Page objects
✔ Config files

# 🧪 Mini Code Challenge

Create:

* helpers.ts
* Export a function
* Import and use it in another file

# 📝 Assignment

Write:

“Why splitting code into files makes projects cleaner.”

# ❓ Quick Quiz

* What does export do?
* What does import do?
* Why split code?

# 🤖 AI Tutor Prompts

“Explain import/export using real-life examples.”

# 💡 Lightbulb Reflection

What helper would you store in a separate file?

# 🎯 Interview Prep

“What are imports and exports in TypeScript?”