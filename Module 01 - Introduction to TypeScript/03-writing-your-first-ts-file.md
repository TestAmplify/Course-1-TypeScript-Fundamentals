# ✅ **Lesson 03 — Writing Your First .ts File**

> Module: **01 — Introduction to TypeScript**

---

# 🎯 Lesson Objective

You will learn:

* How to write a TypeScript file
* How to declare typed variables
* How TypeScript catches errors before runtime
* How to organize .ts files inside a project

---

# 📝 Text Mode (Full Explanation)

### **Step 1 — Create a File**

Inside `src/` create:

```
hello.ts
```

---

### **Step 2 — Write Your First TS Code**

```ts
let message: string = "Hello TypeScript!";
console.log(message);
```

---

### **Step 3 — TypeScript Error Example**

Try:

```ts
message = 123;
```

You will see:

❌ Type 'number' is not assignable to type 'string'.

This is the power of TypeScript.

---

### **Why This Matters**

TypeScript prevents:

* Incorrect assignments
* Wrong function arguments
* Unexpected types
* Hidden bugs

It forces clarity and consistency.

---

# 🧪 Mini Code Challenge

Create a file:

```
practice.ts
```

Add:

* A string
* A number
* A boolean

Try assigning a different type — observe TypeScript warnings.

---

# 📝 Assignment

Write:

**“My First TypeScript File and What I Learned”**

---

# ❓ Quick Quiz

1. What file extension does TypeScript use?
2. What happens if you assign a different type?
3. Why is TypeScript great for catching errors early?

---

# 🤖 AI Tutor Prompts

* “Show me 5 examples of incorrect TypeScript assignments.”

---

# 💡 Lightbulb Reflection

**What was your reaction when TypeScript caught your first error?**

---

# 🎯 Interview Prep

**“How does TypeScript help prevent runtime errors?”**

---