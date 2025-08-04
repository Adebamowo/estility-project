/*describe("Verify Homepage ", ()=>{
  const baseUrl= "https://estilityv1.netlify.app/";

  BeforeEach(()=>{
    cy.visit(baseurl);


  })

  it("should display homepage",() => {
    cy.get
  
  })
})*/
describe("Products Page Tests", () => {
  const baseUrl = "https://estilityv1.netlify.app/";

  beforeEach(() => {
    cy.visit(baseUrl);
    cy.contains("Products").click();
  });

  it("TC01 - Should navigate to the Products page", () => {
    cy.url().should("include", "/products");
    cy.contains("Our Products").should("be.visible");
  });

  it("TC02 - Should display product cards", () => {
    cy.get(".product-card").should("have.length.greaterThan", 0);
  });

  it("TC03 - Each product should have title and description", () => {
    cy.get(".product-card").each(($el) => {
      cy.wrap($el).find("h3").should("exist");
      cy.wrap($el).find("p").should("exist");
      cy.wrap($el).contains("Learn More").should("exist");
    });
  });
});
