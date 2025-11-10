# Saucedemo E2E Test Suite

This project contains an end-to-end (E2E) test suite for the website [https://www.saucedemo.com/](https://www.saucedemo.com/). It is built using [Playwright](https://playwright.dev/) with TypeScript.

## 📋 Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- npm (comes with Node.js)

## ⚙️ Setup

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/bapohka/saucedemo-e2e-tests.git
    cd saucedemo-e2e-tests
    ```

2.  **Install dependencies:**
    This command installs Playwright and the necessary browser binaries.
    ```bash
    npm install
    ```

## 🚀 Running the Tests

You can run the tests in various ways using the Playwright CLI.

### Run all tests
This will run all test files in the `tests/` directory in parallel across all configured browsers (Chromium, Firefox, WebKit).
```bash
npx playwright test
```

### Run tests sequentially
To run tests one by one, limit the number of workers to 1.
```bash
npx playwright test --workers=1
```
### Run tests in headed mode
To watch the browser execute the tests with timeouts to catch what happens, use the `--headed` flag and launch timing test file.
```bash
npx playwright test/purchase_timing.spec.ts --headed
```
### Run a specific test file
```bash
npx playwright test tests/login.spec.ts
```
