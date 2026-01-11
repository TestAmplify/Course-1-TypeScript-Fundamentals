# ✅ Lesson 04 — Async/Await Basics

Module: 09 — Asynchronous Programming and Promises

# 🎯 Lesson Objective

You will understand:

- `async` functions and returning promises
- `await` control flow
- Sequential vs parallel patterns

# 📝 Text Mode (Full Explanation)

`async` Function

Declares a function that returns a promise.

`await`

Pauses within the `async` function until the promise settles (without blocking the thread).

Sequential vs Parallel

Use `await` for steps that depend on previous results; use `Promise.all` for independent work.

# 🧪 Mini Code Challenge

Write two independent async tasks and run them sequentially, then with `Promise.all`. Compare behavior.

# ▶️ How to Run the Example

- Open `Module 09 - Asynchronous Programming and Promises/04-async-await-basics.ts`
- Run with `npx ts-node 04-async-await-basics.ts`

# 📝 Assignment

Write:

“Where sequential vs parallel execution matters in my tests”

# ❓ Quick Quiz

- What does `async` change about a function?
- What does `await` do inside it?
- When is `Promise.all` the right choice?

# 🤖 AI Tutor Prompts

“Create simple async tasks showing sequential vs parallel flows.”

# 💡 Lightbulb Reflection

Which part of async/await clarified your mental model most?

# 🎯 Interview Prep

“Explain async/await and show where you’d use it.”
