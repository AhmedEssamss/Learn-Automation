import {test as base, expect} from '@playwright/test';
import { LoginPage } from './Pages/loginpage';

 type TestFixtures = {
loginPage: LoginPage
};

export const test = base.extend<TestFixtures>({
    loginPage: async ({ page }, use) => {
        const loginPage = new LoginPage(page);  
        await loginPage.navigateToLoginPage();
        await use(loginPage);
    },
});
export { expect } from '@playwright/test';