# ✅ Lesson 06 — Inheritance and Extends

Module: 06 — Classes, OOP, and Access Modifiers

# 🎯 Lesson Objective

You will understand:

- What inheritance is
- How child classes extend parent classes
- Why inheritance reduces duplication
- How inheritance appears in automation frameworks

# 📝 Text Mode (Full Explanation)

Basic Inheritance

```
class Animal {
  move() { console.log("Moving"); }
}

class Dog extends Animal {
  bark() { console.log("Woof"); }
}
```

Usage:

```
const d = new Dog();
d.move();
d.bark();
```

Why Inheritance Helps

✔ reduces duplicated code
✔ creates shared functionality
✔ provides reusable structures
✔ supports scalable architecture

Automation Example

Parent:

```
class BasePage {
  constructor(public page: any) {}
  async navigate(url: string) {
    await this.page.goto(url);
  }
}
```

Child:

```
class LoginPage extends BasePage {
  async login() { /* ... */ }
}
```

# 🧪 Mini Code Challenge

Create:

- a Vehicle class
- a Car class that extends it

# 📝 Assignment

Write:

“How Inheritance Applies to Page Object Models”

# ❓ Quick Quiz

- What does extends do?
- Why use inheritance?
- Can child classes access parent methods?

# 🤖 AI Tutor Prompts

“Explain inheritance using simple analogies.”

# 💡 Lightbulb Reflection

What part of inheritance clicked the most?

# 🎯 Interview Prep

“Explain inheritance in OOP.”
