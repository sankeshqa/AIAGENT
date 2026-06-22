// posts.api.spec.js
const { test, expect } = require('@playwright/test');

const BASE_URL = 'https://jsonplaceholder.typicode.com';

test.describe('GET /posts', () => {

  // Proves the endpoint is alive, returns a full list, and each item has the expected shape
  test('returns 100 posts with correct structure', async ({ request }) => {
    const response = await request.get(`${BASE_URL}/posts`);

    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(Array.isArray(body)).toBe(true);
    expect(body).toHaveLength(100);

    const first = body[0];
    expect(first).toHaveProperty('userId');
    expect(first).toHaveProperty('id');
    expect(first).toHaveProperty('title');
    expect(first).toHaveProperty('body');
  });

});

test.describe('GET /posts/:id', () => {

  // Proves a single resource returns the correct item by id with a non-empty title
  test('returns a single post with id 1', async ({ request }) => {
    const response = await request.get(`${BASE_URL}/posts/1`);

    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(body.id).toBe(1);
    expect(typeof body.title).toBe('string');
    expect(body.title.length).toBeGreaterThan(0);
  });

  // Proves the API returns 404 for a resource that does not exist
  test('returns 404 for a non-existent post', async ({ request }) => {
    const response = await request.get(`${BASE_URL}/posts/999`);

    expect(response.status()).toBe(404);
  });

});

test.describe('POST /posts', () => {

  // Proves the create endpoint accepts a payload, returns 201, and echoes back the sent fields plus a generated id
  test('creates a post and returns it with an id', async ({ request }) => {
    const payload = { title: 'foo', body: 'bar', userId: 1 };

    const response = await request.post(`${BASE_URL}/posts`, {
      data: payload,
    });

    expect(response.status()).toBe(201);

    const body = await response.json();

    expect(body.title).toBe(payload.title);
    expect(body.body).toBe(payload.body);
    expect(body.userId).toBe(payload.userId);
    expect(body).toHaveProperty('id');
    expect(typeof body.id).toBe('number');
  });

});

test.describe('GET /posts/:id/comments', () => {

  // Proves the nested comments endpoint returns a non-empty list where every item has a valid email
  test('returns comments for post 1, each with a valid email', async ({ request }) => {
    const response = await request.get(`${BASE_URL}/posts/1/comments`);

    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(Array.isArray(body)).toBe(true);
    expect(body.length).toBeGreaterThan(0);

    for (const comment of body) {
      expect(comment).toHaveProperty('email');
      expect(comment.email).toContain('@');
    }
  });

});