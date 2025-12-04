import {PracticeSubjectsConstants} from "./constants/PracticeSubjectsConstants";
import {faker} from "@faker-js/faker";

export class PracticeSubjects {
  openRandomSubject(){
    cy.xpath(PracticeSubjectsConstants.SUBJECT_CARDS).then(($subjectCards) => {
      let randomNumber = faker.number.int({min: 0, max: $subjectCards.length-1});
      cy.wrap($subjectCards[randomNumber]).click();
    })
  }
}