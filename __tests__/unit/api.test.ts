import request from 'supertest';
import app from '../server';

describe('API Endpoints', () => {
  it('GET /api/projects should return projects', async () => {
    const response = await request(app).get('/api/projects');
    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBeTruthy();
  });

  it('POST /api/projects should create a project', async () => {
    const response = await request(app).post('/api/projects').send({ name: 'Test Project' });
    expect(response.status).toBe(201);
  });
});