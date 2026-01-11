# ✅ Lesson 06 — Important tsconfig Options

Module: 08 — NPM, Scripts, and TSConfig

# 🎯 Lesson Objective

You will learn:

- Key compiler options and their effects
- How to choose options for automation projects
- Practical examples of common settings

# 📝 Text Mode (Full Explanation)

Core Options

- `target`: output JS version (`ES2019`, `ES2020`)
- `module`: module system (`CommonJS`, `ESNext`)
- `outDir` / `rootDir`: build output and source root
- `strict`: enable all strict type checks
- `esModuleInterop`: default import compatibility
- `moduleResolution`: how modules are resolved (`node`, `bundler`)
- `sourceMap`: generate `.map` files for debugging
- `skipLibCheck`: speed up builds by skipping type checks in libs
- `resolveJsonModule`: import JSON files as modules
- `baseUrl` / `paths`: configure import aliases

Example Configuration

```
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "CommonJS",
    "rootDir": "src",
    "outDir": "dist",
    "strict": true,
    "esModuleInterop": true,
    "sourceMap": true,
    "skipLibCheck": true,
    "moduleResolution": "node",
    "baseUrl": "./src",
    "paths": {
      "@/*": ["*"]
    }
  }
}
```

Automation Considerations

✔ `strict` for early error detection
✔ `esModuleInterop` for smoother imports
✔ `paths` for clean project-wide imports

# 🧪 Mini Code Challenge

Enable `sourceMap` and explain how it helps debugging compiled code.

# 📝 Assignment

Write:

“Three tsconfig options I’ll enable and why”

# ❓ Quick Quiz

- What does `strict` do?
- Why use `esModuleInterop`?
- How do `baseUrl` and `paths` help?

# 🤖 AI Tutor Prompts

“Recommend tsconfig settings for a Playwright + Node project.”

# 💡 Lightbulb Reflection

Which option surprised you in usefulness?

# 🎯 Interview Prep

“Explain the impact of key tsconfig options you’ve used.”

# ▶️ How to Run the Example

- `cd examples/module-08`
- `npm install`
- `npm run build`
- Try enabling/disabling options in `examples/module-08/tsconfig.json` and observe build behavior.
