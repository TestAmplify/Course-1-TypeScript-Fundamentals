# ✅ Lesson 07 — Literal Types

Module: 02 — Variables, Types, and Type Annotations

# 🎯 Lesson Objective

You will understand:

- What literal types are
- How to create exact-value types
- Why literal types enforce strict correctness
- How literal types work with unions

# 📝 Text Mode (Full Explanation)

What Is a Literal Type?

A literal type restricts a variable to an exact value.

Example:

```
let environment: "dev" | "staging" | "prod";
```

This variable may ONLY contain one of those values.

Why Literal Types Are Useful

Great for:

✔ Environments
✔ Automation test modes
✔ API method restrictions
✔ Config flags
✔ Status indicators

Example:

```
let role: "admin" | "tester" | "viewer";
```

Literal Types + Unions = Power

Literal types are usually combined with unions to restrict state.

# 🧪 Mini Code Challenge

Create:

```
let testMode: "smoke" | "regression" | "full";
```

Assign valid and invalid values.

# 📝 Assignment

Write:

“Literal Types I Can Use in Automation Configurations”

# ❓ Quick Quiz

- What is a literal type?
- Why are literal types safer than strings?
- How do you combine literal types and unions?

# 🤖 AI Tutor Prompts

“Give me examples of literal types used in real applications.”

# 💡 Lightbulb Reflection

Where could literal types prevent mistakes in your future automation framework?

# 🎯 Interview Prep

“Explain literal types with an example.”
