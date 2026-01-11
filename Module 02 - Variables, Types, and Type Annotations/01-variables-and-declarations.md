# ✅ Lesson 01 — Variables and Declarations

Module: 02 — Variables, Types, and Type Annotations
Track: Test Automation Engineer — Course 1 (TypeScript Fundamentals)

# 🎯 Lesson Objective

By the end of this lesson, you will understand:

- How to declare variables using let, const, and var
- Why let and const are preferred in TypeScript
- How variable scope works
- How variable reassignment works
- How TypeScript prevents mistakes during declaration

# 📝 Text Mode (Full Explanation)

Variable Declaration Keywords

| Keyword | Meaning               | Reassignment? | Scope   |
|---------|-----------------------|---------------|---------|
| let     | Modern variable       | ✔ Yes         | Block   |
| const   | Constant value        | ❌ No         | Block   |
| var     | Old JavaScript variable | ✔ Yes       | Function|

Use let and const ONLY.
Avoid var in all modern code.

Examples

Using let:

```
let age = 25;
age = 30; // allowed
```

Using const:

```
const appName = "TestAmplify";
// appName = "NewName"; ❌ Error — cannot reassign
```

Why TypeScript Improves Variable Safety

TypeScript tracks:

- variable type
- variable value
- expected behavior

Example:

```
let welcomeMessage = "Hello!";
welcomeMessage = 123; // ❌ Type error
```

JavaScript would allow this — TypeScript prevents it.

# 🧪 Mini Code Challenge

Create:

```
let status = "active";
const maxRetries = 3;
```

Try changing:

- status to a number → observe error
- maxRetries to another number → observe error

# 📝 Assignment

Write:

“Differences Between let, const, and var — In My Words”

# ❓ Quick Quiz

- Which variable keyword prevents reassignment?
- Which keyword is outdated and should be avoided?
- What does block scope mean?

# 🤖 AI Tutor Prompts

- “Explain the difference between let and const like I'm new to coding.”
- “Show examples where var behaves incorrectly.”

# 💡 Lightbulb Reflection

Which keyword will you use most often — and why?

# 🎯 Interview Prep

“Explain the differences between let, const, and var.”
