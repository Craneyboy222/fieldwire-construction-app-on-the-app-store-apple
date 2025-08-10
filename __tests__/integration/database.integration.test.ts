import request from 'supertest';
import app from '../src/app';

describe('Database Integration Tests', () => {
  test('GET /api/projects should return all projects', async () => {
    const response = await request(app).get('/api/projects');
    expect(response.status).toBe(200);
    expect(response.body.length).toBeGreaterThan(0);
  });

  test('POST /api/projects should create a new project', async () => {
    const response = await request(app).post('/api/projects').send({ name: 'New Project', description: 'New Description', start_date: '2023-01-01', end_date: '2023-12-31', status: 'active' });
    expect(response.status).toBe(201);
    expect(response.body.id).toBeDefined();
  });

  test('PUT /api/projects/:id should update a project', async () => {
    const response = await request(app).put('/api/projects/1').send({ name: 'Updated Project' });
    expect(response.status).toBe(200);
    expect(response.body.name).toBe('Updated Project');
  });

  test('DELETE /api/projects/:id should delete a project', async () => {
    const response = await request(app).delete('/api/projects/1');
    expect(response.status).toBe(200);
  });
});