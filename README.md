# Cypress E2E Testing - SauceDemo (Lab Final, Part B)

End-to-end UI testing of https://www.saucedemo.com using Cypress.

## What is covered

### Task 1 - Functional Test Suite (cypress/e2e/task1_functional.cy.js)
- **Login (3 tests):** valid credentials redirect to the inventory page, invalid password shows an error message, and empty fields show a validation error.
- **Navigation (2 tests):** clicking the cart link navigates to the cart page, and navigating through product pages in sequence with title assertions.
- **Form (1 test):** completing the full checkout flow (add to cart, fill first/last name and postal code, finish) and confirming the order success message.

### Task 2 - Advanced Cypress Features (cypress/e2e/task2_advanced.cy.js)
- **Assertions:** be.visible, have.text, have.attr, and a negative assertion (not.exist).
- **Aliases:** reusing a DOM element with .as() and @ references.
- **Custom Command:** a reusable cy.login(username, password) command defined in cypress/support/commands.js.
- **Hooks:** beforeEach() visits the site before every test, keeping each test independent.

## How to run

    npm install
    npx cypress open    # interactive GUI mode
    npx cypress run     # headless CLI mode (all specs)

