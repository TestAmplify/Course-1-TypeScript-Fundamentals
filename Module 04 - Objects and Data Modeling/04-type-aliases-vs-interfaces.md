# ✅ Lesson 04 — Type Aliases vs Interfaces

Module: 04 — Objects and Data Modeling

# 🎯 Lesson Objective

You will understand:

* What a type alias is
* How it compares to interfaces
* When to use type vs interface
* How both help define structure

# 📝 Text Mode (Full Explanation)

What Is a Type Alias?

A type alias is another way to define structure.

Example:

```
type User = {
  name: string;
  age: number;
};
```

This works just like an interface.

Type vs Interface

Both can define object shapes.

Interface:

```
interface User {
  name: string;
}
```

Type:

```
type User = {
  name: string;
};
```

When to Use Which?

For this course:

* Use interface for objects
* Use type for flexible structures

# 🧪 Mini Code Challenge

Create:

```
type Config = {
  environment: string;
  retries: number;
};
```

# 📝 Assignment

Write:

“When would I use a type instead of an interface?”

# ❓ Quick Quiz

* What is a type alias?
* How is it different from an interface?
* Can both define object shapes?

# 🤖 AI Tutor Prompts

“Compare type and interface using simple examples.”

# 💡 Lightbulb Reflection

Which one feels easier to understand — type or interface?

# 🎯 Interview Prep

“What is the difference between type and interface?”