describe('Task 2 - Assertions, Aliases, Custom Commands & Hooks', () => {
  beforeEach(() => {
    cy.visit('https://www.saucedemo.com');
  });

  it('Assertion 1: be.visible on login logo', () => {
    cy.get('.login_logo').should('be.visible');
  });

  it('Assertion 2: have.text on login button value/text', () => {
    cy.get('.login_logo').should('have.text', 'Swag Labs');
  });

  it('Assertion 3: have.attr on username input placeholder', () => {
    cy.get('[data-test="username"]').should('have.attr', 'placeholder', 'Username');
  });

  it('Negative Assertion: error message should not exist initially', () => {
    cy.get('[data-test="error"]').should('not.exist');
  });

  it('Alias Practice: reuse username input via alias', () => {
    cy.get('[data-test="username"]').as('usernameInput');
    cy.get('@usernameInput').type('standard_user');
    cy.get('@usernameInput').should('have.value', 'standard_user');
  });

  it('Custom Command Practice: login using cy.login()', () => {
    cy.login('standard_user', 'secret_sauce');
    cy.url().should('include', '/inventory.html');
    cy.get('.inventory_list').should('be.visible');
  });
});
