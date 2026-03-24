import AuthHelper from "../../utils/auth.helper.js";
import { users } from "../../utils/users.js";

describe("Login - Logout Flow", () => {
  it("Employee should login and logout successfully", async () => {
    await AuthHelper.loginAsEmployee(users.employee);
    await AuthHelper.logoutEmployee();
  });
});
