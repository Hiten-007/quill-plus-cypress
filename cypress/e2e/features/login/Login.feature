Feature: Login Flow

  Background: Visit Login Page
    Given I visited login page

  Scenario: Login with valid credentials
    Given I entered phone number "random" and otp "fixed"

  Scenario: Login with invalid credentials
    Given I entered phone number "random" and wrong otp "887755"
    