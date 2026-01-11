# ✅ Lesson 06 — Union Types

Module: 02 — Variables, Types, and Type Annotations

# 🎯 Lesson Objective

You will understand:

- What union types are
- How to allow multiple possible value types
- Why unions help create flexible but safe code

# 📝 Text Mode (Full Explanation)

What Is a Union Type?

A union allows a variable to hold one of several types:

```
let id: string | number;
id = 10;
id = "A123";
```

Why Union Types Matter

Automation often works with:

- IDs that may be numeric OR string-based
- API values that vary
- Optional string/boolean flags
- Configurations that accept multiple formats

Unions allow flexibility without losing safety.

Example With Logic

```
function printId(id: string | number) {
  console.log("Your ID:", id);
}
```

# 🧪 Mini Code Challenge

Create:

```
let status: "active" | "inactive" | "pending";
```

Assign each one and observe.

# 📝 Assignment

Write:

“A Real Automation Example Where Union Types Are Useful”

# ❓ Quick Quiz

- What is a union type?
- How do unions increase flexibility?
- Provide one union example.

# 🤖 AI Tutor Prompts

“Give me 5 union type practice questions.”

# 💡 Lightbulb Reflection

Where do you think unions will appear in real automation projects?

# 🎯 Interview Prep

“Explain union types in TypeScript.”
