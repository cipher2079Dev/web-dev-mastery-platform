// This file defines the Course model for the web development mastery platform.
// It uses Mongoose to define the schema and export the model for use in the application.

const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true
    },
    description: {
        type: String,
        required: true,
        trim: true
    },
    lessons: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Lesson'
    }],
    createdAt: {
        type: Date,
        default: Date.now
    },
    updatedAt: {
        type: Date,
        default: Date.now
    },
    price: {
        type: Number,
        required: true
    },
    isPublished: {
        type: Boolean,
        default: false
    }
});

const Course = mongoose.model('Course', courseSchema);

module.exports = Course;