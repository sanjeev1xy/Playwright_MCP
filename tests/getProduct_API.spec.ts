import { test, expect } from '@playwright/test';
import Ajv from 'ajv';

const API_URL = 'https://fakestoreapi.com/products/1';

const productSchema = {
  type: 'object',
  required: ['id', 'title', 'price', 'category', 'description'],
  properties: {
    id:          { type: 'number' },
    title:       { type: 'string' },
    price:       { type: 'number' },
    category:    { type: 'string' },
    description: { type: 'string' },
  },
  additionalProperties: true,
};

test.describe('GET /products/1', () => {
  test.describe.configure({ retries: 3 });

  test('returns 200 with valid product schema', async ({ request }) => {
    const response = await request.get(API_URL, {
      timeout: 15000,
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
      },
    });

    expect(response.status()).toBe(200);

    const body = await response.json();

    console.log(`Title : ${body.title}`);
    console.log(`Price : $${body.price}`);

    const ajv = new Ajv();
    const validate = ajv.compile(productSchema);
    const valid = validate(body);

    if (!valid) {
      console.error('Schema errors:', validate.errors);
    }
    expect(valid).toBe(true);

    expect(body).toHaveProperty('id');
    expect(body).toHaveProperty('title');
    expect(body).toHaveProperty('price');
    expect(body).toHaveProperty('category');
    expect(body).toHaveProperty('description');
  });
});
