import { test, expect } from '../fixtures/api';
import { validarEsquema } from '../utils/esquema';
import { productoSchema } from '../schemas/producto.schema';

test.describe('estrategias de validación', () => {
  test('producto: las capas de validación', async ({ request }) => {
    const inicio = Date.now();
    const respuesta = await request.get('/products/1');
    const duracion = Date.now() - inicio;
    const producto = await respuesta.json();

    // Adjuntar la respuesta al reporte HTML como evidencia
    await test.info().attach('respuesta', { body: JSON.stringify(producto, null, 2), contentType: 'application/json' });

    // 1. Status
    expect(respuesta.status()).toBe(200);
    // 2. Headers
    expect(respuesta.headers()['content-type']).toContain('application/json');
    // 3. Esquema (forma)
    expect(validarEsquema(productoSchema, producto)).toBe('');
    // 4. Reglas de negocio (valores)
    expect(producto).toMatchObject({ id: 1, category: 'beauty' });
    // 5. Tiempo de respuesta
    expect(duracion).toBeLessThan(2000);
  });

  test('todos los productos de una página cumplen el esquema', async ({ request }) => {
    const { products } = await (await request.get('/products', { params: { limit: 30 } })).json();

    for (const p of products) {
      // expect.soft: sigue revisando aunque uno falle, y al final informa todos
      expect.soft(validarEsquema(productoSchema, p), `producto ${p.id}`).toBe('');
    }
  });

  test('error: formato y mensaje', async ({ request }) => {
    const respuesta = await request.get('/products', { params: { sortBy: 'price', order: 'arriba' } });

    expect(respuesta.status()).toBe(400);
    expect(await respuesta.json()).toEqual({ message: "Invalid 'order' - should be either 'asc' or 'desc'" });
  });
});
