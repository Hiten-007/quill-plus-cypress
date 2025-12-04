// import {PracticeAttemptTestsConstants} from "./constants/PracticeAttemptTestsConstants";
// import {faker} from "@faker-js/faker";
//
//
// export class PracticeAttemptTests{
//
//   clickOnRandomOption(){
//     cy.wait(3000)
//     cy.xpath(PracticeAttemptTestsConstants.OPTION).then(($options) => {
//       let randomNumber = faker.number.int({min: 0, max: $options.length-1});
//       cy.wrap($options[randomNumber]).click();
//     })
//   }
//   validateOption() {
//     cy.wait(1000)
//     cy.get('body').then(($body) => {
//       const $incorrect = $body.find(PracticeAttemptTestsConstants.INCORRECT_LABEL_CSS);
//       console.log($incorrect);
//
//       if ($incorrect.length > 0) {
//         cy.get(PracticeAttemptTestsConstants.INCORRECT_LABEL_CSS)
//             .should("be.visible");
//       }
//     });
//     cy.get(PracticeAttemptTestsConstants.CORRECT_LABEL_CSS)
//         .should("be.visible");
//   }
//
//
//   clickNextOrSubmit() {
//     cy.get('body').then(($body) => {
//       const $next = $body.find(PracticeAttemptTestsConstants.NEXT_BUTTON);
//
//       if ($next.length > 0) {
//         cy.get(PracticeAttemptTestsConstants.NEXT_BUTTON).click({force: true});
//       } else {
//         cy.get(PracticeAttemptTestsConstants.SUBMIT_BUTTON).click({ force: true });
//       }
//     });
//   }
//   clickOnSubmitTest() {
//     cy.get('div.react-responsive-modal-modal').should('be.visible');
//
//     cy.get('div.react-responsive-modal-modal').within(() => {
//       cy.xpath(PracticeAttemptTestsConstants.SUBMIT_BUTTON_FINAL).click({force: true});
//     })
//   }
//   attemptTest(){
//     cy.xpath(PracticeAttemptTestsConstants.NUMBER_OF_QUESTIONS).then(($questions) => {
//       const numberOfQuestions = $questions.length;
//
//       for (let i=0; i< numberOfQuestions;i++){
//         this.clickOnRandomOption();
//         this.validateOption();
//         this.clickNextOrSubmit();
//       }
//       this.clickOnSubmitTest();
//     });
//   }
// }

import { DateUtils } from "../../utils/DateUtils";
import {PracticeAttemptTestsConstants} from "./constants/PracticeAttemptTestsConstants";
import {faker} from "@faker-js/faker";

export class PracticeAttemptTests {
    isCheckForCorrectAnswerRouteIntercepted=false;
    lastSavedTimer = "00:00:00";
    totalTimeForCorrectAnswers = 0;
    totalTimeForIncorrectAnswers = 0;
    currentQuestionCorrectStatus = false;
    totalCorrectAnswers = 0;
    totalIncorrectAnswers = 0;

    isCheckForCorrectAnswerRoute(){
        cy.intercept("POST", PracticeAttemptTestsConstants.CHECK_FOR_CORRECT_ANSWER_ROUTE).as("checkForCorrectAnswer");
    }

    selectRandomOption(){
        cy.wait(1000);
        let randomNumber = faker.number.int({min:0,max:3});
        cy.get(PracticeAttemptTestsConstants.OPTIONS).eq(randomNumber).click().as("selectedOption");
    }

    validateCorrectIncorrectLabel(){
        cy.wait("@checkForCorrectAnswer").then((xhr)=>{
            cy.get("@selectedOption").then(($selectedOption) => {
                if(xhr.response.body.data.was_correct === false){
                    cy.wrap($selectedOption).should("have.class","border-incorrect");
                    cy.get(PracticeAttemptTestsConstants.OPTIONS).should("have.class","border-correct");
                    this.currentQuestionCorrectStatus = false;
                    this.totalIncorrectAnswers++;
                }else{
                    cy.wrap($selectedOption).should("have.class","border-correct");
                    cy.get(PracticeAttemptTestsConstants.OPTIONS).should("not.have.class","border-incorrect");
                    this.currentQuestionCorrectStatus = true;
                    this.totalCorrectAnswers++;
                }
            })
        });
    }

    clickOnNextButton(){
        cy.get(PracticeAttemptTestsConstants.NEXT_BUTTON).click();
    }

    clickOnSubmitButton(){
        cy.get(PracticeAttemptTestsConstants.SUBMIT_BUTTON).click();
    }

    clickOnFinalSubmitButton(){
        cy.xpath(PracticeAttemptTestsConstants.FINAL_SUBMIT_BUTTON).click();
    }

    attemptTest(){

        if(!this.isCheckForCorrectAnswerRouteIntercepted){
            this.isCheckForCorrectAnswerRoute();
            this.isCheckForCorrectAnswerRouteIntercepted=true;
        }

        cy.wait(faker.number.int({min:2000, max:4000}));
        this.selectRandomOption();
        this.validateCorrectIncorrectLabel();

        // this.selectRandomOption().then(($selectedOption) => {
        //     this.validateCorrectIncorrectLabel($selectedOption);
        // });
        


        cy.xpath(PracticeAttemptTestsConstants.BOTTOM_NAV_HOLDER).then(($navHolder)=>{
            if($navHolder.find(PracticeAttemptTestsConstants.NEXT_BUTTON).length > 0){
                this.storeTimeForCorrectIncorrectAnswers(this.currentQuestionCorrectStatus);
                this.clickOnNextButton();
                this.attemptTest();
            }else{
                this.clickOnSubmitButton();
                this.storeTimeForCorrectIncorrectAnswers(this.currentQuestionCorrectStatus);
                this.clickOnFinalSubmitButton();
                cy.log("Correct Answer Time: ", this.totalTimeForCorrectAnswers);
                cy.log("Incorrect Answer Time: ", this.totalTimeForIncorrectAnswers);
            }
        });
    }

    storeTimeForCorrectIncorrectAnswers(wasCorrect) {
        cy.log("Inside store function");
        cy.get(PracticeAttemptTestsConstants.TIMER).then(($timer) => {
            let currentTime = DateUtils.getConvertedDate($timer.text());
            let lastSavedTime = DateUtils.getConvertedDate(this.lastSavedTimer);
            let timeDiffInMilliSecs = currentTime - lastSavedTime;
            let timeDiffInSecs = timeDiffInMilliSecs / 1000;

            if(wasCorrect) {
                this.totalTimeForCorrectAnswers += timeDiffInSecs;
            } else {
                this.totalIncorrectAnswers += timeDiffInSecs;
            }
            this.lastSavedTimer = $timer.text();
        });
    }

    getTotalTimeForCorrectQuestions() {
        return this.totalTimeForCorrectAnswers;
    }

    getTotalTimeForIncorrectQuestions() {
        return this.totalTimeForIncorrectAnswers;
    }
}