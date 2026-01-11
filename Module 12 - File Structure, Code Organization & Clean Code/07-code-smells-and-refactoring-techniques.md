# ✅ Lesson 07 — Code Smells and Refactoring Techniques

Module: 12 — File Structure, Code Organization & Clean Code

# 🎯 Lesson Objective

You will understand:

- Common code smells in TypeScript projects
- Refactoring strategies to address them
- How to keep changes safe and incremental

# 📝 Text Mode (Full Explanation)

Common Smells

- God classes/modules
- Long functions and parameter lists
- Boolean flag parameters
- Duplicated code and magic values
- Data clumps (groups of params always together)

Refactoring Techniques

- Extract function/class/module
- Introduce parameter object
- Replace conditionals with polymorphism
- Consolidate duplicates into shared helpers
- Encapsulate often-used logic behind an interface

Keeping It Safe

- Add tests around behavior before refactor
- Make small, atomic changes with clear names
- Run lint and type checks frequently

# 🧪 Mini Code Challenge

Identify two smells in your repo and propose refactors. For each, list the smallest safe steps to implement.

# 📝 Assignment

Write:

“My refactor plan for one problem area: steps and guardrails”

# ❓ Quick Quiz

- Why are flag parameters a smell?
- When do you prefer polymorphism over conditionals?
- How do you keep refactors safe?

# 🤖 AI Tutor Prompts

“Find smells in this snippet and propose step-by-step refactors.”

# 💡 Lightbulb Reflection

Which refactor will most improve maintainability this sprint?

# 🎯 Interview Prep

“Describe a refactor that removed a smell and improved the codebase.”
