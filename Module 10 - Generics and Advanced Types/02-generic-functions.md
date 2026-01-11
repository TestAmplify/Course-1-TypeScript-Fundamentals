# ✅ Lesson 02 — Generic Functions

Module: 10 — Generics and Advanced Types

# 🎯 Lesson Objective

You will learn:

- How to define and call generic functions
- How multiple type parameters work (`<T, U>`) 
- How constraints restrict valid types

# 📝 Text Mode (Full Explanation)

Generic Map

```
function map<T, U>(items: T[], fn: (x: T) => U): U[] {
  return items.map(fn);
}

const lengths = map(["a", "bb"], s => s.length); // number[]
```

Result Wrapper

```
function wrapResponse<T>(data: T) {
  return { ok: true as const, data };
}

const r = wrapResponse({ id: 1 }); // { ok: true, data: { id: number } }
```

Constrained Generic

```
function toStringSafe<T extends { toString(): string }>(x: T): string {
  return x.toString();
}
```

# 🧪 Mini Code Challenge

Create `pluck<T, K extends keyof T>(arr: T[], key: K): T[K][]` that returns an array of the property values.

# 📝 Assignment

Write:

“Two generic helpers I’ll add and why they help”

# ❓ Quick Quiz

- What do `<T, U>` mean in a function signature?
- Why use constraints like `extends`?
- How does inference work in generic calls?

# 🤖 AI Tutor Prompts

“Give me generic function patterns for collections and results.”

# 💡 Lightbulb Reflection

Which helper will remove duplicated code in your repo?

# 🎯 Interview Prep

“Explain and implement a constrained generic function.”
