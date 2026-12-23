import { test, expect } from '../fixtures/api';
import { URLS } from '../data/urls';

test.describe('JWT con DummyJSON', () => {
  test('login entrega un JWT de 30 minutos', async ({ request }) => {
    const respuesta = await request.post('/auth/login', {
      data: { username: process.env.API_USUARIO, password: process.env.API_CLAVE, expiresInMins: 30 },
    });
    expect(respuesta.status()).toBe(200);
    const { accessToken } = await respuesta.json();

    // Leer el payload del token: la parte del medio, en Base64URL
    const payload = JSON.parse(Buffer.from(accessToken.split('.')[1], 'base64url').toString());
    expect(payload.username).toBe(process.env.API_USUARIO);
    expect(payload.exp - payload.iat).toBe(30 * 60);
  });

  test('perfil con la fixture autenticada', async ({ apiAutenticada }) => {
    const respuesta = await apiAutenticada.get('/auth/me');

    expect(respuesta.status()).toBe(200);
    expect((await respuesta.json()).username).toBe(process.env.API_USUARIO);
  });

  test('perfil sin token: 401', async ({ request }) => {
    const respuesta = await request.get('/auth/me');

    expect(respuesta.status()).toBe(401);
    expect((await respuesta.json()).message).toBe('Access Token is required');
  });

  test('token mal formado: 401', async ({ request }) => {
    const respuesta = await request.get('/auth/me', { headers: { Authorization: 'Bearer abc' } });

    expect(respuesta.status()).toBe(401);
    expect((await respuesta.json()).message).toBe('Invalid/Expired Token!');
  });

  test('hallazgo: firma alterada responde 500 (debería ser 401)', async ({ request }) => {
    const login = await request.post('/auth/login', {
      data: { username: process.env.API_USUARIO, password: process.env.API_CLAVE },
    });
    const { accessToken } = await login.json();
    const alterado = accessToken.slice(0, -3) + 'abc';

    const respuesta = await request.get('/auth/me', { headers: { Authorization: `Bearer ${alterado}` } });
    expect(respuesta.status()).toBe(500);
    expect((await respuesta.json()).message).toBe('invalid signature');
  });
});

test.describe('API Key con USDA FoodData Central', () => {
  test('con X-Api-Key en el header (fixture usda)', async ({ usda }) => {
    const respuesta = await usda.get('/fdc/v1/foods/search', { params: { query: 'apple', pageSize: 1 } });

    expect(respuesta.status()).toBe(200);
    const { foods } = await respuesta.json();
    expect(foods[0].description.toLowerCase()).toContain('apple');
    expect(respuesta.headers()).toHaveProperty('x-ratelimit-remaining');
  });

  test('sin key: 403 API_KEY_MISSING', async ({ playwright }) => {
    const sinKey = await playwright.request.newContext({ baseURL: URLS.usda });
    const respuesta = await sinKey.get('/fdc/v1/foods/search', { params: { query: 'apple' } });

    expect(respuesta.status()).toBe(403);
    expect((await respuesta.json()).error.code).toBe('API_KEY_MISSING');
    await sinKey.dispose();
  });

  test('key inválida: 403 API_KEY_INVALID', async ({ usda }) => {
    const respuesta = await usda.get('/fdc/v1/foods/search', {
      params: { query: 'apple' },
      headers: { 'X-Api-Key': 'CLAVE-FALSA' },
    });

    expect(respuesta.status()).toBe(403);
    expect((await respuesta.json()).error.code).toBe('API_KEY_INVALID');
  });
});
