import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { ApiUtils } from '../utils/ApiUtils';

type MyFixtures = {
    loginPage: LoginPage;
    apiUtils: ApiUtils;
};

export const test = base.extend<MyFixtures>({
    loginPage: async ({ page }, use) => {
        const login = new LoginPage(page);
        await use(login);
    },
    apiUtils: async ({ request }, use) => {
    const api = new ApiUtils(request);
    await use(api);
},
});
export { expect } from '@playwright/test';