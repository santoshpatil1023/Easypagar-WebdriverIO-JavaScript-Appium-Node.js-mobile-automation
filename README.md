# EasyPagar Mobile Automation

<p align="center">
  <strong>Comprehensive mobile test automation suite for the EasyPagar application</strong><br>
  Built with WebdriverIO, Appium, and Mocha
</p>

---

## 📋 Overview

This project contains automated test scripts for the **EasyPagar mobile application** using a **Page Object Model (POM)** architecture. The test suite provides comprehensive coverage for:

- ✅ **Authentication** - Login/logout for Employee and Admin roles
- ✅ **Attendance** - Check-in, check-out, and attendance history
- ✅ **Leave Management** - Apply for leaves with date selection
- ✅ **Expense Tracking** - Single and multiple expense submissions
- ✅ **Loan & Advance** - Apply for loans and salary advances
- ✅ **Messaging** - Internal communication system

---

## 🛠️ Tech Stack

| Tool | Version | Purpose |
|------|---------|---------|
| **WebdriverIO** | 9.23.3 | Test framework & WebDriver client |
| **Appium** | Service | Mobile app automation server |
| **Mocha** | via WDIO | Test runner & BDD framework |
| **Node.js** | 14+ | Runtime environment |
| **UiAutomator2** | - | Android automation driver |

---

## 📦 Prerequisites

Before setting up the project, ensure you have:

- **Node.js** v14 or higher
- **Java Development Kit (JDK)** 8 or higher (for Android testing)
- **Android SDK** with emulator or physical device connected
- **Appium** (installed globally or locally)
- **Git** for version control

### Android Device/Emulator

- Physical device with USB debugging enabled, **OR**
- Android Virtual Device (AVD) running Android 8.0+
- Device UDID/device name configured in `wdio.conf.js`

---

## 🚀 Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/easypagar-mobile-automation.git
cd easypagar-mobile-automation
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Install Global Appium (Optional but Recommended)

```bash
npm install -g appium
```

### 4. Configure Your Android Device

Update `wdio.conf.js` with your device details:

```javascript
capabilities: [
  {
    platformName: "Android",
    "appium:deviceName": "Your Device Name",
    "appium:udid": "YOUR_DEVICE_UDID",  // Get via: adb devices
    "appium:automationName": "UiAutomator2",
    "appium:app": "./apps/PortalV1(13-03-26).apk",  // APK path
    "appium:autoGrantPermissions": true,
  },
],
```

### 5. Place Test APK

Ensure the APK file is in the `./apps/` directory as specified in the config.

---

## 📁 Project Structure

```
easypagar-mobile-automation/
├── test/
│   ├── Employee/
│   │   ├── login.employee.test.js          # Login/logout test
│   │   └── Dashboard/
│   │       ├── userAttendance.spec.js      # Attendance check-in/out
│   │       ├── applyLeave.spec.js          # Leave application
│   │       ├── applyExpense.spec.js        # Expense submission
│   │       ├── Applyloanadvance.spec.js    # Loan/advance request
│   │       └── userMessages.spec.js        # Messaging
│   └── Admin/
│       └── login.admin.test.js             # Admin login/logout
│
├── pageobjects/
│   ├── base.page.js                        # Base page class
│   ├── login.page.js                       # Login page elements
│   ├── Employee/
│   │   ├── Dashboard/
│   │   │   ├── dashboard.page.js
│   │   │   ├── userAttendance.page.js
│   │   │   ├── applyLeave.page.js
│   │   │   ├── userApplyExpense.page.js
│   │   │   ├── Applyloanadvance.page.js
│   │   │   └── Messages.page.js
│   │   └── Sidebar/
│   │       └── sidebar.page.js
│   └── Admin/
│       ├── Dashboard/
│       │   └── dashboard.page.js
│       └── Sidebar/
│           └── sidebar.page.js
│
├── utils/
│   ├── auth.helper.js                      # Login/logout helpers
│   ├── users.js                            # Test user credentials
│   ├── mobile.utils.js                     # Gestures & mobile actions
│   ├── sidebar.utils.js                    # Sidebar scroll helpers
│   └── testdata.js                         # Test data repository
│
├── reports/
│   ├── allure-results/                     # Allure test results
│   └── screenshots/                        # Failure screenshots
│
├── wdio.conf.js                            # WebdriverIO configuration
├── package.json                            # Dependencies & scripts
└── README.md                               # This file
```

---

## 🧪 Running Tests

### Start Appium Server

```bash
appium --address 127.0.0.1 --port 4723
```

Or let WebdriverIO manage it automatically (configured in `wdio.conf.js`).

### Run All Tests

```bash
npm run wdio
```

### Run Specific Test Suites

```bash
# Employee tests
npx wdio run wdio.conf.js --suite employee

# Admin tests
npx wdio run wdio.conf.js --suite admin

# Login only
npx wdio run wdio.conf.js --suite employeeLogin

# Attendance tests
npx wdio run wdio.conf.js --suite attendance

# Leave application
npx wdio run wdio.conf.js --suite applyLeave

# Expense submission
npx wdio run wdio.conf.js --suite applyExpense

# Loan/Advance
npx wdio run wdio.conf.js --suite applyLoanAdvance

# Messages
npx wdio run wdio.conf.js --suite messages
```

### Run Single Test File

```bash
npx wdio run wdio.conf.js --spec test/Employee/Dashboard/userAttendance.spec.js
```

---

## 📊 Test Reports

### Generate Allure Report

Reports are automatically generated in `reports/allure-results/`. View them with:

```bash
allure serve reports/allure-results/
```

This opens an interactive HTML report with test history, trends, and failure details.

### Screenshots on Failure

Failed tests automatically capture screenshots in `reports/screenshots/`.

---

## 🔐 Test User Credentials

Credentials are stored in `utils/users.js`:

```javascript
export const users = {
  admin: {
    username: "6362401159",
    password: "678678"
  },
  employee: {
    username: "9999998882",
    password: "123456"
  }
};
```

**⚠️ Note:** Do not commit real credentials to version control. Use environment variables in production.

---

## 🏗️ Architecture & Best Practices

### Page Object Model (POM)

Each page/screen has a dedicated class in `pageobjects/`:

```javascript
// Example: userAttendance.page.js
class userAttendancePage extends BasePage {
  get checkInButton() {
    return $(`//android.widget.TextView[@text='Check In']`);
  }

  async checkIn() {
    await this.click(this.checkInButton);
    // ... additional steps
  }
}
```

### Base Page Class

All page objects inherit from `BasePage` which provides:

- `click()` - Click with wait
- `type()` - Type text with clear
- `isDisplayed()` - Element visibility check
- `hideKeyboardIfVisible()` - Android keyboard management

### Auth Helper

Centralized login/logout logic in `utils/auth.helper.js`:

```javascript
// Login as employee
await AuthHelper.loginAsEmployee(users.employee);

// Logout employee
await AuthHelper.logoutEmployee();
```

### Mobile Utils

Reusable mobile gestures:

- `scrollDown()` / `scrollUp()` - Page scroll
- `swipeInsideElement()` - Swipe within specific element
- `takeScreenshot()` - Save screenshot to file
- `back()` / `enter()` / `home()` - Android key commands

---

## 🐛 Troubleshooting

### Problem: "Connection refused" on port 4723

**Solution:** Start Appium server:
```bash
appium --address 127.0.0.1 --port 4723
```

### Problem: Device not found

**Solution:** Check device connection:
```bash
adb devices
```

Verify device name/UDID matches `wdio.conf.js`.

### Problem: Element not found errors

**Solution:**
1. Verify APK is loaded: Check `appium:app` path in config
2. Update locators: Use Appium Inspector to find current element XPath
3. Add explicit waits: Use `element.waitForDisplayed()`

### Problem: Tests timing out

**Solution:** Increase timeouts in `wdio.conf.js`:
```javascript
waitforTimeout: 15000,        // Increase from 10000
mochaOpts: {
  timeout: 90000             // Increase from 60000
}
```

### Problem: Keyboard interference

**Solution:** The `hideKeyboardIfVisible()` method is called after each input. For stubborn keyboards, use:
```javascript
await driver.hideKeyboard();
```

---

## 📋 Test Scenarios Covered

### Employee Module

#### Attendance
- ✅ Check-in with location and photo capture
- ✅ Check-out process
- ✅ View attendance history
- ✅ Handle location permission popups

#### Leave Management
- ✅ Apply leave with date range selection
- ✅ Select leave type (Paid/Unpaid)
- ✅ Add leave reason

#### Expense Tracking
- ✅ Submit single expense
- ✅ Submit multiple expenses on same date
- ✅ Upload receipt from gallery
- ✅ Select expense type (Fuel, Lunch, Auto, etc.)

#### Loan & Advance
- ✅ Apply for personal loan
- ✅ Apply for salary advance
- ✅ Enter loan amount and details

#### Messages
- ✅ View message inbox
- ✅ Open message thread
- ✅ Reply to messages
- ✅ Handle empty inbox gracefully

#### Authentication
- ✅ Employee login
- ✅ Admin login
- ✅ Logout for both roles
- ✅ Permission handling

---

## 💡 Tips & Tricks

### Debug a Single Test

```javascript
// Add .only to run single test
it.only("should check in successfully", async () => {
  // test code
});
```

### Increase Verbosity

```bash
DEBUG=true npm run wdio
```

Or set in `wdio.conf.js`:
```javascript
logLevel: "debug"
```

### Use Browser Pause for Debugging

```javascript
await browser.pause(5000); // Wait 5 seconds
```

This gives time to observe app behavior.

### Inspect Elements Real-Time

Use **Appium Inspector**:
```bash
npm install -g appium-inspector
```

Then connect to a running Appium server to find element locators.

---

## 🔄 CI/CD Integration

### GitHub Actions Example

Create `.github/workflows/tests.yml`:

```yaml
name: Mobile Tests

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '16'
      - run: npm install
      - run: npm run wdio
      - uses: actions/upload-artifact@v2
        if: always()
        with:
          name: allure-report
          path: reports/allure-results/
```

---

## 📚 Resources

- [WebdriverIO Docs](https://webdriver.io/)
- [Appium Documentation](http://appium.io/)
- [Appium Desired Capabilities](http://appium.io/docs/en/writing-running-appium/caps/)
- [UiAutomator2 Driver](https://github.com/appium/appium-uiautomator2-driver)
- [Mocha Testing Framework](https://mochajs.org/)
- [Allure Report](https://docs.qameta.io/allure/)

---

## 🤝 Contributing

1. Create a feature branch:
   ```bash
   git checkout -b feature/new-test-scenario
   ```

2. Write tests following the POM pattern

3. Ensure tests pass locally:
   ```bash
   npm run wdio
   ```

4. Commit with descriptive messages:
   ```bash
   git commit -m "feat: add expense receipt upload test"
   ```

5. Push and create a pull request:
   ```bash
   git push origin feature/new-test-scenario
   ```

---

## 📝 Test Naming Convention

- **Test files:** `*.spec.js` or `*.test.js`
- **Test suites:** Descriptive names matching feature (e.g., `userAttendance.spec.js`)
- **Test cases:** User-focused descriptions (e.g., "should apply leave successfully")
- **Page objects:** `{FeatureName}.page.js` (e.g., `applyLeave.page.js`)

---

## ⚖️ License

This project is licensed under the ISC License.

---

## 👤 Author

Developed by the EasyPagar QA Automation Team

---

## 📞 Support

For issues, questions, or suggestions:

1. Check the **Troubleshooting** section above
2. Review test logs in `reports/allure-results/`
3. Inspect element locators using Appium Inspector
4. Open an issue in the repository

---

**Last Updated:** March 24, 2026  
**WebdriverIO Version:** 9.23.3  
**Appium Version:** 2.x+
