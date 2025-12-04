// export class PracticeAttemptTestsConstants {
//   // static NUMBER_OF_QUESTIONS = "//div[contains(@class,'flex w-full')]/span[contains(@data-test-id,'practice-test-question')]"
//   // static OPTION = "//label[contains(@for,'option')]/div";
//   // static INCORRECT_LABEL_CSS = ".border-incorrect";
//   // static CORRECT_LABEL_CSS = ".border-correct";
//   // static NEXT_BUTTON = "[data-test-id='next-button']";
//   // static SUBMIT_BUTTON = "[data-test-id='submit-button']";
//   // static SUBMIT_BUTTON_FINAL = "(//button[@data-test-id='submit-button'])[2]";
// }
export class PracticeAttemptTestsConstants {

  static OPTIONS = "label[for^=option-]>div";
  static NEXT_BUTTON = "[data-test-id='next-button']";
  static SUBMIT_BUTTON = "[data-test-id='submit-button']";
  static BOTTOM_NAV_HOLDER = "//div[@class='flex justify-between items-center p-4 border-t mt-10 border-card-shadow']";
  static FINAL_SUBMIT_BUTTON = "(//button[@data-test-id='submit-button'])[2]";
  static CHECK_FOR_CORRECT_ANSWER_ROUTE = "**/practice/check-for-correct-answer";
  static TIMER = "[data-test-id='practice-test-time']";
}
