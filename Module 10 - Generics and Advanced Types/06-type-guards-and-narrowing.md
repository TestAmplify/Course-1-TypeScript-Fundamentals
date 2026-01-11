# ✅ Lesson 06 — Type Guards and Narrowing

Module: 10 — Generics and Advanced Types

# 🎯 Lesson Objective

You will learn:

- How to safely use unions
- How to write custom type guard functions
- Built-in narrowing techniques: `typeof`, `instanceof`, `in`

# 📝 Text Mode (Full Explanation)

Custom Guard

```
type User = { kind: "user"; id: number };
type Guest = { kind: "guest"; note?: string };
type Person = User | Guest;

function isUser(x: Person): x is User {
  return x.kind === "user";
}

function greet(p: Person) {
  if (isUser(p)) {
    return `Hello user ${p.id}`;
  }
  return "Hello guest";
}
```

Built-in Narrowing

```
function log(x: unknown) {
  if (typeof x === "string") console.log(x.toUpperCase());
  else if (x instanceof Date) console.log(x.toISOString());
  else if (x && typeof x === "object" && "kind" in x) console.log("has kind");
}
```

# 🧪 Mini Code Challenge

Write a guard `isApiError(x): x is { code: number; message: string }` and use it to branch logic.

# 📝 Assignment

Write:

“Three guards I’ll implement to make unions safe”

# ❓ Quick Quiz

- What does `x is Type` mean in a guard?
- How does `in` differ from `typeof`?
- Why narrow before accessing properties?

# 🤖 AI Tutor Prompts

“Generate practice problems for narrowing mixed inputs.”

# 💡 Lightbulb Reflection

Which union in your code is most risky today?

# 🎯 Interview Prep

“Explain type guards and show a union narrowed safely.”
