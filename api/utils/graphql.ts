import { APIRequestContext } from '@playwright/test';
import { URLS } from '../data/urls';

// Envía una query GraphQL a Countries y devuelve el status y el body
export async function graphql(request: APIRequestContext, query: string, variables: object = {}) {
  const respuesta = await request.post(URLS.countries, { data: { query, variables } });
  return { status: respuesta.status(), body: await respuesta.json() };
}
