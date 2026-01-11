# ✅ Lesson 05 — Utility Types: `Partial`, `Pick`, `Record`

Module: 10 — Generics and Advanced Types

# 🎯 Lesson Objective

You will understand:

- What common utility types do
- How they simplify transformations
- Practical examples in real projects

# 📝 Text Mode (Full Explanation)

`Partial<T>` — make all properties optional

```
type User = { id: number; name: string; email: string };
type UserDraft = Partial<User>; // { id?: number; name?: string; email?: string }
```

`Pick<T, K>` — select a subset of properties

```
type UserPreview = Pick<User, "id" | "name">; // { id: number; name: string }
```

`Record<K, V>` — map keys to values of a type

```
type Permissions = Record<string, boolean>;
const perms: Permissions = { admin: true, viewer: false };
```

Other Helpful Types

- `Required<T>` — all properties required
- `Readonly<T>` — prevent mutation
- `Omit<T, K>` — remove properties

# 🧪 Mini Code Challenge

Create a `Record<string, UserPreview>` for a small user directory. Add, read, and update entries.

# 📝 Assignment

Write:

“Which utility type simplified my transformation the most”

# ❓ Quick Quiz

- What does `Partial` do?
- How does `Pick` differ from `Omit`?
- When is `Record` useful?

# 🤖 AI Tutor Prompts

“Provide examples combining `Pick`, `Omit`, and `Partial` in one flow.”

# 💡 Lightbulb Reflection

Which utility will reduce boilerplate in your types?

# 🎯 Interview Prep

“Explain utility types and give real-world use cases.”
