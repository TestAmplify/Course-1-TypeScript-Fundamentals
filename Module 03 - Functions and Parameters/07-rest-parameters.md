# ✅ Lesson 07 — Rest Parameters

Module: 03 — Functions and Parameters

# 🎯 Lesson Objective

You will understand:

- What rest parameters are
- How to accept unlimited arguments
- Why rest parameters simplify flexible functions

# 📝 Text Mode (Full Explanation)

Rest Parameter Syntax

```
function sum(...numbers: number[]) {
  return numbers.reduce((t, n) => t + n, 0);
}
```

You can pass unlimited numbers.

Why Rest Parameters Matter

✔ Flexible
✔ Clean
✔ Ideal for automation config
✔ Used in utility methods

Example automation use:

```
function runTests(...testNames: string[]) {
  console.log("Running:", testNames);
}
```

# 🧪 Mini Code Challenge

Write:

```
function logMessages(...msgs: string[])
```

Call it with 1, 2, and 5 strings.

# 📝 Assignment

Write:

“Why Rest Parameters Are Useful in Automation Helpers”

# ❓ Quick Quiz

- What does ... mean in TypeScript functions?
- What type is used with rest parameters?
- Can rest parameters accept unlimited values?

# 🤖 AI Tutor Prompts

“Give me practice problems for rest parameters.”

# 💡 Lightbulb Reflection

Where could rest parameters simplify your coding?

# 🎯 Interview Prep

“Explain rest parameters in TypeScript.”
