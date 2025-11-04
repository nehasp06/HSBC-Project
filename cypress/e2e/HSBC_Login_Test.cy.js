describe('HSBC ATM Search Test Scenarios', () => {
  it('Login test', () => {
    cy.visit('https://www.hsbc.bank.in/')
    cy.get('img[alt="HSBC India Bank"]').should('be.visible')
    cy.title().should('eq','HSBC India - Credit Cards, NRI Services, Saving and Deposit')
    cy.get('.selected-item login-button only-one-link').click()
    cy.contains('Log on').should('be.visible')
    cy.contains('Continue').should('be.visible')
    cy.contains('Please enter your username').type('abc@gmail.com')
    cy.contains('Remember me').click()
    cy.get('questionmark').click()
    cy.contains('username').should('be.visible')
    cy.get('cross').should('be.visible')
    cy.get('cross').click()


  })

})