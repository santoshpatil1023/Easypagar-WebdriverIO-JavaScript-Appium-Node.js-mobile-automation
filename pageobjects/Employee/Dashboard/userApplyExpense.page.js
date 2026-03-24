import BasePage from "../../base.page.js";

class ApplyExpensePage extends BasePage {
  /* -------- Locators -------- */

  // Page identifier — used in test as: expect(ApplyExpensePage.applyExpenseScreenIdentifier).toBeDisplayed()
  get applyExpenseScreenIdentifier() {
    return $('android=new UiSelector().text("My Expense")');
  }

  // FAB button to open new expense form
  get fabButton() {
    return $('//android.view.ViewGroup[@resource-id="fab-content"]');
  }

  // Date picker trigger
  get datePicker() {
    return $('android=new UiSelector().text("Date :")');
  }

  // Confirm date selection dialog OK
  get datePickerOk() {
    return $('android=new UiSelector().resourceId("android:id/button1")');
  }

  // Expense type dropdown — first row default placeholder
  get expenseTypeDropdown1() {
    return $('android=new UiSelector().text("Bus Expense")');
  }

  // Expense type dropdown — second row after first expense is added
  get expenseTypeDropdown2() {
    return $('android=new UiSelector().text("Lunch Bill")');
  }

  // Amount input field
  get amountField() {
    return $('android=new UiSelector().resourceId("text-input-outlined")');
  }

  // Reason input field (placeholder is a single space)
  get reasonField() {
    return $('android=new UiSelector().text(" ")');
  }

  // Upload image button
  get imageUploadButton() {
    return $('android=new UiSelector().description(", Upload Image")');
  }

  // Gallery option in upload bottom sheet
  get chooseFromGallery() {
    return $(`android=new UiSelector().text("Choose From a Gallery")`);
  }

  // First image thumbnail in gallery picker
  get firstGalleryImage() {
    return $(
      `(//android.widget.ImageView[@resource-id="com.google.android.providers.media.module:id/icon_thumbnail"])[1]`,
    );
  }

  // Confirm image selection button in gallery picker
  get imageAddButton() {
    return $(
      '//android.widget.Button[@resource-id="com.google.android.providers.media.module:id/button_add"]',
    );
  }

  // Submit expense form button
  get submitButton() {
    return $('android=new UiSelector().description("Submit")');
  }

  // Confirm popup — android native dialog OK / Yes (button1)
  get confirmPopupButton() {
    return $('android=new UiSelector().resourceId("android:id/button1")');
  }

  // "Add Another" — android native dialog (button2)
  get addAnotherButton() {
    return $('android=new UiSelector().resourceId("android:id/button2")');
  }

  // Final "Ok" after successful submission
  get okButton() {
    return $('//android.view.ViewGroup[@content-desc="Ok"]');
  }

  // Visible after first expense added in multi-expense flow
  get addedExpensesLabel() {
    return $('android=new UiSelector().text("Added Expenses")');
  }

  /* -------- Dynamic Locators -------- */

  // Calendar date cell by date string e.g. "3", "2"
  dateCell(date) {
    return $(`android=new UiSelector().text("${date}")`);
  }

  // Expense type option in dropdown list
  expenseTypeOption(expenseType) {
    return $(`//android.widget.TextView[@text='${expenseType}']`);
  }

  /* -------- Actions -------- */

  // Opens the new expense form (FAB)
  async clickApply() {
    await this.click(this.fabButton);
  }

  // Opens calendar date picker
  async openDatePicker() {
    await this.click(this.datePicker);
  }

  // Selects a date in the calendar dialog e.g. "3"
  async selectDate(date) {
    await this.click(this.dateCell(date));
  }

  // Confirms the date selection dialog
  async confirmDatePicker() {
    await this.click(this.datePickerOk);
  }

  // Opens expense type dropdown on a fresh form (first row)
  async openExpenseTypeDropdown() {
    await this.click(this.expenseTypeDropdown1);
  }

  // Opens expense type dropdown on the second row (multi-expense flow)
  async openExpenseTypeDropdown2() {
    await this.click(this.expenseTypeDropdown2);
  }

  // Selects an expense type by visible text from open dropdown
  async selectExpenseType(expenseType) {
    await this.click(this.expenseTypeOption(expenseType));
  }

  async enterAmount(amount) {
    await this.type(this.amountField, amount);
  }

  async enterReason(reason) {
    await this.type(this.reasonField, reason);
  }

  // Handles full gallery upload flow
  async uploadReceiptFromGallery() {
    await this.click(this.imageUploadButton);
    await this.click(this.chooseFromGallery);
    await this.click(this.firstGalleryImage);
    await this.click(this.imageAddButton);
  }

  // Clicks the Submit button on the expense form
  async submitExpense() {
    await this.click(this.submitButton);
  }

  // Confirms android native popup (button1 — used for both confirm & success dialogs)
  async confirmPopup() {
    await this.click(this.confirmPopupButton);
  }

  // Clicks "Add Another" on the submission dialog (multi-expense flow)
  async addAnother() {
    await this.click(this.addAnotherButton);
  }

  // Clicks final "Ok" after successful submission
  async confirmOk() {
    await this.click(this.okButton);
  }

  // Android hardware back → returns to dashboard
  //   async goBackToDashboard() {
  //     await driver.back();
  //   }

  async goBackToDashboard() {
    await browser.pause(1000); // let animation settle
    await driver.back();
    await $(
      '//android.widget.TextView[@text="My Attendance"]',
    ).waitForDisplayed({
      timeout: 10000,
    });
  }
}

export default new ApplyExpensePage();
