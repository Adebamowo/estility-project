describe("Home page", ()=>{
 const baseUrl="https://estilityv1.netlify.app/";


  beforeEach(()=>{
  cy.visit(baseUrl);
  cy.wait(2000);
  });
    it('should contain About Us, Contact, and Products', () => {

    cy.contains('About Us').should('be.visible');
    cy.contains('Contact').should('be.visible');
    cy.contains('Products').should('be.visible');
    });
});