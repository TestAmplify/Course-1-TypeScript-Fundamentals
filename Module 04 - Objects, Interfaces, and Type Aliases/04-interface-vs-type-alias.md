# ✅ Lesson 04 — Interface vs Type Alias

Module: 04 — Objects, Interfaces, and Type Aliases

# 🎯 Lesson Objective

You will learn:

- The difference between interface and type
- When to use each
- How both help define object shapes
- Which one automation teams prefer

# 📝 Text Mode (Full Explanation)

Type Alias Example

```
type User = {
  name: string;
  age: number;
};
```

Interface Example

```
interface User {
  name: string;
  age: number;
}
```

Key Differences

| Feature      | Interface | Type Alias |
|--------------|-----------|------------|
| Extending    | ✔ Easy    | ✔ Possible, different syntax |
| Objects      | ✔ Excellent | ✔ Excellent |
| Unions       | ❌ No     | ✔ Yes |
| Primitives   | ❌ No     | ✔ Yes |
| Functions    | ✔ Yes    | ✔ Yes |

Rule of Thumb

- Use interface for object structures
- Use type for unions, primitives, flexible shapes

# 🧪 Mini Code Challenge

Write the same object using both:

```
interface Car {}
type CarType = {}
```

# 📝 Assignment

Write:

“When I Should Use Type vs Interface — In My Words”

# ❓ Quick Quiz

- What does a type alias do?
- What does an interface do?
- Which one supports unions?

# 🤖 AI Tutor Prompts

“Give examples where type is better than interface.”

# 💡 Lightbulb Reflection

Do you prefer interfaces or type aliases? Why?

# 🎯 Interview Prep

Explain interface vs type alias in TS
