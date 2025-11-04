describe('HSBC ATM Search Test Scenarios', () => {
  it('Login test', () => {
    cy.visit('https://www.hsbc.bank.in/')
    cy.contains('Banking').click()
    cy.get('h2').contains('Credit Cards').click()
    cy.contains('Credit Cards').should('be.visible')
    cy.contains('HSBC Taj Credit Card').should('before.visible')
    cy.contains('HSBC Taj Credit Card').click()
    cy.url().should('include','https://www.hsbc.co.in/credit-cards/products/taj/')
    cy.contains('HSBC Taj Credit Card')
    cy.get('img[alt="HSBC Bank India"]').click()
    cy.title().should('eq','HSBC India - Credit Cards, NRI Services, Saving and Deposit')

  })
})