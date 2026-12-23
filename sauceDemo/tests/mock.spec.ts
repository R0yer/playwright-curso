import { test, expect } from "../fixtures/Paginas";
import { ENDPOINTS } from "../api/endpoint";
//! quitar
/*
test('la pantalla muestra lo que responde la API (respuesta simulada)', async ({ page, frutasPage }) => {

    await page.route(ENDPOINTS.frutas, async (route) => {
        await route.fulfill({ json: [{ name: 'Fruta QA', id: 1 }] });
    });

    await frutasPage.abrir();
    await expect(frutasPage.fruta('Fruta QA')).toBeVisible();
    await expect(frutasPage.fruta('Strawberry')).toHaveCount(0);

});


test('la pantalla muestra lo que responde la API (respuesta simulada) vacio', async ({ page, frutasPage }) => {

    await page.route(ENDPOINTS.frutas, async (route) => {
        await route.fulfill({ json: [] });
    });

    await frutasPage.abrir();
    await expect(frutasPage.fruta('Fruta QA')).not.toBeVisible();
    await expect(frutasPage.fruta('Strawberry')).toHaveCount(0);

});

test('agregar un dato a la respuesta real', async ({ page, frutasPage }) => {
    await page.route(ENDPOINTS.frutas, async (route) => {
        const respuesta = await route.fetch();          // la respuesta real del servidor
        const json = await respuesta.json();
        json.push({ name: 'Fruta QA Fruta QA Fruta QA Fruta QA', id: 100 });       // se le agrega una fruta
        await route.fulfill({ response: respuesta, json });

    });

    await frutasPage.abrir();
    await expect(frutasPage.fruta('Strawberry')).toBeVisible();
    await expect(frutasPage.fruta('Fruta QA')).toBeVisible();

});



test('si la API falla, la lista no aparece', async ({ page, frutasPage }) => {

    await page.route(ENDPOINTS.frutas, async (route) => {
        await route.fulfill({ status: 500, body: 'Error interno' });

    });
    await frutasPage.abrir();
    await expect(frutasPage.fruta('Strawberry')).toHaveCount(0);

}); 

test('una API lenta no rompe el test', async ({ page, frutasPage }) => {
    await page.route(ENDPOINTS.frutas, async (route) => {
        await new Promise((r) => setTimeout(r, 3000));  // 3 segundos de demora
        await route.continue();
    });
    await frutasPage.abrir();
    await expect(frutasPage.fruta('Strawberry')).toBeVisible();   // espera sola hasta 5 s

});*/

test('Mostrar 3 frutas (respuesta simulada)', async ({ page, frutasPage }) => {

    let arreglofrutas = [
        { name: 'Mango', id: 1 },
        { name: 'Papaya', id: 2 },
        { name: 'Maracuyá', id: 3 }
    ];

    await page.route(ENDPOINTS.frutas, async (route) => {
        await route.fulfill({ json: arreglofrutas });
    });

    await frutasPage.abrir();
    await expect(frutasPage.fruta('Mango')).toBeVisible();
    await expect(frutasPage.fruta('Papaya')).toBeVisible();
    await expect(frutasPage.fruta('Maracuyá')).toBeVisible();

});


test('Quitar un dato a la respuesta real', async ({ page, frutasPage }) => {

    await page.route(ENDPOINTS.frutas, async (route) => {
        const response = await route.fetch();
        const json = await response.json();
        console.log('JSON original:', json);
        await route.fulfill({
            json: json.filter((fruta: { name: string }) =>
                fruta.name !== 'Strawberry'
            )
        });
    });

    await frutasPage.abrir();
    await expect(frutasPage.fruta('Apple')).toBeVisible();
    await expect(frutasPage.fruta('Strawberry')).not.toBeVisible();

});