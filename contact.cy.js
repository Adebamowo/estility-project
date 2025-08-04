describe("Contact Us Page",()=>{
  const baseUrl="https://estilityv1.netlify.app/";

  beforeEach(()=>{
    cy.visit(baseUrl);

    cy.get('.menu > [href="/contact"]').click();
    
  })
  it("contain Let's Talk,Location,Email,Socials",()=>{


  cy.contains("Let's Talk").should("be.visible");
  cy.contains("Location").should("be.visible");
  cy.contains("Email").should("be.visible");
  cy.contains("Socials").should("be.visible");
 });


  it("should display the contact form", () => {
    cy.get('form').should('exist');
    cy.get('input[name="fullName"]').should('exist').and('be.visible');
    (cy.get('.form-container > :nth-child(2) > .flexgrow-1')).should('exist').and('be.visible');
    cy.get('textarea[name="message"]').should('exist').and('be.visible');
    cy.get('button[type="submit"]').should('exist').and('be.visible');
  });

});