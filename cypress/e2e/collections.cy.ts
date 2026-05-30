const collections = [
  {
    name: "zwroty_oswietlenie",
    path: "/collections/dom/oswietlenie",
    expectedReturnUrl: "/centrum-pomocy/zwroty"
  },
  {
    name: "zwroty_chlopiec",
    path: "/collections/dziecko/chlopiec-92-134",
    expectedReturnUrl: "pepco-privacy.my.onetrust.com/policies"
  }
];

describe("Kolekcje i zasady zwrotu", () => {
  collections.forEach(({ name, path, expectedReturnUrl }) => {
    it(`otwiera zasady zwrotu dla ${name}`, () => {
      cy.visit(path);
      cy.acceptCookiesIfVisible();

      cy.get("a[href*='/products/']")
        .filter(":visible")
        .eq(2)
        .invoke("attr", "href")
        .should("include", "/products/")
        .then((href) => cy.visit(href as string));

      cy.url().should("include", "/products/");
      cy.contains("a", "30 dni na zwrot").should("be.visible").click();

      if (expectedReturnUrl.startsWith("/")) {
        cy.get(`a[href*='${expectedReturnUrl}']`).filter(":visible").first().click();
        cy.url().should("include", expectedReturnUrl);
      } else {
        cy.contains("a", "Regulamin")
          .should("have.attr", "href")
          .and("include", expectedReturnUrl);
      }

      cy.screenshot(name);
    });
  });
});

