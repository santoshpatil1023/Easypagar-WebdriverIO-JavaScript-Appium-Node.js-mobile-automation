import BasePage from "../../base.page.js";

class ApplyLeavePage extends BasePage {
  /* -------- Locators -------- */

  get applyLeaveButton() {
    return $(`fab-content`);
  }

  get applyButton() {
    return $(`//android.view.ViewGroup[@resource-id="fab-content"]`);
  }

  get calendarIcon() {
    return $(`//android.widget.TextView[@text="Select Dates"]`);
  }

  get leaveDropdown() {
    return $(
      `//android.view.ViewGroup[@resource-id="card"]/android.view.ViewGroup[3]`,
    );
  }

  get reasonInput() {
    return $(`//android.widget.EditText[@resource-id="text-input-outlined"]`);
  }

  get submitButton() {
    return $(`//android.view.ViewGroup[@content-desc="Submit"]`);
  }

  get okPopupButton() {
    return $(`//android.view.ViewGroup[@content-desc="Ok"]`);
  }

  get applyLeaveScreenIdentifier() {
    return $(`//android.view.View[@text="Apply Leave"]`);
  }

  /* -------- Actions -------- */

  async openApplyLeave() {
    await this.click(this.applyLeaveButton);
  }

  async clickApply() {
    await this.click(this.applyButton);
  }

  async openCalendar() {
    await this.click(this.calendarIcon);
  }

  async selectDate(dateText) {
    await $(
      `android=new UiSelector().resourceId("undefined.day_${dateText}")`,
    ).click();
  }

  async selectLeaveType(type) {
    await this.click(this.leaveDropdown);
    await $(`//android.widget.TextView[@text="${type}"]`).click();
  }

  async enterReason(reason) {
    await this.type(this.reasonInput, reason);
  }

  async submitLeave() {
    await this.click(this.submitButton);
  }

  async confirmPopup() {
    if (await this.okPopupButton.isDisplayed()) {
      await this.okPopupButton.click();
    }
  }

  async goBackToDashboard() {
    await driver.back();
  }

  async isApplyLeavePageDisplayed() {
    return await this.isDisplayed(this.applyLeaveScreenIdentifier);
  }
}

export default new ApplyLeavePage();
