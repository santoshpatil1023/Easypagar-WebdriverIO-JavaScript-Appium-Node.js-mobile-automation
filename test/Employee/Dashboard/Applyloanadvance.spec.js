import AuthHelper from "../../../utils/auth.helper.js";
import { users } from "../../../utils/users.js";
import DashboardPage from "../../../pageobjects/Employee/Dashboard/dashboard.page.js";
import ApplyLoanAdvancePage from "../../../pageobjects/Employee/Dashboard/Applyloanadvance.page";
import LoginPage from "../../../pageobjects/login.page.js";

describe("Employee Apply Loan/Advance Flow", () => {
  before(async () => {
    await AuthHelper.loginAsEmployee(users.employee);
  });

  // ── 1. Navigate to Loan/Advance page ─────────────────────────────────────
  it("should open apply loan/advance section", async () => {
    await DashboardPage.clickApplyLoanAdvance();
    await expect(ApplyLoanAdvancePage.applyLoanAdvanceScreenIdentifier).toBeDisplayed();
  });

  // ── 2. Apply a Loan ───────────────────────────────────────────────────────
  it("should apply a personal loan successfully", async () => {
    await ApplyLoanAdvancePage.clickApply();
    await expect(ApplyLoanAdvancePage.applyLoanAdvanceScreenIdentifier).toBeDisplayed();

    await ApplyLoanAdvancePage.openLoanTypeDropdown();
    await ApplyLoanAdvancePage.selectLoanType("Loan");
    await ApplyLoanAdvancePage.enterAmount("50000");
    await ApplyLoanAdvancePage.enterDetails("Home renovation");
    await ApplyLoanAdvancePage.submitLoanAdvance();

    await expect(ApplyLoanAdvancePage.loanAppliedMessage).toBeDisplayed();

    await ApplyLoanAdvancePage.confirmOk();
    console.log("✅ Loan applied successfully.");
  });

  // ── 3. Apply an Advance ───────────────────────────────────────────────────
  it("should apply an advance successfully", async () => {
    await ApplyLoanAdvancePage.clickApply();
    await expect(ApplyLoanAdvancePage.applyLoanAdvanceScreenIdentifier).toBeDisplayed();

    await ApplyLoanAdvancePage.openLoanTypeDropdown();
    await ApplyLoanAdvancePage.selectLoanType("Advance");
    await ApplyLoanAdvancePage.enterAmount("15000");
    await ApplyLoanAdvancePage.enterDetails("Emergency Situation need Advance of 15000");
    await ApplyLoanAdvancePage.submitLoanAdvance();

    await expect(ApplyLoanAdvancePage.advanceAppliedMessage).toBeDisplayed();

    await ApplyLoanAdvancePage.confirmOk();
    console.log("✅ Advance applied successfully.");
  });

  after(async () => {
    await expect(ApplyLoanAdvancePage.applyLoanAdvanceScreenIdentifier).toBeDisplayed();
    await ApplyLoanAdvancePage.goBackToDashboard();
    await AuthHelper.logoutEmployee();
    await expect(LoginPage.loginScreenIdentifier).toBeDisplayed();
  });
});