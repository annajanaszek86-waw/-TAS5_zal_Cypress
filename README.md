# TAS5 - Cypress TypeScript

Projekt zawiera testy automatyczne strony `https://pepco.pl` wykonane w Cypress i TypeScript.

## Wymagania

- Node.js LTS
- npm
- Google Chrome

## Instalacja

```powershell
npm install
```

## Uruchomienie

Tryb konsolowy:

```powershell
npm test
```

Interfejs Cypress:

```powershell
npm run cy:open
```

## Zakres

- newsletter: wpisanie i weryfikacja adresu e-mail wygenerowanego przez Faker,
- oferta gazetkowa i produkty,
- lokalizator sklepów z fixture JSON i losowym miastem,
- kolekcje, produkty i zasady zwrotu,
- Pepco Club: weryfikacja linków App Store i Google Play,
- diagnostyka requestów Mediarithmics przez `cy.intercept()`,
- strona główna: CTA oraz przejście do widocznego produktu.

Diagnostyka DMP nie blokuje suity, jeśli zewnętrzny tag nie wyśle requestu w danym przebiegu.

