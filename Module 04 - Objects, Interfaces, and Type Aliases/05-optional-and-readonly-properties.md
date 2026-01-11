# ✅ Lesson 05 — Optional and readonly Properties

Module: 04 — Objects, Interfaces, and Type Aliases

# 🎯 Lesson Objective

You will learn:

- How to make properties optional
- How to protect properties with readonly
- Why optional and readonly bring flexibility and safety

# 📝 Text Mode (Full Explanation)

Optional Properties

Use ?: 

```
interface User {
  name: string;
  email?: string;
}
```

email may or may not exist.

Readonly Properties

Use readonly:

```
interface Config {
  readonly version: string;
  theme: string;
}
```

version cannot be changed once assigned.

Real Automation Use Cases

Optional:

- test metadata
- optional config overrides
- API fields depending on environment

Readonly:

- constants
- environment settings
- versioned configs

# 🧪 Mini Code Challenge

Create:

```
interface Account {
  readonly id: number;
  username: string;
  email?: string;
}
```

Try modifying the readonly field → observe error.

# 📝 Assignment

Write:

“Where Optional and Readonly Are Useful in a Test Framework”

# ❓ Quick Quiz

- How do you make a property optional?
- How do you make a property readonly?
- Why use readonly fields?

# 🤖 AI Tutor Prompts

“Give 5 examples of readonly properties in real apps.”

# 💡 Lightbulb Reflection

Which feature do you think you'll use more — optional or readonly?

# 🎯 Interview Prep

“Explain optional and readonly properties.”
