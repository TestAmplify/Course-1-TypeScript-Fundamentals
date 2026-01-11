# ✅ Lesson 04 — The any, unknown, and never Types

Module: 02 — Variables, Types, and Type Annotations

# 🎯 Lesson Objective

You will learn:

- What any is and why it’s dangerous
- What unknown is and why it’s safer
- What never represents
- When to use (and avoid) each type

# 📝 Text Mode (Full Explanation)

any — The Escape Hatch

```
let data: any = 10;
data = "hello"; // allowed
data = true;    // allowed
```

any disables type checking.

Avoid any unless absolutely necessary.

unknown — Safer Alternative

```
let value: unknown = "hello";

if (typeof value === "string") {
  console.log(value.toUpperCase());
}
```

You must check the type before using it.

never — A Type That Should Never Happen

Used for:

- unreachable code
- functions that always throw
- infinite loops

Example:

```
function fail(message: string): never {
  throw new Error(message);
}
```

You’ll rarely use never, but it's important to understand.

# 🧪 Mini Code Challenge

Create variables with:

- any
- unknown
- a function that returns never

# 📝 Assignment

Write:

“Why I Will Avoid using any in My Automation Projects”

# ❓ Quick Quiz

- Why is any dangerous?
- How is unknown different from any?
- What does never represent?

# 🤖 AI Tutor Prompts

“Explain the difference between any, unknown, and never.”

# 💡 Lightbulb Reflection

Which of these types was hardest to understand? Why?

# 🎯 Interview Prep

“When would you use unknown instead of any?”
