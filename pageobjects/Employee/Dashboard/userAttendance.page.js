import BasePage from "../../base.page.js";
import MobileUtils from "../../../utils/mobile.utils.js";

class userAttendancePage extends BasePage {
  /* -------- Locators -------- */

  get myAttendanceMenu() {
    return $(
      `//android.widget.ScrollView/android.view.ViewGroup/android.view.ViewGroup[2]/android.view.ViewGroup`,
    );
  }

  get locationPopupAllowBtn() {
    return $(`//android.widget.Button[@resource-id='android:id/button1']`);
  }

  get checkInButton() {
    return $(`//android.widget.TextView[@text='Check In']`);
  }

  get checkOutButton() {
    return $(`//android.widget.TextView[@text='Check Out']`);
  }

  get takePhotoButton() {
    return $(
      `//android.widget.FrameLayout[@resource-id="android:id/content"]/android.widget.FrameLayout/android.view.ViewGroup/android.view.ViewGroup/android.view.ViewGroup/android.view.ViewGroup[12]/android.view.ViewGroup/android.view.ViewGroup/android.view.ViewGroup/android.view.ViewGroup/android.view.ViewGroup/android.view.ViewGroup/android.view.ViewGroup/android.view.ViewGroup/android.view.ViewGroup/android.view.ViewGroup/android.view.ViewGroup/android.view.ViewGroup/android.view.ViewGroup/android.view.ViewGroup/android.view.ViewGroup/android.view.ViewGroup/android.view.ViewGroup/android.view.ViewGroup[2]/android.view.ViewGroup`,
    );
  }

  get confirmPhotoButton() {
    return $(`//android.view.ViewGroup[@content-desc=""]`);
  }

  get confirmPopupYes() {
    return $(`//android.view.ViewGroup[@content-desc="Ok"]`);
  }

  get alreadyCheckedInText() {
    return $(`//android.widget.TextView[@text='Check Out']`);
  }

  get attendanceDetailsButton() {
    return $(`//android.widget.TextView[@text='Attendance Details']`);
  }

  get attendanceDetailsPage() {
    return $(`//android.view.View[@text="Attendance Details"]`);
  }

  async waitForAttendanceDetailsPage() {
    await this.attendanceDetailsPage.waitForDisplayed({ timeout: 15000 });
  }

  get attendancePage() {
    return $(`//android.widget.TextView[@text="Date And Time"]`);
  }

  async waitForAttendancePage() {
    await this.attendancePage.waitForDisplayed({ timeout: 15000 });
  }
  /* -------- Actions -------- */

  async openAttendance() {
    await this.click(this.myAttendanceMenu);
    await this.handleLocationPopup();
  }

  async handleLocationPopup() {
    if (await this.locationPopupAllowBtn.isDisplayed()) {
      await this.click(this.locationPopupAllowBtn);
    }
  }

  async isCheckInVisible() {
    return await this.isDisplayed(this.checkInButton);
  }

  async checkIn() {
    await this.isCheckInVisible();
    await this.waitForDisplayed(this.checkInButton, 15000);
    await this.click(this.checkInButton, 15000);
    await this.takeAndConfirmPhoto();
    // await this.confirmOKAction();
  }

  async isCheckOutVisible() {
    return await this.isDisplayed(this.checkOutButton);
  }

  async checkOut() {
    await this.isCheckOutVisible();
    await this.waitForDisplayed(this.checkOutButton, 15000);
    await this.click(this.checkOutButton, 15000);
    await this.takeAndConfirmPhoto();
    // await this.confirmAction();
  }

  async takeAndConfirmPhoto() {
    await this.click(this.takePhotoButton, 15000);
    await this.click(this.confirmPhotoButton, 15000);
  }

  async confirmAOKction() {
    await this.waitForDisplayed(this.confirmPopupYes, 25000);
    await this.click(this.confirmPopupYes, 25000);
  }

  async openAttendanceDetails() {
    await this.click(this.attendanceDetailsButton);
  }

  async goBackToDashboard() {
    await driver.back();
  }
}

export default new userAttendancePage();
