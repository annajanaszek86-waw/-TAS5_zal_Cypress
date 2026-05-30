import { parameters } from "../fixtures/parameters";

describe("Pepco Club", () => {
  beforeEach(() => {
    cy.visit("/pepco-club");
    cy.acceptCookiesIfVisible();
    cy.get("h1").should("be.visible");
  });

  it("ma link do App Store", () => {
    cy.get("a[href*='apple.com']")
      .filter(":visible")
      .first()
      .should("have.attr", "href")
      .and("include", parameters.pepcoClub.appStoreDomain);
    cy.screenshot("pepco_club_app_store_link");
  });

  it("ma link do Google Play", () => {
    cy.get("a[href*='play.google.com']")
      .filter(":visible")
      .first()
      .should("have.attr", "href")
      .and("include", parameters.pepcoClub.googlePlayDomain);
    cy.screenshot("pepco_club_google_play_link");
  });
});
