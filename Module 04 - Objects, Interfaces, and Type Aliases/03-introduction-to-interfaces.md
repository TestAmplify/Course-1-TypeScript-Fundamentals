# ✅ Lesson 03 — Introduction to Interfaces

Module: 04 — Objects, Interfaces, and Type Aliases

# 🎯 Lesson Objective

You will understand:

- What interfaces are
- How interfaces define object shapes
- Why interfaces improve code readability
- How interfaces help scale automation frameworks

# 📝 Text Mode (Full Explanation)

What Is an Interface?

An interface defines the structure an object must follow.

Example:

```
interface User {
  name: string;
  age: number;
  isAdmin: boolean;
}

const u: User = {
  name: "Toby",
  age: 30,
  isAdmin: true
};
```

Why Interfaces Are Better Than Inline Types

✔ Cleaner
✔ Reusable
✔ Scalable
✔ Easier to maintain

Interfaces are used heavily in Playwright configs & API modeling.

Interfaces Bring Consistency

Every object that claims to be a User must match the interface.

# 🧪 Mini Code Challenge

Define:

```
interface Product {
  id: number;
  title: string;
  price: number;
}
```

Create a product object matching it.

# 📝 Assignment

Write:

“Why Interfaces Make Automation Code Cleaner and More Scalable”

# ❓ Quick Quiz

- What is an interface?
- Why use interfaces?
- What happens if an object doesn’t match its interface?

# 🤖 AI Tutor Prompts

“Explain interfaces with visual metaphors.”

# 💡 Lightbulb Reflection

What did you like most about interfaces?

# 🎯 Interview Prep

“Explain what an interface is in TypeScript.”
