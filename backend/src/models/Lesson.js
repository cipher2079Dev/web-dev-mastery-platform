// This file defines the Lesson model for the web development mastery platform.
// It uses Mongoose to interact with MongoDB and defines the schema for lessons.

const mongoose = require('mongoose');

const lessonSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    content: {
        type: String,
        required: true,
    },
    videoUrl: {
        type: String,
        required: true,
    },
    exercises: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Exercise',
    }],
    quiz: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Quiz',
    },
    course: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Course',
        required: true,
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
    updatedAt: {
        type: Date,
        default: Date.now,
    },
});

// Middleware to update the updatedAt field before saving
lessonSchema.pre('save', function(next) {
    this.updatedAt = Date.now();
    next();
});

const Lesson = mongoose.model('Lesson', lessonSchema);

module.exports = Lesson;