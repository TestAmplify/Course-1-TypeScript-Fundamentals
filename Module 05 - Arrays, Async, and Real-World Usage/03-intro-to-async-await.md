# ✅ Lesson 03 — Intro to Async and Await

Module: 05 — Arrays, Async, and Real-World Usage

# 🎯 Lesson Objective

You will understand:

* What asynchronous code means
* Why async/await exists
* How async functions work
* Why async is critical in automation
* How to write basic async functions

# 📝 Text Mode (Full Explanation)

What Is Async?

Some operations take time to complete.

Examples:

* Loading a page
* Fetching data
* Waiting for an element

JavaScript handles this using asynchronous programming.

Async Function

```
async function getData() {
  return "Data received";
}
```

Using Await

```
async function showData() {
  const result = await getData();
  console.log(result);
}
```

Why This Matters in Automation

Playwright uses async/await heavily.

Examples:

* Waiting for page load
* Clicking buttons
* Fetching elements

# 🧪 Mini Code Challenge

Create an async function that returns:

```
"Test completed"
```

Use await to print the result.

# 📝 Assignment

Write:

“Why async/await is important in test automation.”

# ❓ Quick Quiz

* What does async mean?
* What does await do?
* Why is async used in testing?

# 🤖 AI Tutor Prompts

“Explain async/await in simple beginner terms.”

# 💡 Lightbulb Reflection

What test actions might need waiting?

# 🎯 Interview Prep

“What is async/await and why is it used?”