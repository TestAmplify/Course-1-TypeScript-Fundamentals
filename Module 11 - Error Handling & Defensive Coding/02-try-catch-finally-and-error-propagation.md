# ✅ Lesson 02 — Try/Catch/Finally and Error Propagation

Module: 11 — Error Handling & Defensive Coding

# 🎯 Lesson Objective

You will learn:

- Where to place `try/catch` and why scope matters
- How to propagate errors with context
- How `finally` ensures cleanup

# 📝 Text Mode (Full Explanation)

Placement

- Wrap the smallest block that can fail and be recovered
- Keep catch blocks specific and contextual
- Don’t hide failures; re-throw with context when appropriate

Propagation Patterns

- Re-throw original error with added metadata
- Convert errors to a uniform shape for reporting
- Use a `Result` pattern for predictable flows

Finally

- Release resources (files, connections)
- Reset shared state for next test
- Always runs (success or failure)

Automation Focus

✔ surround awaited steps in critical flows
✔ attach page/test identifiers to errors
✔ ensure cleanup to avoid test pollution

# 🧪 Mini Code Challenge

Sketch a small flow with three awaits and show where you’d place try/catch and finally. Explain your choices.

# 📝 Assignment

Write:

“Where I add context when re-throwing errors (examples)”

# ❓ Quick Quiz

- Why not catch everything at the top level?
- What does `finally` guarantee?
- When should you re-throw vs handle?

# 🤖 AI Tutor Prompts

“Suggest patterns to propagate errors with useful context.”

# 💡 Lightbulb Reflection

Which cleanup step has saved you from flaky tests?

# 🎯 Interview Prep

“Explain your strategy for placing try/catch in async flows.”
