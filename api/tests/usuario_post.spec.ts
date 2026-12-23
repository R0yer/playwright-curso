
import { test, expect } from '../fixtures/api';
import { URLS } from '../data/urls';

test.describe('JWT con DummyJSON', () => {
    test('login entrega un JWT de 30 minutos', async ({ request }) => {
        const respuesta = await request.post('/auth/login', {
            data: {
                username: process.env.API_USUARIO,
                password: process.env.API_CLAVE,
                expiresInMins: 30,
            },
        });

        expect(respuesta.status()).toBe(200);
        const { accessToken } = await respuesta.json();

        // Leer el payload del token: la parte del medio, en Base64URL
        const payload = JSON.parse(
            Buffer.from(accessToken.split('.')[1], 'base64url').toString()
        );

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
        const respuesta = await request.get('/auth/me', {
            headers: { Authorization: 'Bearer abc' },
        });

        expect(respuesta.status()).toBe(401);
        expect((await respuesta.json()).message).toBe('Invalid/Expired Token!');
    });

    test('hallazgo: firma alterada responde 500 (debería ser 401)', async ({ request }) => {
        const login = await request.post('/auth/login', {
            data: {
                username: process.env.API_USUARIO,
                password: process.env.API_CLAVE,
            },
        });

        const { accessToken } = await login.json();
        const alterado = accessToken.slice(0, -3) + 'abc';

        const respuesta = await request.get('/auth/me', {
            headers: { Authorization: `Bearer ${alterado}` },
        });

        expect(respuesta.status()).toBe(500);
        expect((await respuesta.json()).message).toBe('invalid signature');
    });
});

test('probar búsqueda USDA', async ({ usda }) => {
    const respuesta = await usda.get('/fdc/v1/foods/search', {
        params: {
            query: 'apple',
            pageSize: 1,
            api_key: 'DEMO_KEY',
        },
    });

    console.log('STATUS:', respuesta.status());
    console.log('BODY:', await respuesta.text());

    expect(respuesta.status()).toBe(200);
});

test('sin key: 403 API_KEY_MISSING', async ({ playwright }) => {
    const sinKey = await playwright.request.newContext({
        baseURL: URLS.usda,
    });

    const respuesta = await sinKey.get('/fdc/v1/foods/search', {
        params: { query: 'apple' },
    });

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


test.describe('Publicaciones del usuario autenticado', () => {
    test('obtener todas las publicaciones y validar cantidad igual a total', async ({ apiAutenticada }) => {
        // Obtener el perfil del usuario autenticado
        const perfil = await apiAutenticada.get('/auth/me');

        expect(perfil.status()).toBe(200);
        const usuario = await perfil.json();

        // Obtener las publicaciones del usuario
        const respuesta = await apiAutenticada.get(`/posts/user/${usuario.id}`, {
            params: { limit: 100 },
        });

        expect(respuesta.status()).toBe(200);
        const body = await respuesta.json();

        // Validar la cantidad de publicaciones
        expect(body.posts).toBeInstanceOf(Array);
        expect(body.posts.length).toBe(body.total);

        // Validar que todas pertenezcan al usuario autenticado
        for (const post of body.posts) {
            expect(post.userId).toBe(usuario.id);
        }
    });
});
