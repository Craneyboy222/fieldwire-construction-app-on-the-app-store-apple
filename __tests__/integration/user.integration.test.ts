import request from 'supertest';
import app from '../server';

describe('User Integration Tests', () => {
  it('should return user list', async () => {
    const response = await request(app).get('/api/users');
    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBeTruthy();
  });

  it('should create a new user', async () => {
    const response = await request(app).post('/api/users').send({ username: 'newUser', email: 'new@user.com' });
    expect(response.status).toBe(201);
  });
});