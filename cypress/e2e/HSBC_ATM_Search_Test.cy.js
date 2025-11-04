Cypress.on('uncaught:exception', (err, runnable) => {
    return false;
});


describe('HSBC ATM Search Test Scenarios', () => {
  it('ATM Search Test', () => {
    cy.visit('https://www.hsbc.bank.in/')
    cy.contains('Find your nearest HSBC branch or ATM').click( {force : true})
  

 //   it('ATM Search Test02', () => {
   cy.origin('https://www.hsbc.co.in/ways-to-bank/branches/', () => {
  
    cy.url().should('include', '/ways-to-bank/branches/') 
  
    cy.contains('Branches & ATMs').should('be.visible')
    cy.get('.A-BTNP-RW-ALL').click()
  // })
  // cy.origin('https://www.hsbc.co.in/branch-finder/', () => {
    cy.get('input#searchInput').type('India').type('{enter}')
  //  cy.get('input[id="searchInput"]').select('India')
    cy.get('.V7x_3QCHrU3Xe1oeCMyy').should('have.text', 'Knowledge City')
    cy.get('.A-BTN dyDtMFJhIxIve49jQf34 F2AanyfgyiGzuY7KkfBN').click()
    cy.get('.V7x_3QCHrU3Xe1oeCMyy').should('have.text', 'Bund Garden Road')
    cy.get('.social-image social-icon-instagram').should('be.visible')
    cy.get('.social-image social-icon-facebook').should('be.visible')
    cy.get('.social-image social-icon-twitter').should('be.visible')
    cy.get('.social-image social-icon-youtube').should('be.visible')
    cy.get('img[alt="HSBC India Bank"]').click()
    cy.get('.crh-hero-banner__main-header A-TYPS1R-RW-DEV text-container text').should('have.text', 'Earn more with our RuPay Credit Card')
 //  })
  }) })
})
