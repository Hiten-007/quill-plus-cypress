import {Login} from "../../validations/login/Login";

const login = new Login();
export class LoginTests{
  loginWithValidCredentials(phoneNumber, otp) {
    login.enterPhoneNumber(phoneNumber);
    login.clickOnProceedButton();
    login.enterOtp(otp);
    login.clickOnVerifyOtp();
    login.selectInstitute();
  }
  loginWithInvalidCredentials(phoneNumber, otp) {
    login.enterPhoneNumber(phoneNumber);
    login.clickOnProceedButton();
    login.enterOtp(otp);
    login.interceptVerifyOtpRequest();
    login.clickOnVerifyOtp();
    login.validateWrongOTPMessage();
  }
}
