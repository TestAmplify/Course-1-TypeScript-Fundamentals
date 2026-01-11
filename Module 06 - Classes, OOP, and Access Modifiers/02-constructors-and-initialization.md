# ✅ Lesson 02 — Constructors and Initialization

Module: 06 — Classes, OOP, and Access Modifiers

# 🎯 Lesson Objective

You will understand:

- What constructors do
- How to initialize class properties
- How to pass arguments into constructors

# 📝 Text Mode (Full Explanation)

What Is a Constructor?

A constructor runs when the object is created.

```
class Person {
  name: string;
  constructor(name: string) {
    this.name = name;
  }
}
```

Usage:

```
const p = new Person("Toby");
console.log(p.name);
```

Why Constructors Matter

They allow:

✔ dependency injection
✔ setting initial values
✔ configuring test helpers
✔ initializing page objects

# 🧪 Mini Code Challenge

Create:

```
class Book {
  title: string;
  constructor(title: string) {
    this.title = title;
  }
}
```

Create 2 books from it.

# 📝 Assignment

Write:

“How Constructors Make Page Objects Cleaner in Playwright”

# ❓ Quick Quiz

- When does a constructor run?
- How do you assign constructor arguments?
- Why are constructors important?

# 🤖 AI Tutor Prompts

“Explain constructors with beginner examples.”

# 💡 Lightbulb Reflection

What was the clearest part of constructors?

# 🎯 Interview Prep

“Explain what a constructor is and why it’s used.”
