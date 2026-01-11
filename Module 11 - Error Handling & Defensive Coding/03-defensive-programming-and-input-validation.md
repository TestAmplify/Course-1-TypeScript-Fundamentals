# ✅ Lesson 03 — Defensive Programming and Input Validation

Module: 11 — Error Handling & Defensive Coding

# 🎯 Lesson Objective

You will understand:

- What defensive programming means
- How to validate inputs and assumptions
- How guards reduce runtime failures

# 📝 Text Mode (Full Explanation)

Defensive Programming

- Assume inputs can be missing, malformed, or out-of-range
- Validate early and fail fast with helpful messages
- Prefer explicit checks over implicit assumptions

Validation Techniques

- Type-level: narrow unions, prefer strict types
- Runtime: check shapes, ranges, required fields
- Sanitize: trim, normalize, escape as needed

Guarding Assumptions

- Check page state before interacting
- Verify API response schema before usage
- Ensure config/env presence at startup

Automation Focus

✔ fewer flaky failures
✔ clearer failure reasons
✔ predictable recovery paths

# 🧪 Mini Code Challenge

Write validation rules for a simple config (baseUrl, retries, timeout). Describe failure messages for each invalid case.

# 📝 Assignment

Write:

“Three guards I’ll add to prevent common failures”

# ❓ Quick Quiz

- What does defensive programming aim to prevent?
- What’s the difference between type-level and runtime validation?
- Why normalize inputs before use?

# 🤖 AI Tutor Prompts

“Generate validation checks for a test config object.”

# 💡 Lightbulb Reflection

Which guard will deliver the biggest reliability boost?

# 🎯 Interview Prep

“Explain defensive programming in real-world automation scenarios.”
