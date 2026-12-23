import { test, expect } from '../fixtures/api';
import { graphql } from '../utils/graphql';

const PAIS = `
  query Pais($code: ID!) {
    country(code: $code) {
      name
      capital
      currency
    }
  }`;

test.describe('GraphQL con Countries', () => {
  test('país con variables', async ({ request }) => {
    const { status, body } = await graphql(request, PAIS, { code: 'PE' });

    expect(status).toBe(200);
    expect(body.errors).toBeUndefined();
    expect(body.data.country).toEqual({ name: 'Peru', capital: 'Lima', currency: 'PEN' });
  });

  test('alias: dos países en una petición', async ({ request }) => {
    const query = `{
      peru: country(code: "PE") { capital }
      bolivia: country(code: "BO") { capital }
    }`;
    const { body } = await graphql(request, query);

    expect(body.errors).toBeUndefined();
    expect(body.data.peru.capital).toBe('Lima');
    expect(body.data.bolivia.capital).toBe('Sucre');
  });

  test('código inexistente: 200, sin errors y country null', async ({ request }) => {
    const { status, body } = await graphql(request, PAIS, { code: 'XX' });

    expect(status).toBe(200);
    expect(body.errors).toBeUndefined();
    expect(body.data.country).toBeNull();
  });

  test('campo inexistente: errors sin data', async ({ request }) => {
    const query = `query Pais($code: ID!) { country(code: $code) { name poblacion } }`;
    const { status, body } = await graphql(request, query, { code: 'PE' });

    expect([200, 400]).toContain(status);
    expect(body.errors[0].message).toContain('Cannot query field');
    expect(body.data).toBeUndefined();
  });
});
