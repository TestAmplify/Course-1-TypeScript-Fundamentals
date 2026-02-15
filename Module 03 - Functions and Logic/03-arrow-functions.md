# ✅ Lesson 03 — Arrow Functions

Module: 03 — Functions and Logic
Track: Test Automation Engineer — Course 1 (TypeScript Fundamentals)

# 🎯 Lesson Objective

By the end of this lesson, you will understand:

* What arrow functions are
* How they differ from normal functions
* When to use them
* How they simplify code

# 📝 Text Mode (Full Explanation)

What is an Arrow Function?

Arrow functions are a shorter way to write functions.

Example:

```
const greet = () => {
  console.log("Hello!");
};
```

With Parameters

```
const greetUser = (name: string) => {
  console.log("Hello " + name);
};
```

Returning Values

```
const add = (a: number, b: number): number => {
  return a + b;
};
```

Short Form Return

```
const add = (a: number, b: number): number => a + b;
```

Why Arrow Functions Matter

You will see them often in:

* Helper utilities
* Test callbacks
* Setup functions

# 🧪 Mini Code Challenge

Create an arrow function that:

* Takes a number
* Returns that number multiplied by 2

# 📝 Assignment

Write:

“When would I use an arrow function instead of a normal function?”

# ❓ Quick Quiz

* What symbol defines an arrow function?
* Are arrow functions shorter than normal functions?
* Can arrow functions return values?

# 🤖 AI Tutor Prompts

* “Explain arrow functions in a simple way.”
* “Show 5 examples comparing normal vs arrow functions.”

# 💡 Lightbulb Reflection

Which style feels easier to read for you?

# 🎯 Interview Prep

“What is an arrow function and why is it popular?”