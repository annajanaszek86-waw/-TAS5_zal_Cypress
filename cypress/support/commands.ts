declare global {
  namespace Cypress {
    interface Chainable {
      acceptCookiesIfVisible(): Chainable<void>;
    }
  }
}

Cypress.Commands.add("acceptCookiesIfVisible", () => {
  cy.get("body").then(($body) => {
    const button = $body.find("#onetrust-accept-btn-handler");
    if (button.length > 0 && button.is(":visible")) {
      cy.wrap(button).click();
    }
  });
});

export {};

