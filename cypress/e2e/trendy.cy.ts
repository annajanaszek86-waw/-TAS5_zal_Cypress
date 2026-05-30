describe("Oferta gazetkowa", () => {
  beforeEach(() => {
    cy.visit("/trendy/oferta-gazetkowa");
    cy.acceptCookiesIfVisible();
  });

  it("otwiera strone oferty gazetkowej", () => {
    cy.url().should("include", "oferta-gazetkowa");
    cy.screenshot("trendy_page");
  });

  it("wyswietla produkty", () => {
    cy.get("a[href*='/products/']").filter(":visible").should("have.length.greaterThan", 0);
    cy.screenshot("trendy_products");
  });

  it("otwiera produkt", () => {
    cy.get("a[href*='/products/']")
      .filter(":visible")
      .first()
      .invoke("attr", "href")
      .should("include", "/products/")
      .then((href) => cy.visit(href as string));

    cy.url().should("include", "/products/");
  });
});

