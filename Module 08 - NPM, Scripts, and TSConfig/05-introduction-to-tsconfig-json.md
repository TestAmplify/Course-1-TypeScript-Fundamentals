# ✅ Lesson 05 — Introduction to tsconfig.json

Module: 08 — NPM, Scripts, and TSConfig

# 🎯 Lesson Objective

You will understand:

- What `tsconfig.json` does
- How to configure the TypeScript compiler
- How to include/exclude files

# 📝 Text Mode (Full Explanation)

What Is `tsconfig.json`?

Configuration file for the TypeScript compiler.

Minimal Example

```
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "CommonJS",
    "rootDir": "src",
    "outDir": "dist",
    "strict": true
  },
  "include": ["src"],
  "exclude": ["node_modules", "dist"]
}
```

Extending Configs

```
{
  "extends": "./tsconfig.base.json",
  "compilerOptions": {
    "outDir": "dist"
  }
}
```

Automation Impact

✔ controls code output
✔ enforces strict typing
✔ standardizes project layout

# 🧪 Mini Code Challenge

Create a `tsconfig.json` with `rootDir: "src"` and `outDir: "dist"`. Add `strict: true`.

# 📝 Assignment

Write:

“Why `strict` mode helps me catch bugs early”

# ❓ Quick Quiz

- What does `tsconfig.json` control?
- What do `include` and `exclude` do?
- Why extend a base config?

# 🤖 AI Tutor Prompts

“Generate a starter `tsconfig.json` for a Node + TS app.”

# 💡 Lightbulb Reflection

Which compiler option would you turn on first?

# 🎯 Interview Prep

“Explain `tsconfig.json` and common options you use.”

# ▶️ How to Run the Example

- `cd examples/module-08`
- `npm install`
- `npm run build`
- Inspect `examples/module-08/tsconfig.json` and tweak `compilerOptions`, then rebuild to see effects.
