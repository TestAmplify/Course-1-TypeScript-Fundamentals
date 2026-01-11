# ✅ Lesson 03 — Return Types

Module: 03 — Functions and Parameters

# 🎯 Lesson Objective

You will understand:

- What return values are
- How to annotate return types
- Why return types improve code safety
- How to write functions that return data

# 📝 Text Mode (Full Explanation)

Basic Return Type

```
function getAge(): number {
  return 25;
}
```

Returning Strings

```
function getGreeting(): string {
  return "Hello!";
}
```

Returning Booleans

```
function isValid(): boolean {
  return true;
}
```

Return Type Errors

```
function sayHi(): string {
  return 123; // ❌ error
}
```

The return type must match.

Why Return Types Matter in Automation

Great for:

✔ Reusable helpers
✔ Data validation
✔ API utilities
✔ Selector helpers
✔ Test preparations

# 🧪 Mini Code Challenge

Write:

```
function getFullName(first: string, last: string): string
```

Return:

```
first + " " + last
```

# 📝 Assignment

Write:

“Why Return Types Improve Application and Automation Stability”

# ❓ Quick Quiz

- What is a return type?
- Why do we annotate return values?
- What happens when the function returns the wrong type?

# 🤖 AI Tutor Prompts

“Explain return types with 10 examples.”

# 💡 Lightbulb Reflection

How do return types make your code more predictable?

# 🎯 Interview Prep

“Explain how return types work in TypeScript.”
