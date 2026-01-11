# ✅ Lesson 03 — Understanding Semantic Versioning

Module: 08 — NPM, Scripts, and TSConfig

# 🎯 Lesson Objective

You will understand:

- The `MAJOR.MINOR.PATCH` versioning scheme
- Caret `^` vs tilde `~` ranges
- Pre-release tags and pinning strategies

# 📝 Text Mode (Full Explanation)

SemVer Basics

`MAJOR.MINOR.PATCH`

- MAJOR: breaking changes
- MINOR: new features, backward compatible
- PATCH: bug fixes

Range Operators

```
"typescript": "^5.6.0"  // allows 5.x updates excluding 6.0.0
"typescript": "~5.6.2"  // allows patch updates: 5.6.x
"typescript": "5.6.2"   // pinned exact version
```

Pre-release Tags

```
"library": "1.0.0-beta.1"
```

Lockfiles and Reproducibility

Even with ranges, `package-lock.json` records exact versions installed.

Automation Guidance

✔ pin mission-critical tooling
✔ use `^` for safe libraries you trust
✔ review change logs before updates

# 🧪 Mini Code Challenge

Decide which operator you’d use for `typescript`, `eslint`, and a small utility. Explain your choices.

# 📝 Assignment

Write:

“How SemVer helps me balance stability and upgrades”

# ❓ Quick Quiz

- What does each SemVer part mean?
- Difference between `^` and `~`?
- How do lockfiles affect version ranges?

# 🤖 AI Tutor Prompts

“Give examples of safe vs risky version ranges for automation tooling.”

# 💡 Lightbulb Reflection

Which packages would you pin exactly right now?

# 🎯 Interview Prep

“Explain SemVer and npm ranges with examples.”

# ▶️ How to Run the Example

- `cd examples/module-08`
- `npm install`
- Modify version ranges in `examples/module-08/package.json`, then run `npm install` and review `package-lock.json`.
