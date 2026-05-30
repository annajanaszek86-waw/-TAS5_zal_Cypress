import { faker } from "@faker-js/faker";

type CityFixture = {
  name: string;
  city: string;
};

const searchInput = "input[placeholder*='lokalizacj'], input[type='search'], input[name='search']";

function normalize(value: string): string {
  return value.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
}

function searchStore(city: string): void {
  cy.visit("/store-locator");
  cy.acceptCookiesIfVisible();
  cy.get(searchInput, { timeout: 20000 })
    .filter(":visible")
    .first()
    .clear()
    .type(`${city}{enter}`, { delay: 0 })
    .should(($input) => {
      expect(normalize(String($input.val()))).to.include(normalize(city));
    });

  cy.get("body", { timeout: 20000 }).should(($body) => {
    expect(normalize($body.text())).to.include(normalize(city));
  });
}

describe("Lokalizator sklepow", () => {
  before(() => {
    cy.fixture<CityFixture[]>("store-locator-cities").as("cities");
  });

  it("wyszukuje sklepy dla miast z fixture JSON", function () {
    this.cities.forEach(({ name, city }: CityFixture) => {
      searchStore(city);
      cy.screenshot(`store_locator_fixture_favorite_${name}`);
    });
  });

  it("wyszukuje sklep dla losowego miasta", () => {
    const city = faker.helpers.arrayElement(["Warszawa", "Krakow", "Gdansk", "Poznań"]);
    searchStore(city);
    cy.screenshot("random_city_favorite_store");
  });
});
