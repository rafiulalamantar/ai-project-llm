# Playwright Automation Project

Automated browser tests for the SauceDemo application using Playwright and JavaScript.

## Technology

- Node.js 20 or newer
- Playwright Test
- JavaScript
- Chromium, Firefox, and WebKit

## Application Under Test

- URL: https://www.saucedemo.com/
- Login test data: `tests/data/users.json`

## Setup

Install project dependencies:

```bash
npm install
```

Install the Playwright browsers:

```bash
npx playwright install
```

## Run Tests

Run the complete test suite:

```bash
npx playwright test
```

Run one test file:

```bash
npx playwright test tests/auth/standard-login.spec.js
```

Run a test in one browser:

```bash
npx playwright test tests/auth/standard-login.spec.js --project=chromium
```

Open the HTML report:

```bash
npx playwright show-report
```

## Project Structure

```text
specs/                  Test plans for planned automation scenarios
src/fixtures/           Shared Playwright test fixtures
src/pages/              Page Object classes
tests/auth/             Authentication test specifications
tests/data/             JSON test data
test-results/           Temporary output from failed test runs
playwright-report/      Generated HTML test report
```

## Test Conventions

- Import `test` and `expect` from `src/fixtures/base.fixtures.js`.
- Keep locators and actions in page objects.
- Use accessible locators in this priority: `getByRole`, `getByLabel`, `getByTestId`, then `getByText`.
- Load test credentials from `tests/data/`, not from inline test code.
- Use web-first assertions and avoid fixed waits.
- Test files and page objects use `.js` filenames.
