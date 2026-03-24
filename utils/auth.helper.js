import LoginPage from "../pageobjects/login.page.js";
import SidebarPageEmployee from "../pageobjects/Employee/Sidebar/sidebar.page.js";
import DashboardPageEmployee from "../pageobjects/Employee/Dashboard/dashboard.page.js";

import SidebarPageAdmin from "../pageobjects/Admin/Sidebar/sidebar.page.js";
import DashboardPageAdmin from "../pageobjects/Admin/Dashboard/dashboard.page.js";

class AuthHelper {
  async loginAsEmployee(user) {
    await LoginPage.login(user.username, user.password);
    await DashboardPageEmployee.waitForDashboardEmp();
  }

  async logoutEmployee() {
    await DashboardPageEmployee.openSidebarMenu();
    await SidebarPageEmployee.logoutEmployee();
    await LoginPage.waitForLoginScreen();
  }

  async loginAsAdmin(admin) {
    await LoginPage.login(admin.username, admin.password);
    await DashboardPageAdmin.waitForDashboardAdmin();
  }

  async logoutAdmin() {
    await DashboardPageAdmin.openSidebarMenu();
    await SidebarPageAdmin.logoutAdmin();
    await LoginPage.waitForLoginScreen();
  }
}

export default new AuthHelper();