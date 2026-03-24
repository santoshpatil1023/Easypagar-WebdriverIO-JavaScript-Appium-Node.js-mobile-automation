class SidebarUtils {

  async scrollDown() {
    const sidebar = await $(
      'android=new UiSelector().className("android.view.ViewGroup").instance(85)'
    );

    await driver.executeScript('mobile: swipeGesture', {
      elementId: sidebar.elementId,
      direction: 'down',
      percent: 0.7
    });
  }

  async scrollUp() {
    const sidebar = await $(
      'android=new UiSelector().className("android.view.ViewGroup").instance(85)'
    );

    await driver.executeScript('mobile: swipeGesture', {
      elementId: sidebar.elementId,
      direction: 'up',
      percent: 0.7
    });
  }

}

export default new SidebarUtils();
