import "./commands";
import "cypress-mochawesome-reporter/register";

Cypress.on("uncaught:exception", (error) => {
  const isOneTrustError =
    error.message.includes(
      "Cannot read properties of null (reading 'hasAttribute')",
    ) && error.stack?.includes("cdn.cookielaw.org");

  if (
    error.message.includes("Minified React error #418") ||
    error.message.includes("Minified React error #423") ||
    error.message.includes(
      "Cannot set properties of null (setting 'onfinish')",
    ) ||
    isOneTrustError
  ) {
    return false;
  }
});
