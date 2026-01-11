# ✅ Lesson 02 — Installing and Managing Packages

Module: 08 — NPM, Scripts, and TSConfig

# 🎯 Lesson Objective

You will learn:

- How to install packages and dev dependencies
- How to update and uninstall packages
- How to use `npx` to run local tools

# 📝 Text Mode (Full Explanation)

Install Runtime Dependencies

```
npm install axios
```

Install Dev Dependencies

```
npm install -D typescript ts-node @types/node
```

Uninstall a Package

```
npm uninstall axios
```

Update Packages

```
npm update
```

Run Local Tools with `npx`

```
npx tsc --init
```

Lockfile Awareness

`package-lock.json` ensures identical dependency trees across environments.

Automation Tips

✔ pin critical versions to avoid breaking changes
✔ prefer dev dependencies for tooling
✔ use scripts to standardize commands

# 🧪 Mini Code Challenge

Install `typescript` and `@types/node` as dev dependencies. Then run `npx tsc --init`.

# 📝 Assignment

Write:

“My dependency strategy: what goes in dev vs runtime and why”

# ❓ Quick Quiz

- How do you install a dev dependency?
- What does `npx` do?
- Why care about lockfiles?

# 🤖 AI Tutor Prompts

“List commands to add, remove, and update an npm package.”

# 💡 Lightbulb Reflection

Which package management step do you use most often?

# 🎯 Interview Prep

“Explain devDependencies vs dependencies with examples.”

# ▶️ How to Run the Example

- `cd examples/module-08`
- `npm install`
- `npm run build`
- `npm start`

Add/remove packages in `examples/module-08/package.json` and observe changes in `node_modules` and the lockfile.
