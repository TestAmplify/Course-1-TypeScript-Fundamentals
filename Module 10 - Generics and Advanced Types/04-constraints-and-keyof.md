# ✅ Lesson 04 — Constraints and `keyof`

Module: 10 — Generics and Advanced Types

# 🎯 Lesson Objective

You will learn:

- How constraints restrict generic parameters
- How `keyof` gets property names of a type
- How to combine both for safe property access

# 📝 Text Mode (Full Explanation)

Constraints with `extends`

```
function hasLength<T extends { length: number }>(x: T): boolean {
  return x.length > 0;
}
```

Using `keyof`

```
type User = { id: number; name: string };
type UserKeys = keyof User; // "id" | "name"
```

Safe Property Access

```
function getProp<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

const u = { id: 1, name: "Ada" };
const id = getProp(u, "id"); // number
```

# 🧪 Mini Code Challenge

Implement `setProp<T, K extends keyof T>(obj: T, key: K, value: T[K])` and use it on a sample object.

# 📝 Assignment

Write:

“Three places I’ll use `keyof` for safer code”

# ❓ Quick Quiz

- What does `extends` do in generics?
- What values does `keyof T` produce?
- Why is `getProp` safer than `obj[key: string]`?

# 🤖 AI Tutor Prompts

“Generate 5 `keyof` exercises with increasing difficulty.”

# 💡 Lightbulb Reflection

Which constraint will prevent the most runtime errors?

# 🎯 Interview Prep

“Explain constraints and `keyof` with code examples.”
