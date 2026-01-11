# ✅ Lesson 04 — Optional and Default Parameters

Module: 03 — Functions and Parameters

# 🎯 Lesson Objective

You will understand:

- How to make parameters optional
- How to define default values
- Why real-world functions need flexibility
- Best practices for parameter design

# 📝 Text Mode (Full Explanation)

Optional Parameters

Use ? to mark optional parameters:

```
function greet(name?: string) {
  console.log("Hello " + (name ?? "Guest"));
}
```

Default Parameters

```
function welcome(user: string = "Guest") {
  console.log("Welcome, " + user);
}
```

Real Automation Use Case

Optional parameters for:

- Test modes
- Optional navigation steps
- Optional login flags
- Optional retry settings

# 🧪 Mini Code Challenge

Create:

```
function sendMessage(message: string, sender: string = "System")
```

Call it with:

- One argument
- Two arguments

# 📝 Assignment

Write:

“Where Optional Parameters Help in Automation Scripts”

# ❓ Quick Quiz

- How do you mark an optional parameter?
- What is a default parameter?
- Why use default values?

# 🤖 AI Tutor Prompts

“Give me examples of optional parameters in real-world apps.”

# 💡 Lightbulb Reflection

Which feature feels more powerful: optional or default parameters?

# 🎯 Interview Prep

“Explain optional and default parameters in TypeScript.”
