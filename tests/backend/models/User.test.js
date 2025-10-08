// User.test.js
const mongoose = require('mongoose');
const User = require('../../src/models/User');

describe('User Model Test', () => {
    beforeAll(async () => {
        await mongoose.connect(process.env.MONGODB_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
    });

    afterAll(async () => {
        await mongoose.connection.close();
    });

    it('should create a new user', async () => {
        const user = new User({
            username: 'testuser',
            email: 'testuser@example.com',
            password: 'password123',
        });

        const savedUser = await user.save();
        expect(savedUser._id).toBeDefined();
        expect(savedUser.username).toBe(user.username);
        expect(savedUser.email).toBe(user.email);
    });

    it('should not create a user with duplicate email', async () => {
        const user1 = new User({
            username: 'user1',
            email: 'duplicate@example.com',
            password: 'password123',
        });
        await user1.save();

        const user2 = new User({
            username: 'user2',
            email: 'duplicate@example.com',
            password: 'password456',
        });

        await expect(user2.save()).rejects.toThrow();
    });

    it('should validate required fields', async () => {
        const user = new User({});
        await expect(user.save()).rejects.toThrow();
    });
});