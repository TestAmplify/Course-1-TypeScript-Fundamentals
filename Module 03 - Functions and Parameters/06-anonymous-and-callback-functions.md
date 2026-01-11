# ✅ Lesson 06 — Anonymous and Callback Functions

Module: 03 — Functions and Parameters

# 🎯 Lesson Objective

You will learn:

- What anonymous functions are
- What callback functions are
- How callbacks are used in automation scripts
- How to write callback-friendly arrow functions

# 📝 Text Mode (Full Explanation)

Anonymous Functions

Functions with no name:

```
setTimeout(function () {
  console.log("Hello");
}, 1000);
```

Callback Functions

A callback is a function passed INTO another function:

```
function processUser(callback: () => void) {
  callback();
}
```

Callback + Arrow Function

```
setTimeout(() => {
  console.log("Done");
}, 1000);
```

Real Automation Use Case

In Playwright:

```
test('my test', async ({ page }) => {
  // callback used here
});
```

# 🧪 Mini Code Challenge

Write a callback that prints:

```
Callback executed!
```

# 📝 Assignment

Write:

“Where Are Callbacks Used in Playwright?”

# ❓ Quick Quiz

- What is an anonymous function?
- What is a callback function?
- Why are callbacks useful?

# 🤖 AI Tutor Prompts

“Explain callbacks using real-life analogies.”

# 💡 Lightbulb Reflection

Do callbacks make sense now? Why or why not?

# 🎯 Interview Prep

“Explain callbacks in JavaScript/TypeScript.”
