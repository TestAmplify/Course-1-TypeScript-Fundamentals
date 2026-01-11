# ✅ Lesson 03 — Properties and Methods

Module: 06 — Classes, OOP, and Access Modifiers

# 🎯 Lesson Objective

You will understand:

- What properties are
- What methods are
- How both form the structure and behavior of a class

# 📝 Text Mode (Full Explanation)

Properties

Variables that belong to the class.

```
class User {
  username: string = "Guest";
}
```

Methods

Functions inside a class.

```
class User {
  username: string = "Guest";
  login() {
    console.log(this.username + " logged in");
  }
}
```

Using an Object

```
const u = new User();
u.login();
```

Why This Matters in Automation

Properties → selectors, URLs, config
Methods → actions (click, type, navigate)

```
class LoginPage {
  usernameField = "#username";
  login() { /* click logic */ }
}
```

# 🧪 Mini Code Challenge

Create a class with:

- 2 properties
- 1 method

# 📝 Assignment

Write:

“Difference Between Properties and Methods — In My Words”

# ❓ Quick Quiz

- What is a property?
- What is a method?
- How are methods used in automation?

# 🤖 AI Tutor Prompts

“Give me 10 practice problems with classes and methods.”

# 💡 Lightbulb Reflection

Do methods feel natural to work with? Why?

# 🎯 Interview Prep

“Explain the difference between properties and methods.”
