const { defineConfig } = require("cypress");
const cucumber = require("cypress-cucumber-preprocessor").default;
const cypress = require("cypress");

module.exports = defineConfig({
  e2e: {
    setupNodeEvents(on, config) {
      // implement node event listeners here
      on("file:preprocessor", cucumber());
    },
    specPattern: "cypress/e2e/features/**/*.feature"
  },
  defaultCommandTimeout:200000
});
