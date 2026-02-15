# ✅ Lesson 03 — Interfaces Basics

Module: 04 — Objects and Data Modeling

# 🎯 Lesson Objective

You will understand:

* What an interface is
* How interfaces define object structure
* Why interfaces are cleaner than inline typing
* How interfaces help organize large projects

# 📝 Text Mode (Full Explanation)

What Is an Interface?

An interface defines the shape of an object.

Example:

```
interface User {
  name: string;
  age: number;
  isActive: boolean;
}
```

Using the Interface

```
let user: User = {
  name: "Tony",
  age: 30,
  isActive: true
};
```

Why Interfaces Matter

They help:

✔ Keep code clean
✔ Reuse object structures
✔ Make large projects easier to manage

In automation, interfaces are used for:

* Test user models
* API response models
* Config structures

# 🧪 Mini Code Challenge

Create an interface:

```
interface Product {
  name: string;
  price: number;
}
```

Create an object using it.

# 📝 Assignment

Write:

“Why interfaces are better than writing object types repeatedly.”

# ❓ Quick Quiz

* What is an interface?
* Why use an interface?
* How do you apply an interface to an object?

# 🤖 AI Tutor Prompts

“Explain interfaces in a beginner-friendly way.”

# 💡 Lightbulb Reflection

How could interfaces help manage test data?

# 🎯 Interview Prep

“What is an interface in TypeScript?”