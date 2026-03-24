import AuthHelper from '../../utils/auth.helper.js';
import { users } from '../../utils/users.js';

describe('Login - Logout Flow', () => {

  it('Admin should login and logout successfully', async () => {
    await AuthHelper.loginAsAdmin(users.admin);
    await AuthHelper.logoutAdmin();
  });

});

// C:\Users\HP\Desktop\easypagar-mobile-automation\apps\EasyPagarV1(28-02-26).apk