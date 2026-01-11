# ✅ Lesson 02 — Callbacks vs Promises vs Async/Await

Module: 09 — Asynchronous Programming and Promises

# 🎯 Lesson Objective

You will understand:

- How callbacks work and their pitfalls
- Why promises improve readability and error handling
- How async/await simplifies promise code

# 📝 Text Mode (Full Explanation)

Callbacks

Pros: simple; Cons: callback hell, error handling is manual.

Promises

Chainable, built-in error propagation via `catch`, composable with `all`.

Async/Await

Syntactic sugar over promises for sequential-looking code.

Comparison Snapshot

- Callback: `doTask(cb)`
- Promise: `doTask().then(...)`
- Async/Await: `const r = await doTask()`

# 🧪 Mini Code Challenge

Refactor a callback-based function to return a promise, then to `async/await`.

# ▶️ How to Run the Example

- Open `Module 09 - Asynchronous Programming and Promises/02-callbacks-vs-promises-vs-async-await.ts`
- Run with `npx ts-node 02-callbacks-vs-promises-vs-async-await.ts`

# 📝 Assignment

Write:

“Which style I prefer and why (with pros/cons)”

# ❓ Quick Quiz

- What are common issues with callbacks?
- How do promises handle errors?
- Why does async/await improve readability?

# 🤖 AI Tutor Prompts

“Give me three versions of the same async function: callback, promise, async/await.”

# 💡 Lightbulb Reflection

Which version felt easiest to trace step-by-step?

# 🎯 Interview Prep

“Explain differences between callbacks, promises, and async/await with code.”
