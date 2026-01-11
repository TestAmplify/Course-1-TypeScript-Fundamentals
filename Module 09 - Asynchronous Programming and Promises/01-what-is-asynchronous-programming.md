# ✅ Lesson 01 — What Is Asynchronous Programming

Module: 09 — Asynchronous Programming and Promises
Track: Test Automation Engineer — Course 1 (TypeScript Fundamentals)

# 🎯 Lesson Objective

By the end of this lesson, you will understand:

- What asynchronous programming means
- How the event loop schedules work
- Why async code is essential in automation

# 📝 Text Mode (Full Explanation)

What Does “Asynchronous” Mean?

Code doesn’t block while waiting; it schedules work to finish later.

Event Loop Basics

- Synchronous code runs first.
- Asynchronous tasks (timers, promises, I/O) complete later.
- Results are handled by callbacks or promise handlers.

Example: Timer vs Sync

```
console.log("A");
setTimeout(() => console.log("B"), 0);
console.log("C"); // Order: A, C, B
```

Automation Context

✔ waiting for elements/states
✔ API calls and network waits
✔ reading test data from files

# 🧪 Mini Code Challenge

Explain why `setTimeout(fn, 0)` doesn’t run immediately and demonstrate the output order.

# ▶️ How to Run the Example

- Open `Module 09 - Asynchronous Programming and Promises/01-what-is-asynchronous-programming.ts`
- Run with `npx ts-node 01-what-is-asynchronous-programming.ts`

# 📝 Assignment

Write:

“Where I encounter async behavior in my automation work”

# ❓ Quick Quiz

- What is asynchronous programming?
- What role does the event loop play?
- Why can’t we block during network calls?

# 🤖 AI Tutor Prompts

“Explain the event loop with a timeline of A/C/B prints.”

# 💡 Lightbulb Reflection

Which part of async behavior surprised you today?

# 🎯 Interview Prep

“Explain async vs sync in JavaScript with a simple example.”
