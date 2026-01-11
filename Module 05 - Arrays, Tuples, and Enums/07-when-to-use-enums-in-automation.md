# ✅ Lesson 07 — When to Use Enums in Automation

Module: 05 — Arrays, Tuples, and Enums

# 🎯 Lesson Objective

You will understand:

- When enums are appropriate
- How enums simplify automation configuration
- How enums improve maintainability

# 📝 Text Mode (Full Explanation)

Where Enums Shine in Automation

✔ Test modes
✔ Run environments
✔ User roles
✔ Status codes
✔ Browser types
✔ API states
✔ Config values

Examples

```
enum Browser {
  Chrome = "chromium",
  Firefox = "firefox",
  Safari = "webkit"
}

enum TestType {
  Smoke,
  Regression,
  Full
}
```

Why Enums Beat Magic Strings

Instead of:

```
runTest("smoke");
```

Use:

```
runTest(TestType.Smoke);
```

It enforces correctness.

# 🧪 Mini Code Challenge

Create an enum of 4 API error codes.

# 📝 Assignment

Write:

“How Enums Could Clean Up My Playwright Test Configuration”

# ❓ Quick Quiz

- Why use enums in automation?
- What problem do enums solve?
- Give an example of an automation-related enum.

# 🤖 AI Tutor Prompts

“Show examples of enums inside Playwright frameworks.”

# 💡 Lightbulb Reflection

Which enum idea will you add to your future projects?

# 🎯 Interview Prep

“Explain where enums improve automation code quality.”
