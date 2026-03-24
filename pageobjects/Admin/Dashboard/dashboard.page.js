import BasePage from "../../base.page.js";
class DashboardPage extends BasePage {

  get dashboardIdentifierAdmin() {
    return $(`//android.widget.TextView[@text='My Employee']`);
  }

  async waitForDashboardAdmin() {
    await this.dashboardIdentifierAdmin.waitForDisplayed({ timeout: 15000 });
  }

  get sidebarMenuButton() {
    return $(`//android.widget.TextView[@text="󰚈"]`);
  }

  async openSidebarMenu() {
    await this.sidebarMenuButton.click();
  }

  async clickMyAttendance() {
    await this.click(
      $(
        `//android.widget.ScrollView/android.view.ViewGroup/android.view.ViewGroup[2]/android.view.ViewGroup`,
      ),
    );
  }
}

export default new DashboardPage();
