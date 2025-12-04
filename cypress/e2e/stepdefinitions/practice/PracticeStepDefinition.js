import {PracticeTests} from "../../tests/practice/PracticeTests";

const practiceTests = new PracticeTests()
Given("I opened practice section",()=>{
  practiceTests.openPracticeSection();
});
Then("I selected random subject",()=>{
  practiceTests.selectRandomSubject();
})
And("I selected random chapter and started the test",()=>{
  practiceTests.selectRandomChapter();
})
Then("I attempted a test", ()=>{
  practiceTests.attemptTest();
})