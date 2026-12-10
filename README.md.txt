# Playwright TypeScript Automation Framework

## Project Overview

This repository contains a UI and API automation testing framework built using **Playwright with TypeScript**.

The project demonstrates practical automation framework design, reusable components, data-driven testing, API testing, environment configuration, and test reporting.

## Tech Stack

- Playwright
- TypeScript
- Node.js
- Visual Studio Code
- AJV (JSON Schema Validation)
- Git and GitHub

## Framework Features

### UI Automation
- Page Object Model (POM)
- Custom Playwright Fixtures
- Data-Driven Testing
- Reusable Utility Methods
- Cross-Browser Testing (Chromium, Firefox, WebKit)
- Automated Screenshots on Test Failure
- Playwright Trace Viewer
- HTML Test Reports

### API Automation
- GET, POST, PUT, PATCH and DELETE requests
- API response status validation
- Response headers and body validation
- JSON Schema validation using AJV
- API chaining
- Positive and negative API testing
- Bearer Token authentication testing
- Reusable API utility methods
- Environment-based API configuration (QA/UAT)

### CI/CD
- GitHub Actions workflow configuration

## Project Structure

```text
Playwright-TypeScript-Framework/
│
├── .github/
│   └── workflows/
│       └── playwright.yml
├── api-tests/
│   └── api.spec.ts
├── api-test-data/
│   └── UserData.ts
├── config/
│   └── environment.ts
├── fixtures/
│   └── test-fixtures.ts
├── pages/
│   └── LoginPage.ts
├── schemas/
│   └── userSchema.ts
├── test-data/
│   └── LoginData.ts
├── tests/
│   ├── example.spec.ts
│   └── login.spec.ts
├── utils/
│   ├── ApiUtils.ts
│   └── commonUtils.ts
├── playwright.config.ts
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## UI Application Under Test

Demo application: https://the-internet.herokuapp.com/login

Test credentials:
- Username: `tomsmith`
- Password: `SuperSecretPassword!`

### UI Test Scenarios

1. Verify successful login.
2. Verify login with an invalid username.
3. Verify login with an invalid password.

## API Application Under Test

- JSONPlaceholder: https://jsonplaceholder.typicode.com
- HTTPBin: https://httpbin.org

### API Test Scenarios

1. GET - Verify user details.
2. POST - Create a new user.
3. PUT - Update an existing user.
4. PATCH - Update selected user information.
5. DELETE - Delete a user.
6. Negative API testing for a non-existing user.
7. Validate response headers.
8. Validate response body fields.
9. Validate JSON response schema using AJV.
10. API chaining - Retrieve a user and then retrieve their posts.
11. Validate Bearer Token authentication.
12. Validate requests without a Bearer Token.
13. Execute API requests using reusable API utility methods.

**Note:** JSONPlaceholder is a mock API. Write operations simulate responses and do not permanently modify server data.

## Installation

Clone the repository:

```bash
git clone https://github.com/meenakshi-bhandari29/PlaywrightMe.git
```

Navigate to the project:

```bash
cd PlaywrightMe
```

Install dependencies:

```bash
npm install
```

Install Playwright browsers:

```bash
npx playwright install
```

## Execute UI Tests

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

## Execute API Tests

Run API tests in Chromium:

```bash
npx playwright test api-tests/api.spec.ts --project=chromium --workers=1
```

## Environment Configuration

The framework supports environment selection through the `TEST_ENV` variable.

Available environments:
- QA
- UAT

PowerShell examples:

Run using QA:

```powershell
$env:TEST_ENV="QA"
npx playwright test api-tests/api.spec.ts --project=chromium
```

Run using UAT:

```powershell
$env:TEST_ENV="UAT"
npx playwright test api-tests/api.spec.ts --project=chromium
```

Invalid environment values are rejected through environment validation.

## Test Reports

Generate and open the HTML report:

```bash
npx playwright show-report
```

## Screenshots and Trace Viewer

- Screenshots are captured automatically when tests fail.
- Execution traces are retained for failed tests.
- Trace Viewer helps inspect test execution, actions, and failures.

Open a trace:

```bash
npx playwright show-trace <path-to-trace.zip>
```

## Author

QA Automation Engineer | Selenium Java | Playwright TypeScript | API Testing