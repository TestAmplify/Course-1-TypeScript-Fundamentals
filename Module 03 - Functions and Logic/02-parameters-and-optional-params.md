# ✅ Lesson 02 — Parameters and Optional Parameters

Module: 03 — Functions and Logic
Track: Test Automation Engineer — Course 1 (TypeScript Fundamentals)

# 🎯 Lesson Objective

By the end of this lesson, you will understand:

* What parameters are
* How to pass data into functions
* Required vs optional parameters
* Default values
* How parameters make functions flexible

# 📝 Text Mode (Full Explanation)

What Are Parameters?

Parameters allow functions to receive input values.

Example:

```
function greetUser(name: string) {
  console.log("Hello " + name);
}

greetUser("Tony");
```

Here, "Tony" is passed into the function.

Required Parameters

These must be provided:

```
function login(username: string, password: string) {
  console.log(username, password);
}
```

Optional Parameters

Add ? to make a parameter optional:

```
function greet(name?: string) {
  console.log("Hello " + name);
}
```

Default Parameters

```
function greet(name: string = "Guest") {
  console.log("Hello " + name);
}
```

If no value is passed, "Guest" is used.

# 🧪 Mini Code Challenge

Create a function:

```
createUser(name: string, role: string = "user")
```

Call it with:

* Only name
* Name and role

# 📝 Assignment

Write:

“How parameters make functions reusable.”

# ❓ Quick Quiz

* What is a parameter?
* What symbol makes a parameter optional?
* What is a default parameter?

# 🤖 AI Tutor Prompts

* “Explain parameters using real-life examples.”
* “Show 3 ways to use optional parameters.”

# 💡 Lightbulb Reflection

Why would login functions need parameters?

# 🎯 Interview Prep

“What is the difference between required and optional parameters?”