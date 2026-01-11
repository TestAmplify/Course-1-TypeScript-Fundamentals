# ✅ Lesson 04 — Introduction to Tuples

Module: 05 — Arrays, Tuples, and Enums

# 🎯 Lesson Objective

You will understand:

- What tuples are
- How tuples differ from arrays
- How TypeScript enforces tuple structure
- Real-world cases where tuples matter

# 📝 Text Mode (Full Explanation)

What Is a Tuple?

A tuple is an array with fixed length and fixed types.

Example:

```
let person: [string, number] = ["Toby", 30];
```

This tuple must always be:

- a string
- a number

Incorrect Tuple Examples

```
person = [30, "Toby"]; // ❌ wrong order
person = ["Toby"]; // ❌ missing item
```

Why Tuples Matter

✔ predictable structure
✔ useful for coordinates
✔ useful for key-value pairs
✔ common in framework returns

# 🧪 Mini Code Challenge

Create a tuple:

```
let result: [boolean, string];
```

Assign:

```
[true, "Success"]
```

# 📝 Assignment

Write:

“One Scenario Where Tuples Make More Sense Than Arrays”

# ❓ Quick Quiz

- What is a tuple?
- How is it different from an array?
- Why does TypeScript enforce tuple order?

# 🤖 AI Tutor Prompts

“Give me 10 tuple exercises.”

# 💡 Lightbulb Reflection

Were tuples easier or harder than arrays?

# 🎯 Interview Prep

“Explain tuples with an example.”
