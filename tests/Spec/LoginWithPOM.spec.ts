import { test,expect } from '../../tests/fixture';
import { LoginPage } from '../Pages/loginpage';
import jsonData from '../../test-data/UserData.json';
import tsData from '../../test-data/testUser.ts';
import paramData from '../../test-data/Parametrize.ts';

// Parse the JSON data into a JavaScript object
//const parseData = JSON.parse(JSON.stringify(jsonData));

  

    test('valid login', async ({ loginPage }) => {
        await loginPage.login(tsData.username, tsData.password);
        await expect(loginPage.dashboardHeader).toBeVisible();
    });

    paramData.forEach(({ username, password, type }) => {
        test(`invalid login for ${type}`, async ({ loginPage }) => {
            await loginPage.login(username, password);
            await expect(loginPage.invalidloginmessage).toBeVisible();
        });
    });

