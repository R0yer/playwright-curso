import { test, expect } from '../fixtures/api';
import { leerJson, leerCsv } from '../utils/datos';

type Producto = { caso: string; id: number; status: number; title?: string };
const productos: Producto[] = leerJson('productos.json');

// 1. Desde un JSON: un test por producto
test.describe('productos por id (JSON)', () => {
  for (const p of productos) {
    test(`${p.caso}: id ${p.id} responde ${p.status}`, async ({ request }) => {
      const respuesta = await request.get(`/products/${p.id}`);

      expect(respuesta.status()).toBe(p.status);
      const body = await respuesta.json();
      if (p.status === 200) {
        expect(body.title).toBe(p.title);
      } else {
        expect(body.message).toBe(`Product with id '${p.id}' not found`);
      }
    });
  }
});

// 2. Desde un CSV: el mismo archivo de la clase 2
const casos = leerCsv('login_casos.csv');

test.describe('login por CSV', () => {
  for (const c of casos) {
    test(`${c.caso}: responde ${c.status}`, async ({ request }) => {
      const respuesta = await request.post('/auth/login', {
        data: { username: c.username, password: c.password, expiresInMins: Number(c.expiresInMins) },
      });

      expect(respuesta.status()).toBe(Number(c.status));
      if (c.mensaje) {
        expect((await respuesta.json()).message).toBe(c.mensaje);
      }
    });
  }
});

// 3. Valores frontera en una lista dentro del test
const fronteras = [
  { delay: -1, status: 400 },
  { delay: 0, status: 200 },
  { delay: 5000, status: 200 },
  { delay: 5001, status: 400 },
];

test.describe('valores frontera de delay', () => {
  for (const f of fronteras) {
    test(`delay ${f.delay} responde ${f.status}`, async ({ request }) => {
      const respuesta = await request.get('/products/1', { params: { delay: f.delay } });
      expect(respuesta.status()).toBe(f.status);
    });
  }
});
