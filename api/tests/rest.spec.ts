import { test, expect } from '../fixtures/api';

test.describe('REST con DummyJSON', () => {
  test('listar productos paginados', async ({ request }) => {
    const respuesta = await request.get('/products', { params: { limit: 5, skip: 0 } });

    expect(respuesta.status()).toBe(200);
    expect(respuesta.headers()['content-type']).toContain('application/json');
    const body = await respuesta.json();
    expect(body.products).toHaveLength(5);
    expect(body.skip).toBe(0);
  });

  test('consultar un producto', async ({ request }) => {
    const respuesta = await request.get('/products/1');

    await expect(respuesta).toBeOK();
    const producto = await respuesta.json();
    expect(producto).toMatchObject({ id: 1, title: 'Essence Mascara Lash Princess' });
  });

  test('buscar: todos mencionan phone', async ({ request }) => {
    const respuesta = await request.get('/products/search', { params: { q: 'phone' } });
    const { products } = await respuesta.json();

    expect(products.length).toBeGreaterThan(0);
    for (const p of products) {
      expect(`${p.title} ${p.description}`.toLowerCase()).toContain('phone');
    }
  });

  test('crear (simulado) y comprobar que no se guardó', async ({ request }) => {
    const creado = await request.post('/products/add', {
      data: { title: 'Mochila QA', price: 25, category: 'sports-accessories' },
    });
    expect(creado.status()).toBe(201);
    const { id } = await creado.json();

    const consulta = await request.get(`/products/${id}`);
    expect(consulta.status()).toBe(404);
    expect((await consulta.json()).message).toBe(`Product with id '${id}' not found`);
  });

  test('actualizar (simulado) solo cambia el precio', async ({ request }) => {
    const respuesta = await request.put('/products/1', { data: { price: 12.5 } });

    expect(respuesta.status()).toBe(200);
    expect(await respuesta.json()).toMatchObject({ price: 12.5, title: 'Essence Mascara Lash Princess' });
  });

  test('eliminar (simulado) marca isDeleted', async ({ request }) => {
    const respuesta = await request.delete('/products/1');

    expect(respuesta.status()).toBe(200);
    const producto = await respuesta.json();
    expect(producto.isDeleted).toBe(true);
    expect(producto).toHaveProperty('deletedOn');
  });

  test('producto inexistente: 404 con mensaje', async ({ request }) => {
    const respuesta = await request.get('/products/999');

    expect(respuesta.status()).toBe(404);
    expect(await respuesta.json()).toEqual({ message: "Product with id '999' not found" });
  });
});
