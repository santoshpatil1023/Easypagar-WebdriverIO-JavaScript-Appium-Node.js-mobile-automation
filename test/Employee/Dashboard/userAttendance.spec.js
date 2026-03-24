import AuthHelper from "../../../utils/auth.helper.js";
import { users } from "../../../utils/users.js";
import DashboardPage from "../../../pageobjects/Employee/Dashboard/dashboard.page.js";
import AttendancePage from "../../../pageobjects/Employee/Dashboard/userAttendance.page.js";

describe("User Attendance Flow", () => {
  before(async () => {
    await AuthHelper.loginAsEmployee(users.employee);
  });

  it("should open attendance section", async () => {
    await DashboardPage.clickMyAttendance();
    await AttendancePage.handleLocationPopup();

    await expect(AttendancePage.checkInButton).toBeDisplayed();
  });

  it("should perform check-in", async () => {
    await AttendancePage.checkIn();
    await AttendancePage.confirmAOKction();
  });

  it("should show already checked-in state", async () => {
    await DashboardPage.clickMyAttendance();
    await expect(AttendancePage.alreadyCheckedInText).toBeDisplayed();
  });

  it("should perform check-out", async () => {
    await AttendancePage.checkOut();
    await AttendancePage.confirmAOKction();
  });

  it("should verify attendance record", async () => {
    await DashboardPage.clickMyAttendance();
    await AttendancePage.openAttendanceDetails();
    await expect(AttendancePage.attendanceDetailsPage).toBeDisplayed();
    await AttendancePage.goBackToDashboard();
    await expect(AttendancePage.attendancePage).toBeDisplayed();
  });

  it(`confirm dashboard is visible after going back from attendance details`, async () => {
    await AttendancePage.goBackToDashboard();
    await expect(DashboardPage.dashboardIdentifierEmp).toBeDisplayed();
  });

  after(async () => {
    await AuthHelper.logoutEmployee();
  });
});
