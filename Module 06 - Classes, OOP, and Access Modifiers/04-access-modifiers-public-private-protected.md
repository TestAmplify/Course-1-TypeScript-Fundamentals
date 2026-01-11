# ✅ Lesson 04 — Access Modifiers (public, private, protected)

Module: 06 — Classes, OOP, and Access Modifiers

# 🎯 Lesson Objective

You will understand:

- What access modifiers do
- The difference between public, private, and protected
- How access rules protect your code
- How modifiers are used in automation frameworks

# 📝 Text Mode (Full Explanation)

public (default)

Accessible anywhere.

```
class User {
  public name = "Toby";
}
```

private

Accessible only inside the same class.

```
class User {
  private password = "secret";
}
```

protected

Accessible inside the class and subclasses.

```
class User {
  protected role = "admin";
}
```

Why Modifiers Matter

✔ hide sensitive details
✔ enforce clean architecture
✔ prevent accidental misuse
✔ improve readable code

Playwright POMs use modifiers often.

# 🧪 Mini Code Challenge

Create:

```
class Account {
  public username: string;
  private password: string;
}
```

Try accessing the private field → observe error.

# 📝 Assignment

Write:

“Why private properties protect automation code quality”

# ❓ Quick Quiz

- What is the default access modifier?
- What does private prevent?
- When do we use protected?

# 🤖 AI Tutor Prompts

“Explain access modifiers using real-life examples.”

# 💡 Lightbulb Reflection

Which modifier makes the most sense for you to use?

# 🎯 Interview Prep

“Explain public vs private vs protected.”
