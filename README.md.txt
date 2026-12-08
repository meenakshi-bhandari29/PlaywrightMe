# Playwright TypeScript Automation Framework

## Project Overview
This project is a UI automation testing framework built using **Playwright with TypeScript**. It demonstrates automation framework design, reusable components, data-driven testing, and test reporting.

## Tech Stack
- Playwright
- TypeScript
- Node.js
- Visual Studio Code
- Git and GitHub

## Framework Features
- Page Object Model (POM)
- Custom Playwright Fixtures
- Data-Driven Testing
- Reusable Utility Methods
- Cross-Browser Testing (Chromium, Firefox, WebKit)
- Automated Screenshots on Test Failure
- Playwright Trace Viewer
- HTML Test Reports
- GitHub Actions workflow configuration

## Project Structure

```text
Playwright-TypeScript-Framework/
│
├── .github/
├── fixtures/
│   └── test-fixtures.ts
├── pages/
│   └── LoginPage.ts
├── tests/
│   └── login.spec.ts
├── test-data/
│   └── loginData.ts
├── utils/
│   └── commonUtils.ts
├── playwright.config.ts
├── package.json
├── tsconfig.json
├── .gitignore
└── README.md
```

## Application Under Test
Demo application: https://the-internet.herokuapp.com/login

Test credentials:
- Username: tomsmith
- Password: SuperSecretPassword!

## Test Scenarios
1. Verify successful login.
2. Verify login with an invalid username.
3. Verify login with an invalid password.

## Installation

Clone the repository:

```bash
git clone <your-github-repository-url>
```

Navigate to the project:

```bash
cd Playwright-TypeScript-Framework
```

Install dependencies:

```bash
npm install
```

Install Playwright browsers:

```bash
npx playwright install
```

## Execute Tests

Run all tests:

```bash
npx playwright test
```

Run tests in Chromium:

```bash
npx playwright test --project=chromium
```

Run tests with a single worker:

```bash
npx playwright test --workers=1
```

## Test Reports

Generate and open the HTML report:

```bash
npx playwright show-report
```

## Screenshots and Trace Viewer

- Screenshots are captured automatically when tests fail.
- Execution traces are retained for failed tests.
- Use Trace Viewer to inspect test execution, actions, and failures.

Open a trace:

```bash
npx playwright show-trace <path-to-trace.zip>
```

## Author
QA Automation Engineer | Selenium Java | Playwright TypeScript | API Testing