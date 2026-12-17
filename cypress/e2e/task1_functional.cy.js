describe('Task 1 - UI Functional Test Suite (SauceDemo)', () => {
  it('Login Test 1: Valid credentials redirect to inventory page', () => {
    cy.visit('https://www.saucedemo.com');
    cy.get('[data-test="username"]').type('standard_user');
    cy.get('[data-test="password"]').type('secret_sauce');
    cy.get('[data-test="login-button"]').click();
    cy.url().should('include', '/inventory.html');
    cy.get('.title').should('have.text', 'Products');
  });

  it('Login Test 2: Invalid password shows error message', () => {
    cy.visit('https://www.saucedemo.com');
    cy.get('[data-test="username"]').type('standard_user');
    cy.get('[data-test="password"]').type('wrong_password');
    cy.get('[data-test="login-button"]').click();
    cy.get('[data-test="error"]').should('be.visible')
      .and('contain.text', 'Username and password do not match');
  });

  it('Login Test 3: Empty fields show validation error', () => {
    cy.visit('https://www.saucedemo.com');
    cy.get('[data-test="login-button"]').click();
    cy.get('[data-test="error"]').should('be.visible')
      .and('contain.text', 'Username is required');
  });

  it('Navigation Test 1: Click menu link and verify page', () => {
    cy.visit('https://www.saucedemo.com');
    cy.get('[data-test="username"]').type('standard_user');
    cy.get('[data-test="password"]').type('secret_sauce');
    cy.get('[data-test="login-button"]').click();
    cy.get('.shopping_cart_link').click();
    cy.url().should('include', '/cart.html');
    cy.get('.title').should('have.text', 'Your Cart');
  });

  it('Navigation Test 2: Visit 2 pages in sequence and assert titles', () => {
    cy.visit('https://www.saucedemo.com');
    cy.get('[data-test="username"]').type('standard_user');
    cy.get('[data-test="password"]').type('secret_sauce');
    cy.get('[data-test="login-button"]').click();
    cy.get('.title').should('have.text', 'Products');

    cy.get('[data-test="item-4-title-link"]').click();
    cy.url().should('include', '/inventory-item.html');
    cy.get('.inventory_details_name').should('be.visible').and('have.text', 'Sauce Labs Backpack');
  });

  it('Form Test 1: Complete checkout form and confirm order', () => {
    cy.visit('https://www.saucedemo.com');
    cy.get('[data-test="username"]').type('standard_user');
    cy.get('[data-test="password"]').type('secret_sauce');
    cy.get('[data-test="login-button"]').click();

    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    cy.get('.shopping_cart_link').click();
    cy.get('[data-test="checkout"]').click();

    cy.get('[data-test="firstName"]').type('Syed');
    cy.get('[data-test="lastName"]').type('Qadr');
    cy.get('[data-test="postalCode"]').type('54000');
    cy.get('[data-test="continue"]').click();
    cy.get('[data-test="finish"]').click();

    cy.get('.complete-header').should('have.text', 'Thank you for your order!');
  });
});
