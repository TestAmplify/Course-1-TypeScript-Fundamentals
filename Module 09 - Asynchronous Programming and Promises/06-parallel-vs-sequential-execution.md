# ✅ Lesson 06 — Parallel vs Sequential Execution

Module: 09 — Asynchronous Programming and Promises

# 🎯 Lesson Objective

You will understand:

- When to run tasks in sequence vs parallel
- How `Promise.all` and `allSettled` differ
- How to measure execution time

# 📝 Text Mode (Full Explanation)

Sequential

Depend on previous results or shared resources.

Parallel

Independent tasks that can execute concurrently.

Combinators

- `Promise.all`: fails fast on first rejection, returns all results
- `Promise.allSettled`: waits for all, reports status of each
- `Promise.race`: returns first settled result

# 🧪 Mini Code Challenge

Run three tasks sequentially, then with `Promise.all` and `Promise.allSettled`. Measure timings.

# ▶️ How to Run the Example

- Open `Module 09 - Asynchronous Programming and Promises/06-parallel-vs-sequential-execution.ts`
- Run with `npx ts-node 06-parallel-vs-sequential-execution.ts`

# 📝 Assignment

Write:

“Where parallel execution speeds up my test suite”

# ❓ Quick Quiz

- When is sequential required?
- What happens when one promise in `all` rejects?
- When would `allSettled` be better?

# 🤖 AI Tutor Prompts

“Give examples comparing `all`, `allSettled`, and `race` in practice.”

# 💡 Lightbulb Reflection

Which combinator felt most useful for your work?

# 🎯 Interview Prep

“Explain parallel vs sequential execution with examples and tradeoffs.”
