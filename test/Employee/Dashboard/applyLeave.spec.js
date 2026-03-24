import AuthHelper from "../../../utils/auth.helper.js";
import { users } from "../../../utils/users.js";
import DashboardPage from "../../../pageobjects/Employee/Dashboard/dashboard.page.js";
import ApplyLeavePage from "../../../pageobjects/Employee/Dashboard/applyLeave.page.js";
import LoginPage from "../../../pageobjects/login.page.js";

describe("Employee Apply Leave Flow", () => {
  before(async () => {
    await AuthHelper.loginAsEmployee(users.employee);
  });

  it("should open apply leave section", async () => {
    await DashboardPage.clickApplyLeave();
    await expect(ApplyLeavePage.applyLeaveScreenIdentifier).toBeDisplayed();
  });

  it("should apply leave successfully", async () => {
    await ApplyLeavePage.clickApply();
    await ApplyLeavePage.openCalendar();
    await ApplyLeavePage.selectDate("2026-03-10");
    await ApplyLeavePage.openCalendar();
    await ApplyLeavePage.selectLeaveType("UnPaid Leave");
    await ApplyLeavePage.enterReason("Need leave to relax");
    await ApplyLeavePage.submitLeave();
    await ApplyLeavePage.confirmPopup();
    await ApplyLeavePage.confirmPopup();

    await expect(ApplyLeavePage.applyLeaveScreenIdentifier).toBeDisplayed();
    await ApplyLeavePage.goBackToDashboard();
  });

  after(async () => {
    await AuthHelper.logoutEmployee();
    await expect(LoginPage.loginScreenIdentifier).toBeDisplayed();
  });
});
