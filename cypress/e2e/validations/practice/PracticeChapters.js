import {PracticeChaptersConstants} from "./constants/PracticeChaptersConstants";
import {faker} from "@faker-js/faker";

export class PracticeChapters {
  validateStartTestButtonIsDisabled() {
    cy.xpath(PracticeChaptersConstants.START_TEST_BUTTON).should("be.disabled");
  }
  selectRandomChapter(){
    cy.xpath(PracticeChaptersConstants.ACCORDION_TOGGLE).then(($toggles) => {
      if ($toggles.length > 1) {
        for (let i = 1; i < $toggles.length; i++) {
          cy.wrap($toggles[i]).click();
        }
      }
    })

    cy.get(PracticeChaptersConstants.CHAPTERS).then(($chapters) => {
      let randomNumber = faker.number.int({min: 0, max: $chapters.length-1});
      cy.wrap($chapters[randomNumber]).click();
    })
  }

  validateStartTestButtonIsEnabled(){
    cy.xpath(PracticeChaptersConstants.START_TEST_BUTTON).should("not.be.disabled");
  }

  clickOnStartTestBtn(){
    cy.xpath(PracticeChaptersConstants.START_TEST_BUTTON).click();
  }

  selectNumberOfQuestions() {
    let randomNumber = faker.number.int({min: 0, max: 0});
    cy.get(PracticeChaptersConstants.NUMBER_OF_QUESTION_PILLS).eq(randomNumber).click({force: true});
  }

  clickOnFinalStartTestBtn(){
    cy.xpath(PracticeChaptersConstants.FINAL_START_TEST_BUTTON).click();
  }
}