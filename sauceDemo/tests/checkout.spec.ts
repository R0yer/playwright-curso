
import { test, expect } from '../fixtures/Paginas';
import { leerJson } from '../utils/datos';

const casos = leerJson('checkout.json');

test.describe('Checkout', () => {

  // Casos de prueba negativos desde JSON
  for (const caso of casos) {

    test(`checkout ${caso.caso} muestra un error`, async ({
      loginPage,
      checkoutPage
    }) => {

      // Iniciar sesión
      await loginPage.abrir();
      await loginPage.iniciarSesion(
        process.env.USUARIO!,
        process.env.CLAVE!
      );

      // Completar datos del checkout
      await checkoutPage.abrir();
      await checkoutPage.completarDatos(
        caso.nombre,
        caso.apellido,
        caso.postal
      );

      // Validar mensaje de error
      await expect(checkoutPage.mensajeError)
        .toHaveText(caso.error);
    });
  }

  // Caso de prueba positivo
  test('compra completa de un producto', { tag: '@smoke' }, async ({
    loginPage,
    inventarioPage,
    carritoPage,
    checkoutPage
  }) => {

    // Iniciar sesión
    await loginPage.abrir();
    await loginPage.iniciarSesion(
      process.env.USUARIO!,
      process.env.CLAVE!
    );

    // Agregar producto
    await inventarioPage.agregarProducto('Sauce Labs Backpack');

    // Ir al checkout
    await inventarioPage.encabezado.irAlCarrito();
    await carritoPage.irAlCheckout();

    // Completar información
    await checkoutPage.completarDatos('Ana', 'Pérez', '0000');

    // Validar total
    await expect(checkoutPage.total).toContainText('32.39');

    // Finalizar compra
    await checkoutPage.finalizarCompra();

    // Validar confirmación
    await expect(checkoutPage.mensajeFinal).toBeVisible();
  });

});
