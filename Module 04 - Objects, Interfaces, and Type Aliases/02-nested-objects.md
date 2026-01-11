# ✅ Lesson 02 — Nested Objects

Module: 04 — Objects, Interfaces, and Type Aliases

# 🎯 Lesson Objective

You will learn:

- How to define objects inside other objects
- How to type nested structures
- How nested objects help model real-world data
- How nested objects appear in automation frameworks

# 📝 Text Mode (Full Explanation)

Basic Nested Object

```
const user = {
  name: "Toby",
  address: {
    city: "Houston",
    zip: 77001
  }
};
```

Typing Nested Objects

```
const settings: {
  theme: string;
  layout: {
    width: number;
    height: number;
  };
} = {
  theme: "dark",
  layout: { width: 1200, height: 800 }
};
```

Why Nested Objects Matter

Automation deals with deeply nested data:

✔ API responses
✔ Test payloads
✔ DOM metadata
✔ Config files (playwright.config.ts)
✔ Error logs

Example:

```
const response = {
  status: 200,
  data: {
    user: {
      name: "Linda",
      role: "admin"
    }
  }
};
```

# 🧪 Mini Code Challenge

Create a nested object:

```
let employee: {
  name: string;
  contact: {
    email: string;
    phone: string;
  };
};
```

# 📝 Assignment

Write:

“How Nested Objects Are Used in Real API Testing”

# ❓ Quick Quiz

- What is a nested object?
- How do you type nested structures?
- Why are nested objects common in automation?

# 🤖 AI Tutor Prompts

“Show me 5 nested object practice exercises.”

# 💡 Lightbulb Reflection

Was typing nested objects easier or harder than expected?

# 🎯 Interview Prep

“Explain how to model complex data with nested objects.”
