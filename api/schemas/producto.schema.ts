// Mismo esquema de la clase 1, ahora para ajv
export const productoSchema = {
  type: 'object',
  required: ['id', 'title', 'description', 'category', 'price', 'rating', 'stock', 'tags', 'images', 'availabilityStatus'],
  properties: {
    id: { type: 'integer' },
    title: { type: 'string', minLength: 1 },
    description: { type: 'string' },
    category: { type: 'string' },
    price: { type: 'number', exclusiveMinimum: 0 },
    rating: { type: 'number', minimum: 0, maximum: 5 },
    stock: { type: 'integer', minimum: 0 },
    tags: { type: 'array', items: { type: 'string' } },
    brand: { type: 'string' },
    images: { type: 'array', minItems: 1, items: { type: 'string' } },
    availabilityStatus: { type: 'string', enum: ['In Stock', 'Low Stock', 'Out of Stock'] },
  },
};
