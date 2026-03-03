import request from 'supertest';
import app from '../src/app';

describe('GET /health', () => {
  it('returns 200 with status ok', async () => {
    const res = await request(app).get('/health');
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('ok');
    expect(res.body.engines).toEqual(expect.arrayContaining(['handlebars', 'ejs', 'mustache']));
  });
});

describe('POST /render', () => {
  it('renders a handlebars template successfully', async () => {
    const res = await request(app).post('/render').send({
      engine: 'handlebars',
      template: 'Hello, {{name}}!',
      data: { name: 'Test' },
    });
    expect(res.status).toBe(200);
    expect(res.body.output).toBe('Hello, Test!');
    expect(res.body.engine).toBe('handlebars');
  });

  it('renders an ejs template successfully', async () => {
    const res = await request(app).post('/render').send({
      engine: 'ejs',
      template: 'Value: <%= value %>',
      data: { value: 42 },
    });
    expect(res.status).toBe(200);
    expect(res.body.output).toBe('Value: 42');
  });

  it('renders a mustache template successfully', async () => {
    const res = await request(app).post('/render').send({
      engine: 'mustache',
      template: '{{greeting}}, {{name}}!',
      data: { greeting: 'Hi', name: 'User' },
    });
    expect(res.status).toBe(200);
    expect(res.body.output).toBe('Hi, User!');
  });

  it('returns 400 for missing engine', async () => {
    const res = await request(app).post('/render').send({
      template: 'Hello',
      data: {},
    });
    expect(res.status).toBe(400);
    expect(res.body.error).toBe('ValidationError');
  });

  it('returns 400 for invalid engine', async () => {
    const res = await request(app).post('/render').send({
      engine: 'unknown',
      template: 'Hello',
      data: {},
    });
    expect(res.status).toBe(400);
    expect(res.body.error).toBe('ValidationError');
  });

  it('returns 400 for missing template', async () => {
    const res = await request(app).post('/render').send({
      engine: 'handlebars',
      data: {},
    });
    expect(res.status).toBe(400);
  });

  it('returns 404 for unknown routes', async () => {
    const res = await request(app).get('/unknown');
    expect(res.status).toBe(404);
  });
});
