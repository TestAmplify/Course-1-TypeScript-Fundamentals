# ✅ Lesson 04 — Async Usage in Real-World Scenarios

Module: 05 — Arrays, Async, and Real-World Usage

# 🎯 Lesson Objective

You will understand:

* How async is used in real workflows
* How to handle delayed operations
* How async improves reliability
* How this prepares you for Playwright

# 📝 Text Mode (Full Explanation)

Real Example: Simulating Delay

```
function wait(ms: number) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function runTest() {
  console.log("Starting test");
  await wait(2000);
  console.log("Step completed");
}
```

Why This Matters

In real automation:

✔ Pages load slowly
✔ Elements take time to appear
✔ API calls take time

Async helps manage all of that.

# 🧪 Mini Code Challenge

Create a function:

* Print "Loading..."
* Wait 1 second
* Print "Done"

# 📝 Assignment

Write:

“Situations where async is required in testing.”

# ❓ Quick Quiz

* Why do we need delays?
* What does await pause?
* What happens without async?

# 🤖 AI Tutor Prompts

“Give real examples of async operations in web apps.”

# 💡 Lightbulb Reflection

Which part of a test flow would require waiting?

# 🎯 Interview Prep

“Where would you use async/await in automation?”