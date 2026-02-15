# ✅ Lesson 03 — Understanding package.json and Scripts

Module: 06 — Project Structure and Imports

# 🎯 Lesson Objective

You will understand:

* What package.json is
* Why projects use it
* What scripts are
* How scripts run commands

# 📝 Text Mode (Full Explanation)

What Is package.json?

It is the central file for a Node/TypeScript project.

It stores:

✔ Project name
✔ Dependencies
✔ Scripts

Example:

```
{
  "name": "ts-project",
  "scripts": {
    "start": "ts-node index.ts"
  }
}
```

Running Scripts

```
npm run start
```

Why This Matters

In automation projects:

* Tests are run using scripts
* Tools are installed using dependencies

# 🧪 Mini Code Challenge

Add a script:

```
"hello": "echo Hello World"
```

Run:

```
npm run hello
```

# 📝 Assignment

Write:

“What is the role of package.json in a project?”

# ❓ Quick Quiz

* What is package.json?
* What are scripts?
* How do you run a script?

# 🤖 AI Tutor Prompts

“Explain package.json like I'm new to Node.js.”

# 💡 Lightbulb Reflection

How would scripts help automate tasks?

# 🎯 Interview Prep

“What is package.json and why is it important?”