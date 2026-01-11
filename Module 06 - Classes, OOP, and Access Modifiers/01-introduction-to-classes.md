# ✅ Lesson 01 — Introduction to Classes

Module: 06 — Classes, OOP, and Access Modifiers
Track: Test Automation Engineer — Course 1 (TypeScript Fundamentals)

# 🎯 Lesson Objective

By the end of this lesson, you will understand:

- What classes are
- How classes create reusable structures
- How OOP (Object-Oriented Programming) works
- Why classes are essential in automation (especially with Playwright Page Objects)

# 📝 Text Mode (Full Explanation)

What Is a Class?

A class is a blueprint for creating objects.

Example:

```
class User {
  name: string = "Guest";
}
```

Create an object:

```
const u = new User();
console.log(u.name);
```

Why Classes Matter in Automation

Classes power:

✔ Page Object Models
✔ Test utilities
✔ API clients
✔ Config managers
✔ Reusable components

Playwright strongly encourages class-based architecture.

Basic Class Example

```
class Car {
  brand: string = "Toyota";
  start() {
    console.log("Engine started");
  }
}
```

# 🧪 Mini Code Challenge

Create a class:

```
class Product {
  title: string = "Default";
}
```

Instantiate it.

# 📝 Assignment

Write:

“Where Classes Will Help Me in Automation Projects”

# ❓ Quick Quiz

- What is a class?
- What is an instance?
- Why are classes important in automation frameworks?

# 🤖 AI Tutor Prompts

“Explain classes using a real-life analogy.”

# 💡 Lightbulb Reflection

What clicked for you when learning classes?

# 🎯 Interview Prep

“What is a class in TypeScript?”
