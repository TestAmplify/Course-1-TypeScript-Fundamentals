# ✅ Lesson 01 — What Is NPM and Why It Matters

Module: 08 — NPM, Scripts, and TSConfig
Track: Test Automation Engineer — Course 1 (TypeScript Fundamentals)

# 🎯 Lesson Objective

By the end of this lesson, you will understand:

- What npm is and how it works
- What `package.json` and `node_modules` do
- The role of `package-lock.json`
- Why npm matters for automation projects

# 📝 Text Mode (Full Explanation)

What Is npm?

npm is the Node.js package manager. It installs and manages reusable packages.

Core Files

- `package.json` — project metadata, dependencies, scripts
- `node_modules/` — installed packages
- `package-lock.json` — exact dependency versions for reproducible installs

Initialize a Project

```
npm init -y
```

Install a Package

```
npm install typescript
```

Install a Dev Dependency

```
npm install -D eslint
```

Run a Local Binary

```
npx tsc --version
```

Why npm Matters in Automation

✔ manages Playwright, ESLint, Prettier
✔ standardizes scripts for builds/tests
✔ locks versions to avoid flaky runs
✔ enables team-wide consistency

# 🧪 Mini Code Challenge

Initialize a new npm project and add `typescript` as a dependency and `eslint` as a dev dependency.

# 📝 Assignment

Write:

“How npm keeps my automation stack consistent across machines”

# ❓ Quick Quiz

- What does `package.json` store?
- Why is `package-lock.json` important?
- What’s the difference between `dependencies` and `devDependencies`?

# 🤖 AI Tutor Prompts

“Show me a minimal automation project’s `package.json` with scripts.”

# 💡 Lightbulb Reflection

Which npm concept was new to you today?

# 🎯 Interview Prep

“Explain npm’s role in TypeScript automation projects.”

# ▶️ How to Run the Example

- `cd examples/module-08`
- `npm install`
- `npm run build`
- `npm start`

Inspect `package.json` and `package-lock.json` in the example to connect concepts.
