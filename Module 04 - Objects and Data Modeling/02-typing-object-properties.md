# ✅ Lesson 02 — Typing Object Properties

Module: 04 — Objects and Data Modeling

# 🎯 Lesson Objective

You will understand:

* How to add types to object properties
* Why typed objects prevent mistakes
* How TypeScript validates object structure
* How to define object shape clearly

# 📝 Text Mode (Full Explanation)

Typing an Object

TypeScript allows us to define the expected structure of an object.

Example:

```
let user: { name: string; age: number; isActive: boolean } = {
  name: "Tony",
  age: 30,
  isActive: true
};
```

TypeScript now ensures:

* name must be a string
* age must be a number
* isActive must be a boolean

If a wrong type is assigned, TypeScript throws an error.

Example Error

```
let user: { name: string; age: number } = {
  name: "Tony",
  age: "thirty" // ❌ Error
};
```

Why This Matters in Automation

This prevents mistakes in:

✔ Test data
✔ Config objects
✔ API responses
✔ User models

# 🧪 Mini Code Challenge

Create a typed object:

```
let product: { name: string; price: number };
```

Assign valid and invalid values.

# 📝 Assignment

Write:

“How typed objects improve code safety.”

# ❓ Quick Quiz

* What does typing an object mean?
* Why is structure validation important?
* What happens if a wrong type is assigned?

# 🤖 AI Tutor Prompts

“Show examples of typed objects in real applications.”

# 💡 Lightbulb Reflection

How could typed objects prevent automation bugs?

# 🎯 Interview Prep

“How do you type an object in TypeScript?”