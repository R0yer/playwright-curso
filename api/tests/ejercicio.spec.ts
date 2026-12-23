
import { test, expect } from '../fixtures/api';
import { leerJson } from '../utils/datos';
import Ajv from 'ajv';

type Receta = {
  caso: string;
  id: number;
  status: number;
};

const recetas: Receta[] = leerJson('recetas.json');

// Esquema de validación
const recetaSchema = {
  type: 'object',
  required: ['id', 'name', 'ingredients', 'instructions'],
  properties: {
    id: { type: 'integer' },
    name: { type: 'string', minLength: 1 },
    ingredients: {
      type: 'array',
      items: { type: 'string' }
    },
    instructions: {
      type: 'array',
      items: { type: 'string' }
    }
  }
};

const ajv = new Ajv();
const validarReceta = ajv.compile(recetaSchema);

// Tests por receta desde JSON
test.describe('Consultar recetas por ID (JSON)', () => {

  for (const r of recetas) {

    test(`${r.caso}: id ${r.id} responde ${r.status}`, async ({ request }) => {

      const respuesta = await request.get(`/recipes/${r.id}`);

      expect(respuesta.status()).toBe(r.status);

      const body = await respuesta.json();

      if (r.status === 200) {

        // Validar nombre
        expect(body.name).toBeTruthy();

        // Validar esquema con AJV
        const resultado = validarReceta(body);

        expect(
          resultado,
          JSON.stringify(validarReceta.errors, null, 2)
        ).toBe(true);

      } else {

        // Validar mensaje de error
        expect(body.message).toBe(
          `Recipe with id '${r.id}' not found`
        );

      }
    });
  }
});
