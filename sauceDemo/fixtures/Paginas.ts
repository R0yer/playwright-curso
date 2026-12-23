import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventarioPage } from '../pages/InventoryPage';
import { CarritoPage } from '../pages/CarritoPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { FrutasPage } from '../pages/FrutasPage';

type Paginas = {
  loginPage: LoginPage;
  inventarioPage: InventarioPage;
  carritoPage: CarritoPage;
  checkoutPage: CheckoutPage;
  inventarioConSesion: InventarioPage;
  carritoConProducto: CarritoPage;
  frutasPage: FrutasPage;

};

export const test = base.extend<Paginas>({
  loginPage: async ({ page }, use) => { await use(new LoginPage(page)); },
  inventarioPage: async ({ page }, use) => { await use(new InventarioPage(page)); },
  carritoPage: async ({ page }, use) => { await use(new CarritoPage(page)); },
  checkoutPage: async ({ page }, use) => { await use(new CheckoutPage(page)); },
  frutasPage: async ({ page }, use) => {await use(new FrutasPage(page));
},


  /*inventarioConSesion: async ({ page }, use) => {
    // ANTES del test: iniciar sesión
    const login = new LoginPage(page);
    await login.abrir();
    await login.iniciarSesion(process.env.USUARIO!, process.env.CLAVE!);
    const inventario = new InventarioPage(page);

    await use(inventario); // aquí se ejecuta el test

    // DESPUÉS del test: vaciar el carrito
    await inventario.menu.reiniciarEstado();

  },*/

  inventarioConSesion: async ({ inventarioPage }, use) => {
  // ANTES: la sesión ya viene del storageState
  await inventarioPage.abrir(); 
  await use(inventarioPage);               // aquí se ejecuta el test
  // DESPUÉS: vaciar el carrito
  await inventarioPage.menu.reiniciarEstado();
},


  carritoConProducto: async ({ inventarioConSesion, carritoPage }, use) => {
    await inventarioConSesion.agregarProducto('Sauce Labs Backpack');
    await carritoPage.abrir();
    await use(carritoPage);
  },


});

export { expect } from '@playwright/test';
