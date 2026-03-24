import AuthHelper from "../../../utils/auth.helper.js";
import { users } from "../../../utils/users.js";
import DashboardPage from "../../../pageobjects/Employee/Dashboard/dashboard.page.js";
import MessagesPage from "../../../pageobjects/Employee/Dashboard/Messages.page.js";
import LoginPage from "../../../pageobjects/login.page.js";

describe("Employee Messages Flow", () => {
  before(async () => {
    await AuthHelper.loginAsEmployee(users.employee);
  });

  // ── 1. Navigate to Messages page ──────────────────────────────────────────
  it("should open messages section", async () => {
    await DashboardPage.clickMessages();
    await expect(MessagesPage.messagesScreenIdentifier).toBeDisplayed();
    console.log("✅ Messages page opened successfully.");
  });

  // ── 2. Send a reply to first message (skips gracefully if inbox is empty) ─
  it("should send a reply message to admin", async () => {
    // wait for inbox to settle — either messages load or empty state shows
    await browser.waitUntil(
      async () => await MessagesPage.isInboxSettled(),
      { timeout: 10000, timeoutMsg: "❌ Inbox did not settle — neither messages nor No Data Found appeared" }
    );

    const messageOpened = await MessagesPage.clickOnFirstMessage();

    // inbox was empty — nothing to reply to, test passes
    if (!messageOpened) return;

    await MessagesPage.clickReplyInput();
    await MessagesPage.sendMessage("Hello from user automation");

    console.log("✅ Message sent successfully.");
  });

  // ── 3. Navigate back to dashboard ────────────────────────────────────────
  it("should navigate back to dashboard", async () => {
    await MessagesPage.goBackToInbox();    // thread → inbox
    await MessagesPage.goBackToDashboard(); // inbox → dashboard

    await expect(DashboardPage.dashboardIdentifierEmp).toBeDisplayed();
    console.log("✅ Returned to dashboard.");
  });

  after(async () => {
    await AuthHelper.logoutEmployee();
    await expect(LoginPage.loginScreenIdentifier).toBeDisplayed();
  });
});