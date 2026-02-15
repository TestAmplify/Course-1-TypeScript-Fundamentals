# ✅ Lesson 06 — Practical Data Modeling Examples

Module: 04 — Objects and Data Modeling

# 🎯 Lesson Objective

You will understand:

* How to model real automation data
* How to create structured test user objects
* How to design config objects
* How data modeling supports automation frameworks

# 📝 Text Mode (Full Explanation)

Example — Test User Model

```
interface TestUser {
  username: string;
  password: string;
  role: "admin" | "tester" | "viewer";
}
```

Example — Environment Config

```
interface Config {
  baseUrl: string;
  environment: "dev" | "staging" | "prod";
}
```

Why This Matters

In real automation projects, we store:

✔ Users
✔ Credentials
✔ URLs
✔ Settings
✔ Roles

Inside structured objects.

This makes test code clean and organized.

# 🧪 Mini Code Challenge

Create an interface:

```
interface TestConfig {
  baseUrl: string;
  timeout: number;
}
```

Create an object using it.

# 📝 Assignment

Write:

“Data structures I would use in an automation framework.”

# ❓ Quick Quiz

* Why is data modeling important?
* What kind of data would you model first?
* How does structure help maintain code?

# 🤖 AI Tutor Prompts

“Show examples of real automation config objects.”

# 💡 Lightbulb Reflection

What 3 objects would every automation project need?

# 🎯 Interview Prep

“How would you model test data using TypeScript?”