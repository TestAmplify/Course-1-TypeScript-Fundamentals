# ✅ Lesson 02 — Typed Arrays

Module: 05 — Arrays, Tuples, and Enums

# 🎯 Lesson Objective

You will learn:

- How to specify array types
- How to restrict arrays to a single type
- How TypeScript enforces array item correctness

# 📝 Text Mode (Full Explanation)

Typed Array Examples

```
let scores: number[] = [10, 20, 30];
let usernames: string[] = ["Toby", "Linda"];
let flags: boolean[] = [true, false, true];
```

Incorrect Assignment Example

```
scores.push("hello"); // ❌ error
```

Generic Array Syntax

```
let values: Array<number> = [1, 2, 3];
```

Both syntaxes are correct.

Why Typed Arrays Help Automation

✔ strict test data
✔ safer loops
✔ better IntelliSense
✔ fewer runtime bugs

# 🧪 Mini Code Challenge

Create:

```
let retryCounts: number[] = [1, 2, 3];
```

Try adding a string → observe error.

# 📝 Assignment

Write:

“Why Typed Arrays Prevent Many Automation Errors”

# ❓ Quick Quiz

- How do you type an array of strings?
- What happens when you push the wrong type?
- Why use typed arrays?

# 🤖 AI Tutor Prompts

“Explain typed arrays with real coding examples.”

# 💡 Lightbulb Reflection

Do typed arrays feel natural or strict? Why?

# 🎯 Interview Prep

“How do you define typed arrays in TypeScript?”
