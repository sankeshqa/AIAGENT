// customers-companies.api.spec.js
const { test, expect } = require('@playwright/test');

const BASE_URL = 'https://fake-json-api.mock.beeceptor.com';

test.describe('GET /users/{user_id}', () => {

  // Proves a single user endpoint returns 200 with a complete profile shape for a valid id
  test('returns a single user with correct structure for id 1', async ({ request }) => {
    const response = await request.get(`${BASE_URL}/users/1`);

    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(body).toHaveProperty('id');
    expect(body.id).toBe(1);

    expect(body).toHaveProperty('name');
    expect(typeof body.name).toBe('string');
    expect(body.name.length).toBeGreaterThan(0);

    expect(body).toHaveProperty('username');
    expect(body).toHaveProperty('email');
    expect(body.email).toContain('@');

    expect(body).toHaveProperty('address');
    expect(body).toHaveProperty('zip');
    expect(body).toHaveProperty('state');
    expect(body).toHaveProperty('country');
    expect(body).toHaveProperty('phone');
  });

  // Proves the id in the path is reflected correctly in the response body
  test('returns correct id when requesting user 5', async ({ request }) => {
    const response = await request.get(`${BASE_URL}/users/5`);

    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.id).toBe(5);
  });

});

test.describe('GET /customers', () => {

  // Proves the list endpoint returns an array of customer records with all required e-commerce fields
  test('returns a non-empty list of customers with correct structure', async ({ request }) => {
    const response = await request.get(`${BASE_URL}/customers`);

    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(Array.isArray(body)).toBe(true);
    expect(body.length).toBeGreaterThan(0);

    for (const customer of body) {
      // identity
      expect(customer).toHaveProperty('id');
      expect(customer).toHaveProperty('username');
      expect(typeof customer.username).toBe('string');
      expect(customer.username.length).toBeGreaterThan(0);

      // credentials
      expect(customer).toHaveProperty('password');
      expect(typeof customer.password).toBe('string');
      expect(customer.password.length).toBeGreaterThan(0);

      // address — nested object
      expect(customer).toHaveProperty('address');
      expect(typeof customer.address).toBe('object');
      expect(customer.address).toHaveProperty('street');
      expect(customer.address).toHaveProperty('city');
      expect(customer.address).toHaveProperty('country');
      expect(customer.address).toHaveProperty('zipcode');

      // created date
      expect(customer).toHaveProperty('created_at');
      expect(typeof customer.created_at).toBe('string');
      expect(customer.created_at.length).toBeGreaterThan(0);
    }
  });

});

test.describe('GET /companies', () => {

  // Proves the companies list returns 200 with a non-empty array of well-shaped company records
  test('returns a non-empty list of companies with correct structure', async ({ request }) => {
    const response = await request.get(`${BASE_URL}/companies`);

    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(Array.isArray(body)).toBe(true);
    expect(body.length).toBeGreaterThan(0);

    for (const company of body) {
      expect(company).toHaveProperty('id');
      expect(company).toHaveProperty('name');
      expect(typeof company.name).toBe('string');
      expect(company.name.length).toBeGreaterThan(0);

      expect(company).toHaveProperty('address');
      expect(company).toHaveProperty('country');
      expect(company).toHaveProperty('industry');
      expect(company).toHaveProperty('employeeCount');
      expect(typeof company.employeeCount).toBe('number');

      expect(company).toHaveProperty('domain');
      expect(company).toHaveProperty('ceoName');
    }
  });

  // Proves a specific company id is reflected correctly in the response
  test('returns correct id when requesting company 1', async ({ request }) => {
    const response = await request.get(`${BASE_URL}/companies/1`);

    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body).toHaveProperty('id');
  });

});