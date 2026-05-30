import { parameters } from "../fixtures/parameters";

describe("Kolekcje i zasady zwrotu", () => {
  parameters.collections.forEach(({ name, path, expectedReturnUrl }) => {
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
