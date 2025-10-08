const request = require('supertest');
const app = require('../../../backend/src/app'); // Adjust the path as necessary
const User = require('../../../backend/src/models/User');

describe('Auth Routes', () => {
  beforeAll(async () => {
    await User.deleteMany({}); // Clear the database before tests
  });

  afterAll(async () => {
    await User.deleteMany({}); // Clean up after tests
  });

  describe('POST /api/auth/signup', () => {
    it('should create a new user', async () => {
      const response = await request(app)
        .post('/api/auth/signup')
        .send({
          username: 'testuser',
          email: 'testuser@example.com',
          password: 'password123'
        });

      expect(response.status).toBe(201);
      expect(response.body).toHaveProperty('user');
      expect(response.body.user.username).toBe('testuser');
    });

    it('should return 400 for duplicate email', async () => {
      await request(app)
        .post('/api/auth/signup')
        .send({
          username: 'duplicateuser',
          email: 'testuser@example.com',
          password: 'password123'
        });

      const response = await request(app)
        .post('/api/auth/signup')
        .send({
          username: 'anotheruser',
          email: 'testuser@example.com',
          password: 'password123'
        });

      expect(response.status).toBe(400);
      expect(response.body.message).toBe('Email already exists');
    });
  });

  describe('POST /api/auth/login', () => {
    it('should log in an existing user', async () => {
      const response = await request(app)
        .post('/api/auth/login')
        .send({
          email: 'testuser@example.com',
          password: 'password123'
        });

      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('token');
    });

    it('should return 401 for invalid credentials', async () => {
      const response = await request(app)
        .post('/api/auth/login')
        .send({
          email: 'testuser@example.com',
          password: 'wrongpassword'
        });

      expect(response.status).toBe(401);
      expect(response.body.message).toBe('Invalid credentials');
    });
  });
});