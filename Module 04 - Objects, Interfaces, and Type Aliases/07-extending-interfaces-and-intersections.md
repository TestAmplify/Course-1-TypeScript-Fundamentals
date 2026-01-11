# ✅ Lesson 07 — Extending Interfaces & Intersections

Module: 04 — Objects, Interfaces, and Type Aliases

# 🎯 Lesson Objective

You will learn:

- How to extend interfaces
- How multiple interfaces can combine
- How intersections merge types
- How these features support scalable application design

# 📝 Text Mode (Full Explanation)

Interface Extension

```
interface User {
  name: string;
}

interface Admin extends User {
  permissions: string[];
}
```

Intersection Types

```
type A = { a: number };
type B = { b: number };

type AB = A & B;
```

Real Automation Use Case

Role-based test data:

```
interface Tester {
  name: string;
  canRunTests: boolean;
}

interface LeadTester extends Tester {
  canApprove: boolean;
}
```

# 🧪 Mini Code Challenge

Create:

```
interface Person { name: string; }
interface Employee extends Person { id: number; }
```

Assign valid and invalid values.

# 📝 Assignment

Write:

“How Extended Interfaces Help Large Test Frameworks Stay Organized”

# ❓ Quick Quiz

- What does extends do?
- What is an intersection type?
- Why extend interfaces?

# 🤖 AI Tutor Prompts

“Give examples of extending interfaces for real-world apps.”

# 💡 Lightbulb Reflection

Which merging strategy feels more intuitive — extends or intersections?

# 🎯 Interview Prep

“Explain interface extension and intersection types.”
