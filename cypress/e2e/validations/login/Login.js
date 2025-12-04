import {faker} from "@faker-js/faker";
import {LoginConstants} from "./constants/LoginConstants";

export class Login{
  enterPhoneNumber(phoneNumber){
    if(phoneNumber === "random"){
      let number = faker.string.numeric(8);
      number = "99"+number;
      cy.get(LoginConstants.PHONE_INPUT).type(number);
    }else{
      cy.get(LoginConstants.PHONE_INPUT).type(phoneNumber);
    }
  }

  clickOnProceedButton(){
    cy.get(LoginConstants.PROCEED_BUTTON).click();
  }


  enterOtp(otp){
    if(otp === "fixed"){
      cy.get(LoginConstants.OTP_INPUT).type(LoginConstants.FIXED_OTP);
    }else{
      cy.get(LoginConstants.OTP_INPUT).type(otp);
    }
  }

  clickOnVerifyOtp(){
    cy.get(LoginConstants.VERIFY_OTP).click();
  }
  selectInstitute(){
    cy.contains("Institute Demo").click();
  }

  interceptVerifyOtpRequest(){
    cy.intercept("POST",LoginConstants.VERIFY_OTP_REQUEST,{
      statusCode: 400,
      body:{
        "message":"Wrong OTP",
        "data":{
          "error":"Wrong OTP"
        }
      }
    }).as("verifyOTP");
  }

  validateWrongOTPMessage(){
    cy.wait("@verifyOTP").then(()=>{
      cy.contains(LoginConstants.WRONG_OTP_MESSAGE).should("be.visible");
    });
  }
}