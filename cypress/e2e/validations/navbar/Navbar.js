import {NavbarConstants} from "./constants/NavbarConstants";

export class Navbar {
  openPracticeSession(){
    cy.xpath(NavbarConstants.PRACTICE).click();
  }
}