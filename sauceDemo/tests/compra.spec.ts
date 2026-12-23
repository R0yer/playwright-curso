
import { test, expect } from '../fixtures/Paginas';

test.describe('Proceso de compra', () => {

  test('compra completa de dos productos', async ({
    loginPage,
    inventarioPage,
    carritoPage,
    checkoutPage
  }) => {

    // 1. Iniciar sesión
    await loginPage.abrir();
    await loginPage.iniciarSesion(
      process.env.USUARIO!,
      process.env.CLAVE!
    );

    // 2. Agregar productos al carrito
    const productos = [
      'Sauce Labs Backpack',
      'Sauce Labs Bike Light'
    ];

    for (const producto of productos) {
      await inventarioPage.agregarProducto(producto);
    }

    await expect(inventarioPage.encabezado.contadorCarrito)
      .toHaveText(String(productos.length));

    // 3. Verificar carrito
    await inventarioPage.encabezado.irAlCarrito();

    await expect(carritoPage.items)
      .toHaveCount(productos.length);

    // 4. Completar checkout
    await carritoPage.irAlCheckout();

    await checkoutPage.completarDatos('Ana', 'Pérez', '0000');

    // 5. Finalizar compra
    await checkoutPage.finalizarCompra();

    await expect(checkoutPage.mensajeFinal).toBeVisible();

  });

});
