# ✅ Lesson 05 — Type Inference

Module: 02 — Variables, Types, and Type Annotations

# 🎯 Lesson Objective

You will understand:

- How TypeScript can automatically detect types
- When type annotations are unnecessary
- When type annotations should be added manually

# 📝 Text Mode (Full Explanation)

Automatic Type Inference

TypeScript automatically detects types:

```
let score = 100;     // inferred: number
let username = "Tom"; // inferred: string
let done = false;    // inferred: boolean
```

No annotations needed.

When to Rely on Inference

✔ simple variables
✔ obvious values
✔ helper functions
✔ return values

When NOT to Rely on Inference

❌ complex objects
❌ function parameters
❌ API responses
❌ automation selectors and configs

Example:

```
function add(a, b) {
  return a + b; // ❌ a and b could be anything
}
```

Better:

```
function add(a: number, b: number): number {
  return a + b;
}
```

# 🧪 Mini Code Challenge

Declare 3 variables without type annotations.
See what types TypeScript infers.

# 📝 Assignment

Write:

“When Should Testers Trust Type Inference?”

# ❓ Quick Quiz

- What is type inference?
- When does TypeScript infer a type?
- When should you add explicit types?

# 🤖 AI Tutor Prompts

“Explain TypeScript inference like I’m new to programming.”

# 💡 Lightbulb Reflection

Do you prefer explicit annotations or inference? Why?

# 🎯 Interview Prep

“Explain type inference in TypeScript.”
