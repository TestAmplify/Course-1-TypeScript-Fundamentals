# ✅ Lesson 02 — Function Parameters

Module: 03 — Functions and Parameters

# 🎯 Lesson Objective

You will understand:

- How to pass values into functions
- How to annotate parameter types
- Why parameter typing prevents bugs

# 📝 Text Mode (Full Explanation)

Function With Parameters

```
function greetUser(name: string) {
  console.log("Hello, " + name);
}
greetUser("Toby");
```

Multiple Parameters

```
function add(a: number, b: number) {
  return a + b;
}
```

Why Parameter Types Matter

TypeScript ensures:

✔ Correct number of arguments
✔ Correct argument types
✔ No unexpected errors

Example:

```
add("5", 10); // ❌ error
```

# 🧪 Mini Code Challenge

Create:

```
function multiply(x: number, y: number): number
```

Return the product.

# 📝 Assignment

Write:

“How Parameter Types Help Prevent Bugs”

# ❓ Quick Quiz

- What is a function parameter?
- Why must parameters be typed?
- What happens when you pass the wrong type?

# 🤖 AI Tutor Prompts

“Give me 10 practice problems for function parameters.”

# 💡 Lightbulb Reflection

Which function parameter types do you think you'll use most in automation?

# 🎯 Interview Prep

“Explain how parameters work in TypeScript functions.”
