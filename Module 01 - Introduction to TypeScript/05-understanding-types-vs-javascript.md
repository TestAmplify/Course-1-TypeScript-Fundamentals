# ✅ **Lesson 05 — Understanding Types vs JavaScript**

> Module: **01 — Introduction to TypeScript**

---

# 🎯 Lesson Objective

You will understand:

* What types are
* Why JavaScript is dynamically typed
* Why TypeScript adds type safety
* How types reduce bugs
* Why types matter in automation

---

# 📝 Text Mode (Full Explanation)

### **JavaScript Is Dynamically Typed**

Example:

```js
let value = 10;  
value = "text"; // allowed
```

This flexibility = more bugs.

---

### **TypeScript Adds Types**

```ts
let value: number = 10;
value = "text"; // ❌ error
```

TypeScript blocks incorrect assignments.

---

### **Why Types Matter in Automation**

Automation tests rely on:

* Correct data
* Correct return values
* Correct functions
* Correct parameters

Types help you:

✔ Avoid invalid locators
✔ Avoid wrong function parameters
✔ Avoid undefined values
✔ Avoid crashes inside tests

---

### **Common TypeScript Types**

```
string  
number  
boolean  
any  
void  
unknown  
object  
array  
```

---

# 🧪 Mini Code Challenge

Write the following:

```ts
let score: number = 50;
let username: string = "Tony";
let isLoggedIn: boolean = true;
```

Try breaking the types intentionally.

---

# 📝 Assignment

Write:

**“Why Static Typing Helps Automation Engineers”**

---

# ❓ Quick Quiz

1. What is the difference between dynamic and static typing?
2. Why does TypeScript prevent incorrect assignments?
3. How do types help automation testers?

---

# 🤖 AI Tutor Prompts

* “Explain TypeScript types to a beginner.”

---

# 💡 Lightbulb Reflection

**Which TypeScript type feels easiest to use?**

---

# 🎯 Interview Prep

**“Explain the difference between TypeScript and JavaScript types.”**

---