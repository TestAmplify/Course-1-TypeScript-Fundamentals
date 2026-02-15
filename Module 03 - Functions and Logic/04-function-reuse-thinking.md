# ✅ Lesson 04 — Function Reuse Thinking

Module: 03 — Functions and Logic
Track: Test Automation Engineer — Course 1 (TypeScript Fundamentals)

# 🎯 Lesson Objective

By the end of this lesson, you will understand:

* How to identify repeated logic
* When to create reusable functions
* How reuse makes code cleaner
* How automation depends on reusable steps

# 📝 Text Mode (Full Explanation)

Avoid Repetition

Repeating the same steps many times makes code messy.

Example of repetition:

```
console.log("Open login page");
console.log("Enter username");
console.log("Enter password");
```

Better Approach

```
function loginFlow() {
  console.log("Open login page");
  console.log("Enter username");
  console.log("Enter password");
}

loginFlow();
```

Benefits of Reuse

* Less code
* Easier updates
* Cleaner structure
* Fewer mistakes

Common Reusable Actions in Testing

* Login
* Logout
* Fill form
* Navigate to page

# 🧪 Mini Code Challenge

Create a function called:

```
openDashboard()
```

Print 3 steps inside.

Call it twice.

# 📝 Assignment

Write:

“3 repeated actions in testing that should be turned into functions.”

# ❓ Quick Quiz

* Why is repeating code bad?
* What is reuse?
* What are common reusable actions in testing?

# 🤖 AI Tutor Prompts

* “Give examples of reusable functions in testing.”
* “Explain code duplication in simple terms.”

# 💡 Lightbulb Reflection

What step would you turn into a function first?

# 🎯 Interview Prep

“Why is reusable code important in software development?”