# ✅ Lesson 03 — Working With string, number, boolean

Module: 02 — Variables, Types, and Type Annotations

# 🎯 Lesson Objective

You will understand:

- The three most common primitive types
- How to use them in TypeScript
- How TypeScript enforces correct type usage

# 📝 Text Mode (Full Explanation)

string

```
let title: string = "Automation Engineer";
```

number

```
let retries: number = 3;
```

boolean

```
let isCompleted: boolean = false;
```

Why These Types Matter

Most real-world values fall into these three categories. Automation engineers use them for:

- API data
- Config values
- Status flags
- User input

Incorrect Assignments

```
let quantity: number = 10;
quantity = "ten"; // ❌ error

let isLoggedIn: boolean = true;
isLoggedIn = "yes"; // ❌ error
```

These bugs happen often in JavaScript — TypeScript catches them all.

# 🧪 Mini Code Challenge

Declare:

- A string for username
- A number for score
- A boolean flag for login status

# 📝 Assignment

Write:

“3 Examples of Bugs TypeScript Prevents Using Primitive Types”

# ❓ Quick Quiz

- Name the 3 main primitive types.
- What type represents true/false values?
- Why shouldn't you assign strings to numbers?

# 🤖 AI Tutor Prompts

“Give me 10 practice examples of strings/numbers/booleans.”

# 💡 Lightbulb Reflection

Which primitive type do you use most in daily life?

# 🎯 Interview Prep

“Explain the difference between string, number, and boolean.”
