import BasePage from "./base.page.js";

class LoginPage extends BasePage {
  /* -------- App Selection -------- */

  get easyPagarApp() {
    return $(
      `//android.widget.FrameLayout[@resource-id="android:id/content"]/android.widget.FrameLayout/android.view.ViewGroup/android.view.ViewGroup/android.view.ViewGroup/android.view.ViewGroup/android.view.ViewGroup/android.view.ViewGroup/android.view.ViewGroup/android.view.ViewGroup/android.view.ViewGroup/android.view.ViewGroup/android.view.ViewGroup/android.view.ViewGroup/android.view.ViewGroup/android.view.ViewGroup/android.view.ViewGroup/android.view.ViewGroup/android.view.ViewGroup[1]/android.widget.ImageView`,
    );
  }

  async selectEasyPagarIfPresent() {
    if (await this.easyPagarApp.isDisplayed()) {
      await this.click(this.easyPagarApp);
    }
  }

  /* -------- Login Screen -------- */

  get usernameInput() {
    return $(
      `//android.widget.EditText[@resource-id="text-input-flat" and @text="Enter E-Mail ID/Mobile Number *"]`,
    );
  }

  get passwordInput() {
    return $(`//android.widget.EditText[@resource-id="text-input-flat" and @text="Password *"]`);
  }

  get loginButton() {
    return $(`//android.view.ViewGroup[@content-desc='Log In']`);
  }

  get yesButton() {
    return $('android=new UiSelector().resourceId("android:id/button1")');
  }

  get verifyButton() {
    return $('//android.widget.TextView[@text="Verify"]');
  }

  get loginScreenIdentifier() {
    return $(`//android.view.ViewGroup[@content-desc='Log In']`);
  }

  /* -------- Actions -------- */

  async login(username, password) {
    await this.selectEasyPagarIfPresent();
    await this.type(this.usernameInput, username);
    await this.type(this.passwordInput, password);
    await this.click(this.loginButton);

    if (await this.yesButton.isDisplayed()) {
      await this.yesButton.click();
    }

    if (await this.verifyButton.isDisplayed()) {
      await this.verifyButton.click();
    }
  }

  async waitForLoginScreen() {
    await this.loginScreenIdentifier.waitForDisplayed({ timeout: 10000 });
  }
}

export default new LoginPage();
