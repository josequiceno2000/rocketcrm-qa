# RocketCRM – QA Automation & Reliability Suite

[![RocketCRM Quality Gate](https://github.com/josequiceno2000/rocketcrm-qa/actions/workflows/ci.yml/badge.svg)](https://github.com/josequiceno2000/rocketcrm-qa/actions)

> "I built and owned an end-to-end QA automation and reliability suite for a SaaS CRM-style web application, covering UI, API, frontend, and CI quality gates using Playwright and TypeScript."

## 🎯 Project Overview
This project simulates a professional QA engineering workflow for a SaaS CRM application. It is designed to ensure the reliability of business-critical paths like contact management, lead tracking, and API data integrity.

## 🛠 Tech Stack
- **Frontend:** React + TypeScript (Vite)
- **E2E/UI Testing:** Playwright
- **API Testing:** Playwright Request API
- **Unit/Component Testing:** Jest + React Testing Library
- **CI/CD:** GitHub Actions
- **Reporting:** Playwright HTML Reports

## 🏗 Repository Structure
- `/app`: The React-based CRM application under test.
- `/tests/e2e`: High-value user journeys (Happy Path & Negative tests).
- `/tests/api`: Backend contract and status code validation.
- `/.github/workflows`: The automated CI/CD "Quality Gate."

## 🧠 Quality Strategy (The "Why")

### 1. The Testing Pyramid
I implemented a layered testing approach to optimize for speed and confidence:
- **Unit Tests:** Validate logic in isolation (e.g., email validation).
- **API Tests:** Ensure the data layer is stable without the overhead of a browser.
- **E2E Tests:** Validate the "Critical Path" (Login -> Add Contact -> Verification).

### 2. Flaky Test Mitigation
To ensure a reliable CI pipeline, I used:
- **Test Isolation:** Every test runs in its own context.
- **Stable Locators:** Prioritizing `data-testid` over fragile CSS selectors or XPaths.
- **Auto-waiting:** Utilizing Playwright's built-in waiting to handle dynamic UI updates.

### 3. CI Quality Gate
The GitHub Action is configured to block merges if tests fail, ensuring that "broken" code never reaches the main branch.

---

## ⚡ How to Run
1. **Clone & Install:** `npm install && cd app && npm install`
2. **Run Tests:** `npx playwright test`
3. **View Report:** `npx playwright show-report`