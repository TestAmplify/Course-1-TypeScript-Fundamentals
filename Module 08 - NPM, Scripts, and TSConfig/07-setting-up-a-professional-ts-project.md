# ✅ Lesson 07 — Setting Up a Professional TS Project

Module: 08 — NPM, Scripts, and TSConfig

# 🎯 Lesson Objective

You will understand:

- How to scaffold a maintainable TS project
- How to configure scripts and TypeScript
- How to organize folders for automation

# 📝 Text Mode (Full Explanation)

Project Structure

```
project/
  src/
    index.ts
    pages/
    utils/
  tests/
  dist/
  package.json
  tsconfig.json
```

Minimal `package.json` Scripts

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

Starter `tsconfig.json`

```
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "CommonJS",
    "rootDir": "src",
    "outDir": "dist",
    "strict": true,
    "esModuleInterop": true,
    "baseUrl": "./src",
    "paths": { "@/*": ["*"] }
  },
  "include": ["src"],
  "exclude": ["node_modules", "dist"]
}
```

Folder Guidelines

✔ `src/pages` for POMs
✔ `src/utils` for helpers
✔ `tests` for suites/specs

Quality Add-ons

✔ ESLint + Prettier
✔ pre-commit hooks (format/lint)
✔ environment configs and constants

# 🧪 Mini Code Challenge

Create `src/index.ts`, add a build script, and compile to `dist`. Run the built file.

# 📝 Assignment

Write:

“My professional TS project checklist for new repos”

# ❓ Quick Quiz

- Which folders are essential?
- Which scripts would you add first?
- Why use `strict` in new projects?

# 🤖 AI Tutor Prompts

“Generate a boilerplate repo plan for TypeScript + Playwright.”

# 💡 Lightbulb Reflection

Which setup step will save your team the most time?

# 🎯 Interview Prep

“Explain how to bootstrap a professional TypeScript project.”

# ▶️ How to Run the Example

- `cd examples/module-08`
- `npm install`
- `npm run build`
- `npm start`

Use the example’s structure as a baseline and customize `src/` and configs.
