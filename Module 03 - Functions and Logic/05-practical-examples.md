# ✅ Lesson 05 — Practical Examples (Automation Mindset)

Module: 03 — Functions and Logic
Track: Test Automation Engineer — Course 1 (TypeScript Fundamentals)

# 🎯 Lesson Objective

By the end of this lesson, you will understand:

* How functions are used in real testing scenarios
* How to structure helper-style functions
* How parameters make test logic dynamic
* How this connects to Playwright

# 📝 Text Mode (Full Explanation)

Example — Login Helper

```
function login(username: string, password: string) {
  console.log("Open login page");
  console.log("Type username:", username);
  console.log("Type password:", password);
  console.log("Click login");
}
```

Call it:

```
login("admin", "1234");
```

Example — Form Fill Helper

```
function fillForm(name: string, email: string) {
  console.log("Typing name:", name);
  console.log("Typing email:", email);
}
```

Example — Logger Utility

```
function logStep(step: string) {
  console.log("Step:", step);
}
```

These patterns will later become real Playwright helpers.

# 🧪 Mini Code Challenge

Create a function:

```
searchProduct(productName: string)
```

Print steps:

* Open search
* Type product name
* Click search

# 📝 Assignment

Write:

“How helper functions make automation easier.”

# ❓ Quick Quiz

* What is a helper function?
* Why use parameters in helpers?
* How does this help test automation?

# 🤖 AI Tutor Prompts

* “Show examples of helper functions in automation.”
* “Explain how functions connect to Playwright tests.”

# 💡 Lightbulb Reflection

Which helper function would you create first in a real project?

# 🎯 Interview Prep

“How are functions used in test automation frameworks?”