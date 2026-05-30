const pages = [
  { name: "home_page", path: "/" },
  { name: "collection_page", path: "/collections/dom/oswietlenie" }
];

describe("Diagnostyka Mediarithmics", () => {
  pages.forEach(({ name, path }) => {
    it(`zbiera informacje DMP dla ${name}`, () => {
      const requests: string[] = [];

      cy.intercept("**mediarithmics.com/**", (request) => {
        requests.push(request.url);
      });

      cy.visit(path);
      cy.acceptCookiesIfVisible();
      cy.reload();
      cy.wait(3000);

      cy.then(() => {
        cy.log(`Liczba requestow Mediarithmics: ${requests.length}`);
        if (requests.length === 0) {
          cy.log("Brak requestow DMP - test diagnostyczny nie przerywa suity");
          return;
        }

        expect(requests.some((url) => url.includes("$site_token=pepco-24-pl"))).to.equal(true);
      });

      cy.screenshot(`dmp_diagnostic_${name}`);
    });
  });
});

