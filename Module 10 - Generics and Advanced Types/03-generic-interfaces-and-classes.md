# ✅ Lesson 03 — Generic Interfaces and Classes

Module: 10 — Generics and Advanced Types

# 🎯 Lesson Objective

You will understand:

- How to design reusable interfaces with type parameters
- How to build generic classes with typed state
- How generics apply to APIs and containers

# 📝 Text Mode (Full Explanation)

Generic Interface

```
interface ApiResponse<T> {
  ok: boolean;
  data?: T;
  error?: string;
}

const userResponse: ApiResponse<{ id: number; name: string }> = {
  ok: true,
  data: { id: 1, name: "Ada" }
};
```

Generic Class

```
class Box<T> {
  constructor(public value: T) {}
  get(): T { return this.value; }
}

const nBox = new Box<number>(123);
const sBox = new Box("hi");
```

Factory Patterns

```
function createResponse<T>(payload: T): ApiResponse<T> {
  return { ok: true, data: payload };
}
```

# 🧪 Mini Code Challenge

Create `Cache<T>` with `set(key: string, value: T)` and `get(key: string): T | undefined`.

# 📝 Assignment

Write:

“Where a generic interface/class will simplify my codebase”

# ❓ Quick Quiz

- Why use generics in interfaces?
- How do classes store generic state?
- How do factory functions preserve types?

# 🤖 AI Tutor Prompts

“Design a generic `Repository<T>` interface with common CRUD methods.”

# 💡 Lightbulb Reflection

Which generic class would reduce boilerplate the most?

# 🎯 Interview Prep

“Explain a generic interface you implemented and its impact.”
