const { defineConfig } = require("cypress");

module.exports = defineConfig({
  allowCypressEnv: false,

  retries: {
    runMode: 1,   
    openMode: 1   
  },

  reporter: "mochawesome",
  reporterOptions: {
    reportDir: "cypress/reports",
    overwrite: false,
    html: false,
    json: true
  },

  e2e: {
    baseUrl: 'https://demo.nopcommerce.com/',
    screenshotOnRunFailure: true,
    video: false,
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});
