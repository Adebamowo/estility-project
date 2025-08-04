describe("About Us Page",()=>{
   const baseURL="https://estilityv1.netlify.app/";

   beforeEach(()=>{

cy.visit(baseURL);
cy.get('.menu > [href="/about-us"]').click();


   });
it("contains, OUR STORY,OUR VISION AND MISSION",()=>{
   cy.contains("OUR STORY").should("be.visible");
   cy.contains("OUR VISION AND MISSION").should("be.visible");


});
});