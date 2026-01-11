# ✅ Lesson 05 — Getters and Setters

Module: 06 — Classes, OOP, and Access Modifiers

# 🎯 Lesson Objective

You will learn:

- What getters and setters are
- Why encapsulation improves data safety
- How getters and setters structure logic

# 📝 Text Mode (Full Explanation)

Getter Example

```
class Person {
  private _age = 20;
  get age() {
    return this._age;
  }
}
```

Setter Example

```
class Person {
  private _age = 20;
  set age(value: number) {
    if (value > 0) this._age = value;
  }
}
```

Why Use Getters/Setters?

✔ validation
✔ security
✔ abstraction
✔ clean API design

# 🧪 Mini Code Challenge

Create a class:

```
class BankAccount {
  private _balance = 0;
  get balance() {
    return this._balance;
  }
  set balance(value: number) {
    if (value >= 0) this._balance = value;
  }
}
```

# 📝 Assignment

Write:

“When Would I Use Getters and Setters in a Playwright Page Object?”

# ❓ Quick Quiz

- What does a getter do?
- What does a setter do?
- Why not expose properties directly?

# 🤖 AI Tutor Prompts

“Give 5 practice problems for getters/setters.”

# 💡 Lightbulb Reflection

What type of data would you protect using getters/setters?

# 🎯 Interview Prep

“Explain getters and setters with an example.”
