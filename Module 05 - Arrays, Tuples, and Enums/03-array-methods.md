# ✅ Lesson 03 — Array Methods

Module: 05 — Arrays, Tuples, and Enums

# 🎯 Lesson Objective

You will understand:

- Common array methods
- How to transform, filter, and loop through arrays
- Why these methods matter in automation

# 📝 Text Mode (Full Explanation)

Common Array Methods

1. push() — Add an item

```
users.push("guest");
```

2. pop() — Remove last item

```
users.pop();
```

3. map() — Transform items

```
let lengths = users.map(u => u.length);
```

4. filter() — Keep selected items

```
let longNames = users.filter(u => u.length > 4);
```

5. forEach() — Loop through items

```
users.forEach(u => console.log(u));
```

Why Array Methods Matter in Automation

Used for:

✔ looping through test data
✔ filtering DOM elements
✔ parsing API responses
✔ building dynamic tests

# 🧪 Mini Code Challenge

Create an array of numbers. Use:

- map() to double each number
- filter() to keep numbers > 10

# 📝 Assignment

Write:

“Two Array Methods I Will Use Often in Automation and Why”

# ❓ Quick Quiz

- What does map() do?
- What does filter() return?
- How do you loop through an array?

# 🤖 AI Tutor Prompts

“Give me real Playwright examples using array methods.”

# 💡 Lightbulb Reflection

Which array method felt easiest to use?

# 🎯 Interview Prep

“Explain how map, filter, and forEach work.”
