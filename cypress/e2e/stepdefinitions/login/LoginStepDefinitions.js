import {LoginTests} from "../../tests/login/LoginTests";

const loginTests = new LoginTests();

Given("I visited login page", () => {
  cy.visit("https://staging-app.quillplus.in/login")
  cy.fixture('example.json').then((data) => {
    cy.log(data)
  });
});

Given("I entered phone number {string} and otp {string}",(phoneNumber,otp) => {
  loginTests.loginWithValidCredentials(phoneNumber,otp);
})

Given("I entered phone number {string} and wrong otp {string}",(phoneNumber,otp) => {
  loginTests.loginWithInvalidCredentials(phoneNumber,otp);
})