# ✅ Lesson 01 — Understanding Objects

Module: 04 — Objects, Interfaces, and Type Aliases
Track: Test Automation Engineer — Course 1 (TypeScript Fundamentals)

# 🎯 Lesson Objective

By the end of this lesson, you will understand:

- What objects are
- How to define object structures
- How TypeScript enforces object shape correctness
- Why objects are used throughout automation frameworks

# 📝 Text Mode (Full Explanation)

What Is an Object?

An object stores information in key–value pairs.

Example:

```
const user = {
  name: "Toby",
  age: 30,
  isAdmin: true
};
```

Accessing Object Properties

```
console.log(user.name);
console.log(user.age);
```

Why Objects Matter in Automation

Objects describe:

✔ Page data
✔ Test data
✔ API responses
✔ Config options
✔ Environment variables

Automation = handling structured data → objects are essential.

TypeScript Object Types

```
const product: { name: string; price: number; inStock: boolean } = {
  name: "Laptop",
  price: 1200,
  inStock: true
};
```

TypeScript forces the object to match this shape.

# 🧪 Mini Code Challenge

Create an object:

```
let account: { id: number; username: string; isActive: boolean };
```

Assign valid values.

Try assigning invalid types → observe TypeScript errors.

# 📝 Assignment

Write:

“Three Places Objects Are Used in Automation Testing”

# ❓ Quick Quiz

- What is an object?
- How do you define an object type in TS?
- Why are objects important for automation work?

# 🤖 AI Tutor Prompts

“Explain objects in TypeScript using real-life examples.”

# 💡 Lightbulb Reflection

Which object type did you find most useful?

# 🎯 Interview Prep

“Explain how objects work in TypeScript.”
