import {expect, test} from '@playwright/test';

test ('Visual comparison test @test', async ({page}) => {
    await page.goto('https://wathiqaty-insurer-website-dev.dafa.dev/');
    await expect(page).toHaveScreenshot()
})