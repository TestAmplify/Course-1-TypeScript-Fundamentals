# ✅ Lesson 06 — Introduction to Enums

Module: 05 — Arrays, Tuples, and Enums

# 🎯 Lesson Objective

You will understand:

- What enums are
- Why enums provide semantic meaning
- How enums improve code clarity
- How to create numeric and string enums

# 📝 Text Mode (Full Explanation)

What Is an Enum?

An enum represents a set of named values.

Numeric Enum

```
enum Status {
  Success,
  Failed,
  Pending
}
```

String Enum

```
enum Environment {
  Dev = "dev",
  Staging = "staging",
  Prod = "prod"
}
```

Why Enums Matter

✔ clear allowed values
✔ self-documenting code
✔ no magic strings
✔ perfect for automation flags

# 🧪 Mini Code Challenge

Create an enum:

```
enum Role { Admin, Tester, Viewer }
```

Print a value.

# 📝 Assignment

Write:

“Enums I Could Use in a Real Automation Framework”

# ❓ Quick Quiz

- What is an enum?
- What is the difference between numeric and string enums?
- Why are enums safer than strings?

# 🤖 AI Tutor Prompts

“Give enum examples for real web apps.”

# 💡 Lightbulb Reflection

What enum could help you clean up your test code?

# 🎯 Interview Prep

“Explain enums in TypeScript.”
