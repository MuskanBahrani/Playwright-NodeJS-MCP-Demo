import { test, expect } from '../../fixtures/base.js';
import { LoginPage } from '../../pages/LoginPage.js';
import users from '../data/users.json';

test.describe('SauceDemo login', () => {
    test('standard_user logs in and sees inventory @smoke @critical', async ({ page }) => {
        const login = new LoginPage(page);

        const inventory = await test.step('Log in with standard user credentials', async () => {
            await login.goto();
            return login.loginAs(users.standard);
        });

        await expect(inventory.sortProductsControl).toBeVisible();
        await expect(page).toHaveURL(/\/inventory\.html$/);
    });
});
