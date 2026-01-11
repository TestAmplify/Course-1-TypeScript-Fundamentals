# ✅ Lesson 07 — Overriding Methods

Module: 06 — Classes, OOP, and Access Modifiers

# 🎯 Lesson Objective

You will understand:

- What method overriding is
- How child classes replace parent behavior
- Why overriding is important in OOP design

# 📝 Text Mode (Full Explanation)

Method Overriding Example

```
class Animal {
  speak() {
    console.log("Some sound");
  }
}

class Dog extends Animal {
  speak() {
    console.log("Bark!");
  }
}
```

Why Override Methods?

✔ customize behavior
✔ specialize child classes
✔ create flexible architecture
✔ adapt parent behavior to new needs

Automation Use Case

Base selector logic:

```
class BasePage {
  getTitle() { /* base logic */ }
}
```

Override for specific page:

```
class DashboardPage extends BasePage {
  getTitle() { /* override logic */ }
}
```

# 🧪 Mini Code Challenge

Override a method called describe() in a subclass.

# 📝 Assignment

Write:

“How Overriding Helps When Building Test Framework Layers”

# ❓ Quick Quiz

- What is method overriding?
- Why override methods?
- Can child override parent behavior?

# 🤖 AI Tutor Prompts

“Give 10 overriding practice exercises.”

# 💡 Lightbulb Reflection

Which example made overriding easiest to understand?

# 🎯 Interview Prep

“Explain method overriding in TypeScript.”
