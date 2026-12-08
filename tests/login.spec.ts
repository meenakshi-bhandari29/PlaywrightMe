
import { test, expect } from '../fixtures/test-fixtures';
import { loginTestData } from '../test-data/LoginData';
import { CommonUtils } from '../utils/commonUtils';

for (const data of loginTestData) {
 test(`Login test - ${data.scenario}`, async ({ page, loginPage }) => {
       

        await loginPage.navigate();
        console.log('Test execution time:', CommonUtils.getCurrentDateTime());
console.log('Test ID:', CommonUtils.getTimestamp());
        await loginPage.login(data.username, data.password);

        if (data.expectedMessage === 'Secure Area') {
            await expect(page.locator('h2')).toHaveText(data.expectedMessage);
        } else {
            await expect(page.locator('#flash')).toContainText(data.expectedMessage);
        }
    });
}
