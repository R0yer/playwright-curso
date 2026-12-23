
import { test, expect } from '../fixtures/Paginas';

test.describe('Carrito de compras', () => {

  // Agregar y quitar productos
  test('agregar y quitar un producto', async ({
    loginPage,
    inventarioPage
  }) => {

    // Iniciar sesión
    await loginPage.abrir();
    await loginPage.iniciarSesion(
      process.env.USUARIO!,
      process.env.CLAVE!
    );

    // Agregar producto
    const producto = 'Sauce Labs Backpack';

    await inventarioPage.agregarProducto(producto);
    await expect(inventarioPage.encabezado.contadorCarrito)
      .toHaveText('1');

    // Quitar producto
    await inventarioPage.quitarProducto(producto);
    await expect(inventarioPage.encabezado.contadorCarrito)
      .toBeHidden();
  });

  // Verificar productos del carrito
  test('el carrito muestra los productos agregados', async ({
    carritoConProducto
  }) => {

    await expect(carritoConProducto.items)
      .toHaveCount(1);

    await expect(carritoConProducto.items.first())
      .toContainText('Sauce Labs Backpack');
  });

  // Regresar al catálogo
  test('seguir comprando vuelve al catálogo', async ({
    loginPage,
    inventarioPage,
    carritoPage,
    page
  }) => {

    // Iniciar sesión
    await loginPage.abrir();
    await loginPage.iniciarSesion(
      process.env.USUARIO!,
      process.env.CLAVE!
    );

    // Ir al carrito
    await inventarioPage.encabezado.irAlCarrito();

    // Volver al catálogo
    await carritoPage.seguirComprando();

    await expect(page).toHaveURL(/inventory/);
  });

});
