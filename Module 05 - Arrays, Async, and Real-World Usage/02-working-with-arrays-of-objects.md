# ✅ Lesson 02 — Working With Arrays of Objects

Module: 05 — Arrays, Async, and Real-World Usage

# 🎯 Lesson Objective

You will understand:

* How to store objects inside arrays
* Why arrays of objects are powerful
* How to loop through structured data
* How this supports data-driven testing

# 📝 Text Mode (Full Explanation)

Arrays of Objects

You can store multiple structured items inside an array.

Example:

```
let users = [
  { username: "user1", role: "admin" },
  { username: "user2", role: "tester" }
];
```

Typing an Array of Objects

```
interface User {
  username: string;
  role: string;
}

let users: User[] = [
  { username: "user1", role: "admin" },
  { username: "user2", role: "tester" }
];
```

Looping Through the Array

```
users.forEach(user => {
  console.log(user.username);
});
```

Why This Matters in Automation

Used for:

✔ Multiple login users
✔ Different test scenarios
✔ Data-driven execution

# 🧪 Mini Code Challenge

Create an array of products:

```
interface Product {
  name: string;
  price: number;
}
```

Add 3 products and print their names.

# 📝 Assignment

Write:

“How arrays of objects help in testing multiple scenarios.”

# ❓ Quick Quiz

* What is an array of objects?
* Why use interfaces here?
* How do you loop through the array?

# 🤖 AI Tutor Prompts

“Show examples of arrays of objects used in real applications.”

# 💡 Lightbulb Reflection

What test scenarios would need multiple data entries?

# 🎯 Interview Prep

“What is an array of objects and why is it useful?”