# ✅ **Lesson 04 — Compiling TypeScript to JavaScript**

> Module: **01 — Introduction to TypeScript**

---

# 🎯 Lesson Objective

You will understand:

* What compilation is
* How to compile TS → JS
* How to configure output folders
* Why compilation is required

---

# 📝 Text Mode (Full Explanation)

### **Step 1 — Compile a Single File**

```
tsc hello.ts
```

This generates:

```
hello.js
```

---

### **Compile Entire Project**

```
tsc
```

Based on `tsconfig.json`, TypeScript outputs JavaScript into:

```
dist/
  hello.js
```

---

### **Why Compilation Is Required**

Browsers and Node.js **do not understand TypeScript**.

They understand JavaScript.

TypeScript adds types → compiler removes types → final JS is clean.

---

### **Example TS → JS Transformation**

TS:

```ts
let age: number = 20;
```

JS:

```js
let age = 20;
```

Types disappear — they are only for safety.

---

# 🧪 Mini Code Challenge

Create:

```
example.ts
```

Add 2 typed variables.
Run:

```
tsc
```

Then open `dist/example.js`.

---

# 📝 Assignment

Write:

**“Why TypeScript Must Compile Before Running”**

---

# ❓ Quick Quiz

1. What command compiles all TypeScript files?
2. Why must TypeScript be compiled?
3. What directory stores compiled JS?

---

# 🤖 AI Tutor Prompts

* “Explain TypeScript compilation like I’m a beginner.”

---

# 💡 Lightbulb Reflection

**What was interesting about seeing the JS output?**

---

# 🎯 Interview Prep

**“Explain how TypeScript becomes JavaScript.”**

---