import request from 'supertest';
import app from '../server';

describe('Auth Integration Tests', () => {
  it('should login with correct credentials', async () => {
    const response = await request(app).post('/api/login').send({ username: 'testUser', password: 'testPass' });
    expect(response.status).toBe(200);
    expect(response.body.token).toBeDefined();
  });

  it('should fail login with incorrect credentials', async () => {
    const response = await request(app).post('/api/login').send({ username: 'testUser', password: 'wrongPass' });
    expect(response.status).toBe(401);
  });
});