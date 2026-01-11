# ✅ Lesson 05 — Error Handling with Async/Await

Module: 09 — Asynchronous Programming and Promises

# 🎯 Lesson Objective

You will learn:

- How to use `try/catch` around `await`
- How to propagate and wrap errors
- How `finally` ensures cleanup

# 📝 Text Mode (Full Explanation)

`try/catch`

Surround awaited calls to handle rejections.

Propagating Errors

Re-throw or wrap with context for better debugging.

Cleanup with `finally`

Run cleanup actions regardless of success/failure.

# 🧪 Mini Code Challenge

Create an async function that throws 50% of the time; handle it gracefully and log a fallback result.

# ▶️ How to Run the Example

- Open `Module 09 - Asynchronous Programming and Promises/05-error-handling-with-async-await.ts`
- Run with `npx ts-node 05-error-handling-with-async-await.ts`

# 📝 Assignment

Write:

“My error handling strategy for flaky network tests”

# ❓ Quick Quiz

- Where do you put `try/catch`?
- Why wrap errors with context?
- What does `finally` guarantee?

# 🤖 AI Tutor Prompts

“Suggest patterns to catch and report errors in async flows.”

# 💡 Lightbulb Reflection

Which error handling technique will you adopt first?

# 🎯 Interview Prep

“Explain async error handling patterns and when to use them.”
