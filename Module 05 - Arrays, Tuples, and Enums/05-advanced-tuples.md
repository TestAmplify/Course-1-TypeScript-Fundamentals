# ✅ Lesson 05 — Advanced Tuples

Module: 05 — Arrays, Tuples, and Enums

# 🎯 Lesson Objective

You will understand:

- Optional tuple items
- Readonly tuples
- Tuple spreads
- How tuples help structure multi-value data

# 📝 Text Mode (Full Explanation)

Optional Tuple Items

```
let user: [string, number?] = ["Linda"];
```

Readonly Tuples

```
const settings: readonly [string, number] = ["dark", 1080];
```

Cannot modify:

```
settings[0] = "light"; // ❌ error
```

Tuple Spread Example

```
let coords: [number, number, ...number[]] = [10, 20, 30, 40];
```

Why Advanced Tuples Matter in Automation

Used for:

✔ returning multiple values
✔ combining locators + metadata
✔ returning API status + body

Example:

```
function getStatus(): [number, string] {
  return [200, "OK"];
}
```

# 🧪 Mini Code Challenge

Create a readonly tuple with:

- a username
- a login timestamp

# 📝 Assignment

Write:

“Why Readonly Tuples Prevent Accidental Test Data Mutations”

# ❓ Quick Quiz

- What does readonly mean?
- Can tuples have optional items?
- What is a tuple spread?

# 🤖 AI Tutor Prompts

“Give me 5 advanced tuple use cases.”

# 💡 Lightbulb Reflection

Which tuple feature impressed you the most?

# 🎯 Interview Prep

“Explain advanced tuple patterns in TypeScript.”
