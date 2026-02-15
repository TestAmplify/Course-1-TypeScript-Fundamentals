# ✅ Lesson 05 — Optional and Nested Properties

Module: 04 — Objects and Data Modeling

# 🎯 Lesson Objective

You will understand:

* How to make object properties optional
* How nested objects work
* How to model real-world structures
* Why flexibility is important in automation data

# 📝 Text Mode (Full Explanation)

Optional Properties

Use ? to make a property optional.

```
interface User {
  name: string;
  age?: number;
}
```

Now age is not required.

Nested Objects

Objects can exist inside other objects.

```
interface Address {
  city: string;
  country: string;
}

interface User {
  name: string;
  address: Address;
}
```

# 🧪 Mini Code Challenge

Create:

```
interface TestUser {
  username: string;
  role?: string;
}
```

# 📝 Assignment

Write:

“Why optional properties are useful in test data.”

# ❓ Quick Quiz

* What does ? mean in a property?
* What is a nested object?
* Why would some properties be optional?

# 🤖 AI Tutor Prompts

“Give real examples of nested objects.”

# 💡 Lightbulb Reflection

What test data might not always be required?

# 🎯 Interview Prep

“What are optional properties in TypeScript?”