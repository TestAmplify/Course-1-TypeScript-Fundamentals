# ✅ Lesson 05 — Arrow Functions

Module: 03 — Functions and Parameters

# 🎯 Lesson Objective

You will learn:

- What arrow functions are
- Why arrow functions are preferred in modern TypeScript
- How to rewrite regular functions into arrow functions

# 📝 Text Mode (Full Explanation)

Arrow Function Syntax

```
const greet = (): void => {
  console.log("Hello!");
};
```

Arrow Function With Parameters

```
const add = (a: number, b: number): number => {
  return a + b;
};
```

Shortened Arrow Function

```
const square = (x: number): number => x * x;
```

Why Arrow Functions Are Useful

✔ Shorter syntax
✔ Cleaner code
✔ Great for callbacks
✔ Used heavily with Playwright

Example:

```
test('login', async ({ page }) => {
  // arrow function here
});
```

# 🧪 Mini Code Challenge

Rewrite:

```
function double(n: number) {
  return n * 2;
}
```

As an arrow function.

# 📝 Assignment

Write:

“Three Arrow Functions I Converted Today”

# ❓ Quick Quiz

- What symbol defines an arrow function?
- Are arrow functions shorter than regular functions?
- Where are arrow functions often used in automation?

# 🤖 AI Tutor Prompts

“Show me 10 practice arrow function quizzes.”

# 💡 Lightbulb Reflection

Do arrow functions feel easier to read? Why or why not?

# 🎯 Interview Prep

“Explain arrow functions and why they're used.”
