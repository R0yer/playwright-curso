import { test as base, expect, APIRequestContext } from '@playwright/test';
import { URLS } from '../data/urls';

type ApiFixtures = {
  apiAutenticada: APIRequestContext;
  usda: APIRequestContext;
};

export const test = base.extend<ApiFixtures>({
  // JWT: hace login y entrega un contexto que envía el token en cada request
  apiAutenticada: async ({ playwright, request, baseURL }, use) => {
    // ANTES del test: login con el usuario del .env
    const login = await request.post('/auth/login', {
      data: {
        username: process.env.API_USUARIO,
        password: process.env.API_CLAVE,
        expiresInMins: 30,
      },
    });
    expect(login.status()).toBe(200);
    const { accessToken } = await login.json();

    const contexto = await playwright.request.newContext({
      baseURL,
      extraHTTPHeaders: { Authorization: `Bearer ${accessToken}` },
    });

    await use(contexto); // aquí se ejecuta el test

    // DESPUÉS del test: cerrar el contexto
    await contexto.dispose();
  },

  // API Key: contexto que envía X-Api-Key en cada request
  usda: async ({ playwright }, use) => {
    const contexto = await playwright.request.newContext({
      baseURL: URLS.usda,
     // extraHTTPHeaders: { 'X-Api-Key': process.env.USDA_API_KEY! },
    });
    await use(contexto);
    await contexto.dispose();
  },
});

export { expect };
