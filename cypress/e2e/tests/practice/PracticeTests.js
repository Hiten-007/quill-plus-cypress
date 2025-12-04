import {PracticeChapters} from "../../validations/practice/PracticeChapters";
import {PracticeSubjects} from "../../validations/practice/PracticeSubjects";
import {Navbar} from "../../validations/navbar/Navbar";
import {PracticeAttemptTests} from "../../validations/practice/PracticeAttemptTests";

const practiceChapters = new PracticeChapters();
const practiceSubjects = new PracticeSubjects();
const navbar = new Navbar();
const practiceAttemptTests = new PracticeAttemptTests();

export class PracticeTests{
  numberOfQuestions;
  openPracticeSection(){
    navbar.openPracticeSession();
  }
  selectRandomSubject(){
    practiceSubjects.openRandomSubject();
  }
  selectRandomChapter(){
    practiceChapters.validateStartTestButtonIsDisabled();
    practiceChapters.selectRandomChapter();
    practiceChapters.validateStartTestButtonIsEnabled();
    practiceChapters.clickOnStartTestBtn();
    practiceChapters.clickOnFinalStartTestBtn();
    practiceChapters.selectNumberOfQuestions();
    practiceChapters.clickOnFinalStartTestBtn();
  }
  attemptTest(){
    practiceAttemptTests.attemptTest();
  }

}