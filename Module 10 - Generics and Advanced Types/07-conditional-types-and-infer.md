# ✅ Lesson 07 — Conditional Types and `infer`

Module: 10 — Generics and Advanced Types

# 🎯 Lesson Objective

You will understand:

- How conditional types pick results based on relationships
- How `infer` extracts types from structures
- Practical utilities built with these features

# 📝 Text Mode (Full Explanation)

Conditional Basics

```
type IsString<T> = T extends string ? true : false;
type A = IsString<string>; // true
type B = IsString<number>; // false
```

Extract Element Type with `infer`

```
type UnwrapArray<T> = T extends (infer U)[] ? U : T;
type U1 = UnwrapArray<string[]>; // string
type U2 = UnwrapArray<number>;   // number
```

Function Return Type

```
type ReturnTypeOf<F> = F extends (...args: any[]) => infer R ? R : never;
function make(): { id: number } { return { id: 1 }; }
type R = ReturnTypeOf<typeof make>; // { id: number }
```

# 🧪 Mini Code Challenge

Write `ParamTypes<F>` that extracts the parameter tuple from a function type. Test it on two functions.

# 📝 Assignment

Write:

“Where conditional types will help me express intent”

# ❓ Quick Quiz

- What does `infer` do?
- How do conditional types choose branches?
- When would you write your own utility types?

# 🤖 AI Tutor Prompts

“Create three utilities using `infer`: params, return type, and element type.”

# 💡 Lightbulb Reflection

Which conditional utility would simplify your code right now?

# 🎯 Interview Prep

“Explain `infer` with real examples and benefits.”
