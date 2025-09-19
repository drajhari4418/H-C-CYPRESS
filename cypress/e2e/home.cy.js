describe('Homepage', () => {
  it('loads successfully', () => {
    cy.visit('/');
    cy.contains('PORTFOLIO').should('be.visible'); // change text to something real in your app
  });
});
