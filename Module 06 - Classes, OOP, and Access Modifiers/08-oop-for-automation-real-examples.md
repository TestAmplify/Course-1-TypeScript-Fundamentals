# ✅ Lesson 08 — OOP for Automation (Real Examples)

Module: 06 — Classes, OOP, and Access Modifiers

# 🎯 Lesson Objective

You will understand:

- How OOP is used in automation testing
- How Playwright Page Objects rely on classes
- How OOP reduces duplication and improves readability

# 📝 Text Mode (Full Explanation)

Page Object Example

```
class LoginPage {
  constructor(public page: any) {}

  username = "#username";
  password = "#password";
  loginBtn = "#login";

  async login(user: string, pass: string) {
    await this.page.fill(this.username, user);
    await this.page.fill(this.password, pass);
    await this.page.click(this.loginBtn);
  }
}
```

Benefits of OOP in Automation

✔ reusable methods
✔ cleaner code
✔ separation of concerns
✔ shared base classes
✔ maintainable structure

API Automation Example

```
class ApiClient {
  constructor(private baseUrl: string) {}

  async get(endpoint: string) {
    return fetch(this.baseUrl + endpoint);
  }
}
```

Test Utilities Example

```
class RandomGenerator {
  static id() {
    return Math.floor(Math.random() * 10000);
  }
}
```

# 🧪 Mini Code Challenge

Create a simple Page Object class for:

```
SearchPage
  searchBox
  searchButton
  search()
```

# 📝 Assignment

Write:

“How OOP Will Improve My Playwright Automation Style”

# ❓ Quick Quiz

- Why does Playwright recommend Page Object patterns?
- What OOP feature helps avoid duplication?
- Why are classes perfect for modeling UI pages?

# 🤖 AI Tutor Prompts

“Give me 5 OOP design patterns used in automation frameworks.”

# 💡 Lightbulb Reflection

What OOP concept made the most sense today?

# 🎯 Interview Prep

“Explain how OOP is used in automation frameworks.”
