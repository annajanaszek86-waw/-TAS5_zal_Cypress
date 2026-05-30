import { defineConfig } from "cypress";

export default defineConfig({
  projectId: "s8jvpm",
  allowCypressEnv: false,
  reporter: "cypress-mochawesome-reporter",
  reporterOptions: {
    charts: true,
    reportPageTitle: "Testy automatyczne Pepco",
    embeddedScreenshots: true,
    inlineAssets: true,
    saveAllAttempts: false,
  },
  e2e: {
    baseUrl: "https://pepco.pl",
    setupNodeEvents(on) {
      require("cypress-mochawesome-reporter/plugin")(on);
    },
    viewportWidth: 1920,
    viewportHeight: 1080,
    chromeWebSecurity: false,
    defaultCommandTimeout: 10000,
    pageLoadTimeout: 60000,
    specPattern: "cypress/e2e/**/*.cy.ts",
    supportFile: "cypress/support/e2e.ts",
    testIsolation: true,
  },
  screenshotsFolder: "cypress/screenshots",
  video: true,
});
