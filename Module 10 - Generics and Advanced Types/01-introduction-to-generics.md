# ✅ Lesson 01 — Introduction to Generics

Module: 10 — Generics and Advanced Types

# 🎯 Lesson Objective

You will understand:

- What generics are and why they exist
- How type parameters (`<T>`) make code reusable and safe
- Simple examples that replace `any` with precise types

# 📝 Text Mode (Full Explanation)

What Are Generics?

Generics let you write code that works for many types while preserving type safety.

Identity Function

```
function identity<T>(value: T): T {
  return value;
}

const a = identity<string>("hello");
const b = identity(42); // T inferred as number
```

Generic Arrays and Collections

```
const numbers: Array<number> = [1, 2, 3];
const strings: string[] = ["a", "b"];
```

Benefits Over `any`

- Maintain the exact type across inputs/outputs
- Enable autocompletion and static guarantees
- Prevent accidental type mixing

# 🧪 Mini Code Challenge

Write a generic `wrap<T>(value: T)` that returns `{ value: T }`. Use with a string and a number.

# 📝 Assignment

Write:

“Where generics will reduce `any` usage in my project”

# ❓ Quick Quiz

- What problem do generics solve?
- How does TypeScript infer `T`?
- Why are generics safer than `any`?

# 🤖 AI Tutor Prompts

“Show three simple generic helpers and how they infer types.”

# 💡 Lightbulb Reflection

Which piece of code would benefit most from generics?

# 🎯 Interview Prep

“Explain generics and their advantages with a code example.”
