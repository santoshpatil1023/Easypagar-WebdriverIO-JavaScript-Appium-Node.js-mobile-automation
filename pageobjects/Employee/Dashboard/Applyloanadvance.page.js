import BasePage from "../../base.page.js";

class ApplyLoanAdvancePage extends BasePage {
  /* -------- Locators -------- */

  // Page identifier
  get applyLoanAdvanceScreenIdentifier() {
    return $('android=new UiSelector().text("Apply Loan/Advance")');
  }

  // FAB button to open new loan/advance form
  get fabButton() {
    return $('//android.view.ViewGroup[@resource-id="fab-content"]');
  }

  // Loan type dropdown — default placeholder
  get loanTypeDropdown() {
    return $('//android.widget.TextView[@text="Select Type *"]');
  }

  // Amount input — first text-input-outlined
  get amountField() {
    return $('android=new UiSelector().resourceId("text-input-outlined").instance(0)');
  }

  // Details/reason input — second text-input-outlined
  get detailsField() {
    return $('android=new UiSelector().resourceId("text-input-outlined").instance(1)');
  }

  // Submit button
  get submitButton() {
    return $('android=new UiSelector().description("Submit")');
  }

  // Success message after loan applied
  get loanAppliedMessage() {
    return $('android=new UiSelector().text("Loan Request Created Successfully")');
  }

  // Success message after advance applied
  get advanceAppliedMessage() {
    return $('android=new UiSelector().text("Advance Request Created Successfully")');
  }

  // Ok button after successful submission
  get okButton() {
    return $('android=new UiSelector().description("Ok")');
  }

  /* -------- Dynamic Locators -------- */

  // Select loan type from dropdown by visible text e.g. "Loan", "Advance"
  loanTypeOption(type) {
    return $(`//android.widget.TextView[@text='${type}']`);
  }

  /* -------- Actions -------- */

  // Opens the new loan/advance form (FAB)
  async clickApply() {
    await this.click(this.fabButton);
  }

  // Opens loan type dropdown
  async openLoanTypeDropdown() {
    await this.click(this.loanTypeDropdown);
  }

  // Selects loan type by visible text — "Loan" or "Advance"
  async selectLoanType(type) {
    await this.click(this.loanTypeOption(type));
  }

  async enterAmount(amount) {
    await this.type(this.amountField, amount);
  }

  async enterDetails(details) {
    await this.type(this.detailsField, details);
  }

  async submitLoanAdvance() {
    await this.click(this.submitButton);
  }

  // Confirms the success dialog Ok
  async confirmOk() {
    await this.click(this.okButton);
  }

  // Android hardware back → returns to dashboard
  async goBackToDashboard() {
    await driver.back();
  }
}

export default new ApplyLoanAdvancePage();