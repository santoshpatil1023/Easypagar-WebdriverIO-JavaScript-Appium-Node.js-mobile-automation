import AuthHelper from "../../../utils/auth.helper.js";
import { users } from "../../../utils/users.js";
import DashboardPage from "../../../pageobjects/Employee/Dashboard/dashboard.page.js";
import ApplyExpensePage from "../../../pageobjects/Employee/Dashboard/userApplyExpense.page.js";
import LoginPage from "../../../pageobjects/login.page.js";

describe("Employee Apply Expense Flow", () => {
  before(async () => {
    await AuthHelper.loginAsEmployee(users.employee);
  });

  // ── 1. Navigate to Expense page ───────────────────────────────────────────
  it("should open apply expense section", async () => {
    await DashboardPage.clickApplyExpense();
    await expect(ApplyExpensePage.applyExpenseScreenIdentifier).toBeDisplayed();
  });

  // ── 2. Single expense (Fuel) ──────────────────────────────────────────────
  it("should apply a single fuel expense successfully", async () => {
    await ApplyExpensePage.clickApply();
    await ApplyExpensePage.openDatePicker();
    await ApplyExpensePage.selectDate("3");
    await ApplyExpensePage.confirmDatePicker();
    await ApplyExpensePage.openExpenseTypeDropdown();
    await ApplyExpensePage.selectExpenseType("Fuel Expense");
    await ApplyExpensePage.enterAmount("345");
    await ApplyExpensePage.enterReason("Fuel Expense");
    await ApplyExpensePage.uploadReceiptFromGallery();
    await ApplyExpensePage.submitExpense();
    await ApplyExpensePage.confirmPopup();
    await ApplyExpensePage.confirmOk();

    await expect(ApplyExpensePage.applyExpenseScreenIdentifier).toBeDisplayed();
  });

  // ── 3. Multiple expenses on same date ─────────────────────────────────────
  it("should apply multiple expenses on the same date", async () => {
    // — First expense: Lunch Bill → Add Another
    await ApplyExpensePage.clickApply();
    await ApplyExpensePage.openDatePicker();
    await ApplyExpensePage.selectDate("2");
    await ApplyExpensePage.confirmDatePicker();
    await ApplyExpensePage.openExpenseTypeDropdown();
    await ApplyExpensePage.selectExpenseType("Lunch Bill");
    await ApplyExpensePage.enterAmount("345");
    await ApplyExpensePage.enterReason("Lunch Expense");
    await ApplyExpensePage.uploadReceiptFromGallery();
    await ApplyExpensePage.submitExpense();
    await ApplyExpensePage.addAnother();

    // await expect(ApplyExpensePage.addedExpensesLabel).toBeDisplayed();

    // — Second expense: Auto Expense → Final confirm
    await ApplyExpensePage.openExpenseTypeDropdown2();
    await ApplyExpensePage.selectExpenseType("Auto Expense");
    await ApplyExpensePage.enterAmount("345");
    await ApplyExpensePage.enterReason("Auto Expense");
    await ApplyExpensePage.uploadReceiptFromGallery();
    await ApplyExpensePage.submitExpense();
    await ApplyExpensePage.confirmPopup();
    await ApplyExpensePage.confirmOk();

    // await ApplyExpensePage.goBackToDashboard();
  });

  it("back to dashboard", async () => {
    await ApplyExpensePage.goBackToDashboard();
    await expect(DashboardPage.dashboardIdentifierEmp).toBeDisplayed();
  });

  after(async () => {
    await AuthHelper.logoutEmployee();
    await expect(LoginPage.loginScreenIdentifier).toBeDisplayed();
  });
});
