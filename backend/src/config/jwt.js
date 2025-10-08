const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'your_jwt_secret'; // Replace with your secret key
const JWT_EXPIRATION = process.env.JWT_EXPIRATION || '1h'; // Default expiration time

// Function to generate a JWT token
const generateToken = (user) => {
    const payload = {
        id: user.id,
        email: user.email,
    };
    return jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRATION });
};

// Function to verify a JWT token
const verifyToken = (token) => {
    try {
        return jwt.verify(token, JWT_SECRET);
    } catch (error) {
        return null; // Token is invalid
    }
};

module.exports = {
    generateToken,
    verifyToken,
};