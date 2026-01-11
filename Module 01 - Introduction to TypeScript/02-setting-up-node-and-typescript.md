# ✅ **Lesson 02 — Setting Up Node and TypeScript**

> Module: **01 — Introduction to TypeScript**

---

# 🎯 Lesson Objective

You will learn:

* How to create a TypeScript project
* How to install TypeScript globally
* How to initialize a TypeScript environment
* What the `tsconfig.json` file does

---

# 📝 Text Mode (Full Explanation)

### **Step 1 — Install TypeScript Globally**

Run:

```
npm install -g typescript
```

Confirm installation:

```
tsc -v
```

---

### **Step 2 — Create a Project Folder**

```
typescript-basics/
```

Open in VS Code.

---

### **Step 3 — Initialize TypeScript**

In your project folder:

```
tsc --init
```

This creates:

```
tsconfig.json
```

This file controls:

* Targeted JavaScript version
* Strict mode
* Output settings
* Compiler behavior

---

### **Step 4 — Project Structure After Initialization**

```
typescript-basics/
  tsconfig.json
  src/
    (your .ts files)
```

---

### **Why tsconfig.json Matters**

It lets you define:

✔ Strict type checking
✔ Where compiled JS files go
✔ What features are allowed
✔ How TypeScript compiles code

It is the “brain” of your TypeScript setup.

---

# 🧪 Mini Code Challenge

Run:

```
tsc --init
```

Open `tsconfig.json`.

Identify:

* `target`
* `rootDir`
* `outDir`

---

# 📝 Assignment

Write:

**“What I Learned About tsconfig.json”**

---

# ❓ Quick Quiz

1. What command installs TypeScript globally?
2. What file does `tsc --init` create?
3. What does `tsconfig.json` control?

---

# 🤖 AI Tutor Prompts

* “Explain tsconfig.json in simple terms.”

---

# 💡 Lightbulb Reflection

**Which tsconfig setting do you want to understand better?**

---

# 🎯 Interview Prep

**“How do you initialize a TypeScript project?”**

---