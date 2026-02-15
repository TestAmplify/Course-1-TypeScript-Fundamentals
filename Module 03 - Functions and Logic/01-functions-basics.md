# ✅ Lesson 01 — Functions Basics

Module: 03 — Functions and Logic
Track: Test Automation Engineer — Course 1 (TypeScript Fundamentals)

# 🎯 Lesson Objective

By the end of this lesson, you will understand:

* What a function is in TypeScript
* Why functions are important in automation
* How to create a basic function
* How to call a function
* How functions help avoid repeated code

# 📝 Text Mode (Full Explanation)

What is a Function?

A function is a reusable block of code that performs a task.

Instead of writing the same logic multiple times, you write it once and call it whenever needed.

This is very important in test automation because many steps repeat, such as:

* Logging in
* Filling forms
* Navigating pages

Basic Function Syntax

```
function greet() {
  console.log("Hello!");
}
```

Calling a Function

```
greet();
```

Functions Make Code Reusable

Instead of repeating:

```
console.log("Opening login page");
console.log("Entering username");
console.log("Entering password");
```

We can group it:

```
function loginSteps() {
  console.log("Opening login page");
  console.log("Entering username");
  console.log("Entering password");
}

loginSteps();
```

# 🧪 Mini Code Challenge

Create a function that prints:

```
"Welcome to TestAmplify"
```

Call the function 3 times.

# 📝 Assignment

Write in your own words:

“Why functions are important in test automation.”

# ❓ Quick Quiz

* What is the main purpose of a function?
* How do you run a function?
* Why should you avoid repeating the same code?

# 🤖 AI Tutor Prompts

* “Explain what a function is using simple real-life examples.”
* “Show 3 situations where functions are useful in automation.”

# 💡 Lightbulb Reflection

What repeated steps in testing could be turned into functions?

# 🎯 Interview Prep

“What is a function and why is it important in programming?”