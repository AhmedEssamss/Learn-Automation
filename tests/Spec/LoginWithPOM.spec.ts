import { test,expect } from '../../tests/fixture';
import { LoginPage } from '../Pages/loginpage';
import jsonData from '../../test-data/UserData.json';
import tsData from '../../test-data/testUser.ts';
import paramData from '../../test-data/Parametrize.ts';

// Parse the JSON data into a JavaScript object
//const parseData = JSON.parse(JSON.stringify(jsonData));
let loginPage: LoginPage;

<<<<<<< HEAD
  

    test('valid login', async ({ loginPage }) => {
=======
test.beforeAll(' before all tests', async () => {
    console.log("Before all tests");
})

test.afterAll(' after all tests', async () => {
    console.log("After all tests");
})

test.afterEach(' after each test', async ({ }, testInfo) => {
    console.log(`After each test : ${testInfo.title}`);
})

test.beforeEach(async ({ page }, testInfo) => {
    console.log(`Before each test : ${testInfo.title}`);
    loginPage = new LoginPage(page);
    await loginPage.navigateToLoginPage();
});
test.describe('Login page', () => {

    test('valid login ', {
        tag :'@valid',
         annotation: {
    type: 'validation',
    description: 'This test case validates the login functionality with valid credentials.',
  },
    },async ({ page }) => {
>>>>>>> be77dfd6af7bc7c425de4a4ad78c5dd4523247d8
        await loginPage.login(tsData.username, tsData.password);
        await expect(loginPage.dashboardHeader).toBeVisible();
    });

<<<<<<< HEAD
    paramData.forEach(({ username, password, type }) => {
        test(`invalid login for ${type}`, async ({ loginPage }) => {
=======
    paramData.forEach(({ username, password, 
        type }) => {
        test(`invalid login for ${type}`, {
            tag : '@invalid'
        },async ({ page }) => {
>>>>>>> be77dfd6af7bc7c425de4a4ad78c5dd4523247d8
            await loginPage.login(username, password);
            await expect(loginPage.invalidloginmessage).toBeVisible();
        });
    });

