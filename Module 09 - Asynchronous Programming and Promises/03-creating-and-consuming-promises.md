# ✅ Lesson 03 — Creating and Consuming Promises

Module: 09 — Asynchronous Programming and Promises

# 🎯 Lesson Objective

You will learn:

- How to create a promise
- How to resolve/reject and attach handlers
- How to consume with `then/catch` and `async/await`

# 📝 Text Mode (Full Explanation)

Creating a Promise

```
const p = new Promise<number>((resolve) => {
  setTimeout(() => resolve(42), 500);
});
```

Consuming

```
p.then(v => console.log(v)).catch(e => console.error(e));
```

Awaiting

```
const v = await p;
```

Rejecting and Handling Errors

Use `reject(err)` and `catch`/`try/catch`.

# 🧪 Mini Code Challenge

Create a promise that may randomly reject; handle both success and failure.

# ▶️ How to Run the Example

- Open `Module 09 - Asynchronous Programming and Promises/03-creating-and-consuming-promises.ts`
- Run with `npx ts-node 03-creating-and-consuming-promises.ts`

# 📝 Assignment

Write:

“When I would use `then/catch` vs `await` and why”

# ❓ Quick Quiz

- How do you create a promise?
- Where do you handle rejections?
- What’s the difference between `then` and `await`?

# 🤖 AI Tutor Prompts

“Make three promises and consume them with both styles.”

# 💡 Lightbulb Reflection

Did `await` make the flow clearer for you?

# 🎯 Interview Prep

“Explain how to create and consume promises with examples.”
