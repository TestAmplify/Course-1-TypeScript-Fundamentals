# ✅ Lesson 06 — Using Types & Interfaces in Functions

Module: 04 — Objects, Interfaces, and Type Aliases

# 🎯 Lesson Objective

You will understand:

- How to accept typed objects as parameters
- How interfaces improve function clarity
- How TypeScript enforces correct data in function calls

# 📝 Text Mode (Full Explanation)

Using Interfaces With Functions

```
interface User {
  name: string;
  age: number;
}

function printUser(u: User) {
  console.log(u.name, u.age);
}
```

Returning Objects

```
function createUser(): User {
  return {
    name: "Toby",
    age: 30
  };
}
```

Benefits in Automation

✔ Typed config objects
✔ Typed API payloads
✔ Typed test data
✔ Typed reusable utilities

# 🧪 Mini Code Challenge

Create:

```
interface Employee {
  name: string;
  role: string;
}

function hire(e: Employee): void {}
```

Call the function with correct and incorrect data.

# 📝 Assignment

Write:

“Why Typed Function Parameters Improve Code Quality”

# ❓ Quick Quiz

- Why use interfaces in function parameters?
- Can a function return an interface type?
- What happens with incorrect argument shapes?

# 🤖 AI Tutor Prompts

“Explain how to use interfaces in functions.”

# 💡 Lightbulb Reflection

Will typed parameters help you write cleaner Playwright tests?

# 🎯 Interview Prep

“Explain how functions use typed objects in TypeScript.”
