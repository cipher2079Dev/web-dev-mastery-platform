# API Documentation for Web Dev Mastery Platform

## Overview

This document provides a comprehensive overview of the API endpoints available for the Web Dev Mastery Platform. The API is designed to facilitate communication between the frontend and backend services, allowing for seamless interaction with course content, user authentication, and payment processing.

## Base URL

The base URL for all API requests is:

```
https://api.webdevmastery.com/v1
```

## Authentication

All API requests require authentication via a Bearer token. The token should be included in the Authorization header of each request.

### Example:

```
Authorization: Bearer YOUR_ACCESS_TOKEN
```

## Endpoints

### 1. User Authentication

#### POST /auth/login

- **Description**: Authenticates a user and returns an access token.
- **Request Body**:
  ```json
  {
    "email": "user@example.com",
    "password": "yourpassword"
  }
  ```
- **Response**:
  - **200 OK**: Returns the access token.
  - **401 Unauthorized**: Invalid credentials.

#### POST /auth/signup

- **Description**: Registers a new user.
- **Request Body**:
  ```json
  {
    "name": "John Doe",
    "email": "user@example.com",
    "password": "yourpassword"
  }
  ```
- **Response**:
  - **201 Created**: User successfully registered.
  - **400 Bad Request**: Validation errors.

### 2. Courses

#### GET /courses

- **Description**: Retrieves a list of all courses.
- **Response**:
  - **200 OK**: Returns an array of course objects.

#### GET /courses/:id

- **Description**: Retrieves details of a specific course.
- **Response**:
  - **200 OK**: Returns the course object.
  - **404 Not Found**: Course not found.

### 3. Lessons

#### GET /courses/:courseId/lessons

- **Description**: Retrieves all lessons for a specific course.
- **Response**:
  - **200 OK**: Returns an array of lesson objects.

#### GET /courses/:courseId/lessons/:lessonId

- **Description**: Retrieves details of a specific lesson.
- **Response**:
  - **200 OK**: Returns the lesson object.
  - **404 Not Found**: Lesson not found.

### 4. Progress Tracking

#### POST /progress

- **Description**: Updates the user's progress for a specific lesson.
- **Request Body**:
  ```json
  {
    "lessonId": "lesson123",
    "completed": true
  }
  ```
- **Response**:
  - **200 OK**: Progress updated successfully.
  - **404 Not Found**: Lesson not found.

### 5. Payments

#### POST /payments/checkout

- **Description**: Initiates a payment process for course enrollment.
- **Request Body**:
  ```json
  {
    "courseId": "course123",
    "paymentMethod": "credit_card",
    "amount": 99.99
  }
  ```
- **Response**:
  - **200 OK**: Payment processed successfully.
  - **400 Bad Request**: Payment failed.

## Error Handling

All API responses include an error message in the event of a failure. The structure is as follows:

```json
{
  "error": {
    "code": "ERROR_CODE",
    "message": "Error description."
  }
}
```

## Conclusion

This API documentation serves as a guide for developers to integrate with the Web Dev Mastery Platform. For further assistance, please refer to the support section or contact the development team.