class MobileUtils {
  /* -------- Android Keys -------- */

  async back() {
    await driver.pressKeyCode(4);
  }

  async enter() {
    await driver.pressKeyCode(66);
  }

  async home() {
    await driver.pressKeyCode(3);
  }

  async recentApps() {
    await driver.pressKeyCode(187);
  }

  /* -------- Screenshot -------- */

  async takeScreenshot(name) {
    const screenshot = await browser.takeScreenshot();
    const fs = await import("fs");
    fs.writeFileSync(`./reports/screenshots/${name}.png`, screenshot, "base64");
  }

  /* -------- Scroll / Gesture -------- */

  async scrollDown() {
    await driver.executeScript("mobile: scrollGesture", {
      left: 100,
      top: 400,
      width: 500,
      height: 900,
      direction: "down",
      percent: 0.75,
    });
  }

  async scrollUp() {
    await driver.executeScript("mobile: scrollGesture", {
      left: 100,
      top: 1200,
      width: 500,
      height: 800,
      direction: "up",
      percent: 0.75,
    });
  }

  async scrollInsideElement(element, direction = "down", percent = 0.7) {
    const elementId = element.elementId;

    await driver.executeScript("mobile: swipeGesture", [
      {
        elementId: elementId,
        direction: direction,
        percent: percent,
      },
    ]);

    await browser.pause(500);
  }

  async swipeInsideElement1(element, direction = "up", percent = 0.7) {
    await driver.executeScript("mobile: swipeGesture", [
      {
        elementId: element.elementId,
        direction,
        percent,
      },
    ]);

    await browser.pause(500);
  }

  async swipeInsideElement(element, direction = "up", percent = 0.7) {
    const elementId = await element.elementId; // ✅ ensure string

    await driver.execute("mobile: swipeGesture", {
      elementId: elementId,
      direction,
      percent,
    });

    await browser.pause(500);
  }
}
export default new MobileUtils();
