// This file contains tests for the courseController functions in the backend.
// Ensure you have the necessary testing framework and libraries installed, such as Jest and Supertest.

const request = require('supertest');
const app = require('../../../backend/src/app'); // Adjust the path as necessary
const Course = require('../../../backend/src/models/Course'); // Adjust the path as necessary

describe('Course Controller', () => {
    beforeEach(async () => {
        await Course.deleteMany({}); // Clear the database before each test
    });

    describe('GET /api/courses', () => {
        it('should return all courses', async () => {
            const course = new Course({ title: 'Test Course', description: 'Test Description' });
            await course.save();

            const res = await request(app).get('/api/courses');
            expect(res.statusCode).toBe(200);
            expect(res.body).toHaveLength(1);
            expect(res.body[0].title).toBe('Test Course');
        });
    });

    describe('POST /api/courses', () => {
        it('should create a new course', async () => {
            const res = await request(app)
                .post('/api/courses')
                .send({ title: 'New Course', description: 'New Description' });

            expect(res.statusCode).toBe(201);
            expect(res.body.title).toBe('New Course');
        });

        it('should return 400 if title is missing', async () => {
            const res = await request(app)
                .post('/api/courses')
                .send({ description: 'New Description' });

            expect(res.statusCode).toBe(400);
        });
    });

    describe('GET /api/courses/:id', () => {
        it('should return a course by id', async () => {
            const course = new Course({ title: 'Test Course', description: 'Test Description' });
            await course.save();

            const res = await request(app).get(`/api/courses/${course._id}`);
            expect(res.statusCode).toBe(200);
            expect(res.body.title).toBe('Test Course');
        });

        it('should return 404 if course not found', async () => {
            const res = await request(app).get('/api/courses/invalidId');
            expect(res.statusCode).toBe(404);
        });
    });

    describe('PUT /api/courses/:id', () => {
        it('should update a course', async () => {
            const course = new Course({ title: 'Test Course', description: 'Test Description' });
            await course.save();

            const res = await request(app)
                .put(`/api/courses/${course._id}`)
                .send({ title: 'Updated Course' });

            expect(res.statusCode).toBe(200);
            expect(res.body.title).toBe('Updated Course');
        });
    });

    describe('DELETE /api/courses/:id', () => {
        it('should delete a course', async () => {
            const course = new Course({ title: 'Test Course', description: 'Test Description' });
            await course.save();

            const res = await request(app).delete(`/api/courses/${course._id}`);
            expect(res.statusCode).toBe(204);
        });
    });
});