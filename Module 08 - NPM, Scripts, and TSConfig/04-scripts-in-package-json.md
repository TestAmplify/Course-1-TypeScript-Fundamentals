# ✅ Lesson 04 — Scripts in package.json

Module: 08 — NPM, Scripts, and TSConfig

# 🎯 Lesson Objective

You will learn:

- How to define reusable scripts
- How to run tasks consistently
- How pre/post hooks work

# 📝 Text Mode (Full Explanation)

Scripts Basics

`package.json` `scripts` let you define command shortcuts.

Example:

```
{
  "scripts": {
    "build": "tsc",
    "start": "node dist/index.js",
    "lint": "eslint .",
    "test": "node ./tests/run.js"
  }
}
```

Run Scripts

```
npm run build
npm run lint
```

Pre/Post Hooks

```
{
  "scripts": {
    "prebuild": "rimraf dist",
    "build": "tsc",
    "postbuild": "node dist/index.js"
  }
}
```

Automation Use Cases

✔ standardize test runners
✔ one-click builds
✔ consistent lint/format

# 🧪 Mini Code Challenge

Add `build`, `dev`, and `lint` scripts to a `package.json`. Run each.

# 📝 Assignment

Write:

“Scripts I will add to keep my automation tasks consistent”

# ❓ Quick Quiz

- How do you run a script?
- What are pre/post hooks?
- Why use scripts instead of raw commands?

# 🤖 AI Tutor Prompts

“Suggest a script set for a TypeScript + Playwright project.”

# 💡 Lightbulb Reflection

Which script do you wish existed in your current repo?

# 🎯 Interview Prep

“Explain how `package.json` scripts improve team workflows.”

# ▶️ How to Run the Example

- `cd examples/module-08`
- `npm install`
- `npm run build`
- `npm start`

Open `examples/module-08/package.json` and add scripts, then run them.
