import BasePage from "../../base.page.js";

class MessagesPage extends BasePage {
  /* -------- Locators -------- */

  // Page identifier
  get messagesScreenIdentifier() {
    return $(`//android.view.View[@text='Messages']`);
  }

  // Search bar — also used as reply input inside a message thread
  get searchBar() {
    return $(`//android.widget.EditText[@resource-id='text-input-outlined']`);
  }

  // First message card in the list
  get firstMessage() {
    return $(`(//android.view.ViewGroup[@resource-id='card'])[1]`);
  }

  // No Data Found label — shown when inbox is empty
  get noDataFoundLabel() {
    return $(`//android.widget.TextView[@text='No Data Found']`);
  }

  /* -------- State Checks -------- */

  async hasMessages() {
    return await this.firstMessage.isExisting();
  }

  async hasNoData() {
    return await this.noDataFoundLabel.isExisting();
  }

  // True when page is settled — either has messages or shows empty state
  async isInboxSettled() {
    return (await this.hasMessages()) || (await this.hasNoData());
  }

  /* -------- Actions -------- */

  // Clicks first message only if inbox has data — skips gracefully if empty
  async clickOnFirstMessage() {
    if (await this.hasNoData()) {
      console.log("📭 No messages found — 'No Data Found' displayed. Skipping message click.");
      return false; // signals to test that inbox was empty
    }

    if (await this.hasMessages()) {
      await this.click(this.firstMessage);
      return true; // signals to test that message was opened
    }

    throw new Error("❌ Neither messages nor 'No Data Found' displayed!");
  }

  // Clicks the reply input inside an open message thread
  async clickReplyInput() {
    await this.click(this.searchBar);
  }

  // Types message and sends via Enter (send button locator not stable in this app)
  async sendMessage(message) {
    await this.type(this.searchBar, message);
    await driver.pressKeyCode(66); // Enter key — most reliable send trigger
    console.log(`📨 Message sent: "${message}"`);
  }

  // Android hardware back — exits message thread back to inbox
  async goBackToInbox() {
    await driver.back();
    await browser.pause(800);
  }

  // Android hardware back — exits inbox back to dashboard
  async goBackToDashboard() {
    await driver.back();
    await browser.pause(800);
  }
}

export default new MessagesPage();