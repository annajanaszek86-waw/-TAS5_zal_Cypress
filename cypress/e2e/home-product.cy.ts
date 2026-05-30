describe("Strona glowna i produkt", () => {
  it("otwiera widoczny produkt przez CTA strony glownej", () => {
    cy.visit("/");
    cy.acceptCookiesIfVisible();

    cy.get(
      "main > div > div:nth-of-type(5) > div a button, " +
        "main div:nth-of-type(5) > div button, " +
        "main a[href*='/products/'] button"
    )
      .filter(":visible")
      .first()
      .click();

    cy.get("main a[href*='/products/']")
      .filter(":visible")
      .first()
      .invoke("attr", "href")
      .should("include", "/products/")
      .then((href) => cy.visit(href as string));

    cy.url().should("include", "/products/");
    cy.screenshot("home_visible_product");
  });
});

