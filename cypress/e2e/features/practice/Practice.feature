Feature: Practice Test

  Background: I am logged in
    Given I visited login page
    Then I entered phone number "9987920919" and otp "998877"

    Scenario: Attempt Practice Test
      Given I opened practice section
      Then I selected random subject
      And I selected random chapter and started the test
      Then I attempted a test