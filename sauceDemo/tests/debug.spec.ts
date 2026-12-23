/* import { test, expect } from '../fixtures/Paginas';
import { ENDPOINTS } from '../api/endpoint';

// Ejercicio de debug: estos 4 tests fallan. Encuentren por qué y corríjanlos.

test.describe('Debug', () => {

    test('agregar la mochila al carrito', async ({ inventarioConSesion }) => {
        //await inventarioConSesion.page.pause();
        await inventarioConSesion.page.getByRole('button', { name: 'Add to cart' }).click();
        await expect(inventarioConSesion.encabezado.contadorCarrito).toHaveText('1');
    });

    test('el precio de la mochila es correcto', async ({ inventarioConSesion }) => {
        const mochila = inventarioConSesion.productos.filter({ hasText: 'Sauce Labs Backpack' });
        const precio = await mochila.locator('.inventory_item_price').textContent();
        await expect(mochila.locator('.inventory_item_price')).toHaveText('$29.90');
    });

    test('el carrito muestra el producto agregado', async ({ carritoPage }) => {
        await carritoPage.abrir();
        await expect(carritoPage.items).toHaveCount(1);
    });

    test('las frutas cargan', async ({ page, frutasPage }) => {
        await page.route(ENDPOINTS.frutas, async (route) => {
            await new Promise((r) => setTimeout(r, Math.random() * 8000));   // el servidor de pruebas es lento
            await route.continue();
        });
        await frutasPage.abrir();
        await expect(frutasPage.fruta('Strawberry')).toBeVisible();
    });
});
 */