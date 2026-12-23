import * as fs from 'fs';
import * as path from 'path';
import { test, expect } from '@playwright/test';
import { faker } from '@faker-js/faker';


test.describe('Ejercicio Sesión 5', () => {



    const ruta = path.join(__dirname, 'data', 'checkout.json');
    const casosJson = JSON.parse(fs.readFileSync(ruta, 'utf-8'));

    test.beforeEach(async ({ page }) => {
        await page.goto('/');
        await page.getByPlaceholder('Username').fill(process.env.USUARIO!);
        await page.getByPlaceholder('Password').fill(process.env.CLAVE!);
        await page.getByRole('button', { name: 'Login' }).click();
    });

    for (const caso of casosJson) {
        test(`test caso ${caso.caso}`, async ({ page }) => {
            await page.goto('/checkout-step-one.html');
            await page.locator('#first-name').fill(caso.firstName);
            await page.locator('#last-name').fill(caso.lastName);
            await page.locator('#postal-code').fill(caso.postalCode);
            await page.getByRole('button', { name: 'Continue' }).click();
            await expect(page.locator('div.error-message-container.error')).toHaveText(caso.error);
        });
    }

    test(`test con datos aleatorios`, async ({ page }) => {
        const firstName = faker.person.firstName();
        const lastName = faker.person.lastName();
        const postalCode = faker.location.zipCode();
        await page.goto('/checkout-step-one.html');
        console.log('Nombre aleatorio: ' + firstName);
        console.log('Apellido aleatorio: ' + lastName);
        console.log('Código postal aleatorio: ' + postalCode);


        await page.locator('#first-name').fill(firstName);
        await page.locator('#last-name').fill(lastName);
        await page.locator('#postal-code').fill(postalCode);
        await page.getByRole('button', { name: 'Continue' }).click();
        await expect(page.url()).toContain('/checkout-step-two.html');

    });

});