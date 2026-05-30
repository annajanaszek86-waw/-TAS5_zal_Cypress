export const parameters = {
  baseUrl: "https://pepco.pl",

  newsletter: {
    emailProvider: "example.com"
  },

  storeLocator: {
    fixtureCities: [
      { name: "warszawa", city: "Warszawa" },
      { name: "krakow", city: "Krakow" },
      { name: "gdansk", city: "Gdansk" },
      { name: "poznan", city: "Poznań" }
    ],
    randomCities: ["Warszawa", "Krakow", "Gdansk", "Poznań"]
  },

  collections: [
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
  ],

  pepcoClub: {
    appStoreDomain: "apps.apple.com",
    googlePlayDomain: "play.google.com"
  },

  dmp: {
    expectedSiteToken: "pepco-24-pl",
    pages: [
      { name: "home_page", path: "/" },
      { name: "collection_page", path: "/collections/dom/oswietlenie" }
    ]
  }
} as const;

