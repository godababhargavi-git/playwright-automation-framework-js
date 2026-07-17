# Playwright Automation Framework (JavaScript)

A robust End-to-End UI Automation Framework built using **Playwright** and **JavaScript**, following the **Page Object Model (POM)** design pattern. This project automates real-world user workflows for a sample Learning Management application and demonstrates industry-standard automation testing practices.

---

## Project Overview

This framework automates critical user journeys such as:

- Smoke Testing
- Login & Logout
- User Registration
- Course Management
- Category Management

The framework is designed with reusability, maintainability, and scalability in mind.

---

## Tech Stack

- Playwright
- JavaScript
- Node.js
- Page Object Model (POM)
- Playwright Fixtures
- Git & GitHub

---

##  Project Structure

```
Playwright-Automation-Framework
│
├── tests/
├── pages/
├── fixtures/
├── test-data/
├── playwright-report/
├── screenshots/
├── package.json
├── playwright.config.js
└── readme.md
```

---

##  Automated Test Scenarios

### 1. Smoke Testing

- Verify application title
- Validate available course count
- Verify footer icons are displayed

---

### 2. Login & Logout

- Login with valid credentials
- Verify successful login
- Logout
- Verify Sign In button is displayed again

---

### 3. User Registration

- Register a new user
- Fill form fields
- Select hobbies from multi-select dropdown
- Submit registration
- Verify success message

---

### 4. Course Management

- Login to application
- Navigate to Add New Course
- Upload course image
- Handle calendar control
- Select dropdown values
- Validate alert for file larger than 1 MB
- Save new course
- Verify course is added to the table
- Delete course
- Verify course removal

---

### 5. Category Management

- Open Manage Category in new tab
- Switch browser tab
- Add new category
- Handle JavaScript alerts
- Update category
- Delete category
- Verify deletion

---

##  Framework Features

- Page Object Model (POM)
- Reusable Page Classes
- Custom Fixtures
- Built-in Playwright Auto Waiting
- Assertions for every test
- Cross-browser support
- Multi-tab handling
- Alert handling
- File upload automation
- Calendar automation
- Dropdown handling
- HTML Report generation

---


##  Execute Tests

Run all tests

```bash
npx playwright test
```

Run tests in Chromium

```bash
npx playwright test --project=chromium
```

Run a specific test

```bash
npx playwright test tests/login.spec.js
```

Run tests in headed mode

```bash
npx playwright test --headed
```

---

## View HTML Report

```bash
npx playwright show-report
```

---

##  Skills Demonstrated

- End-to-End Test Automation
- UI Testing
- Functional Testing
- Smoke Testing
- Page Object Model
- JavaScript
- Playwright
- GitHub
- Test Assertions
- Browser Context Handling
- File Upload Automation
- Calendar Control Automation
- Alert Handling
- Multi-tab Handling

---

## Sample Execution

(Add screenshots of) to be added


- HTML Report
- Test Execution
- Course Management
- Category Management

---

## 🔮 Future Enhancements

- Data-Driven Testing
- API Testing Integration
- Environment Configuration
- CI/CD using GitHub Actions
- Allure Reporting
- Parallel Execution
- Docker Support

---

## 👩‍💻 Author

**Bhargavi**

QA Automation Engineer | Playwright | JavaScript | Software Testing

GitHub: https://github.com/godababhargavi-git/playwright-automation-framework-js

LinkedIn: https://www.linkedin.com/in/
