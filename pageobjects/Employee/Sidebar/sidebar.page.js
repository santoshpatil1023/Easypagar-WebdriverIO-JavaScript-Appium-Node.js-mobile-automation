import BasePage from "../../base.page.js";
import MobileUtils from "../../../utils/mobile.utils.js";

class SidebarPage extends BasePage {
  get logoutOption() {
    return $(`//android.widget.TextView[@text='Log Out']`);
  }

  get confirmYesButton() {
    return $(`//android.widget.Button[@resource-id="android:id/button1"]`);
  }
  get sidebarContainer() {
    return $(
      `android=new UiSelector().className("android.view.ViewGroup").instance(70)`,
    );
  }

  /* ---------- Actions ---------- */

  async scrollToLogout(maxScrolls = 4) {
    // 1️⃣ FIRST → SCROLL UP
    for (let i = 0; i < maxScrolls; i++) {
      if (await this.logoutOption.isExisting()) {
        return;
      }
      console.log(`🔼 Scrolling UP (${i + 1})`);
      await MobileUtils.swipeInsideElement(this.sidebarContainer, "up");
    }

    // 2️⃣ FALLBACK → SCROLL DOWN
    for (let i = 0; i < maxScrolls; i++) {
      if (await this.logoutOption.isExisting()) {
        return;
      }
      console.log(`🔽 Scrolling DOWN (${i + 1})`);
      await MobileUtils.swipeInsideElement(this.sidebarContainer, "down");
    }

    // 3️⃣ FAIL HARD (correct behavior)
    throw new Error("❌ Logout option not found after scrolling UP and DOWN");
  }

  async selectLogoutOption() {
    console.log("🔍 Searching Logout option");

    if (!(await this.logoutOption.isExisting())) {
      await this.scrollToLogout();
    }

    await this.logoutOption.waitForDisplayed({ timeout: 5000 });
    await this.logoutOption.click();

    console.log("✅ Logout clicked");
  }

  async confirmLogout() {
    if (await this.confirmYesButton.isDisplayed()) {
      await this.confirmYesButton.click();
    }
  }

  async logoutEmployee() {
    await this.selectLogoutOption();
    await this.confirmLogout();
  }
}

export default new SidebarPage();
