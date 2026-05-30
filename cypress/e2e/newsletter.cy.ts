import { faker } from "@faker-js/faker";

describe("Newsletter", () => {
  it("wpisuje i weryfikuje adres e-mail wygenerowany przez Faker", () => {
    const email = faker.internet.email({ provider: "example.com" }).toLowerCase();

    cy.visit("/");
    cy.acceptCookiesIfVisible();

    cy.get("#newsletter-email, input[aria-label*='e-mail' i], input[placeholder*='e-mail' i]")
      .filter(":visible")
      .first()
      .scrollIntoView()
      .clear()
      .type(email)
      .should("have.value", email);

    cy.get("#subscriberEmail").then(($checkbox) => {
      if (!$checkbox.is(":checked")) {
        cy.get("label[for='subscriberEmail']").click();
      }
    });

    cy.get("#subscriberEmail").should("be.checked");
    cy.screenshot("newsletter_faker_email_entered");
  });
});

