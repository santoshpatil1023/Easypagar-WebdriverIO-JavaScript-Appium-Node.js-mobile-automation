class BasePage {
  async waitForDisplayed(element, timeout = 10000) {
    await element.waitForDisplayed({ timeout });
  }

  async hideKeyboardIfVisible() {
    try {
      // Android only
      if (driver.isAndroid) {
        await driver.hideKeyboard();
      }
    } catch (error) {
      // Keyboard not present → ignore
    }
  }

  async click(element, timeout = 10000) {
    await element.waitForDisplayed({ timeout });
    await element.click();
  }

  async type(element, value, timeout = 10000) {
    await element.waitForDisplayed({ timeout });
    await element.clearValue();
    await element.setValue(value);

    //Hide keyboard if visible (Android safe)
    await this.hideKeyboardIfVisible();
  }

  async isDisplayed(element, timeout = 15000) {
    try {
      await element.waitForDisplayed({ timeout });
      return true;
    } catch (error) {
      return false;
    }
  }

  async getText(element) {
    await this.waitForDisplayed(element);
    return element.getText();
  }
}

export default BasePage;
