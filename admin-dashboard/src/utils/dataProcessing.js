// This file contains utility functions for processing data in the admin dashboard of the web development mastery platform.

export const formatCourseData = (courses) => {
    return courses.map(course => ({
        id: course.id,
        title: course.title,
        description: course.description,
        createdAt: new Date(course.createdAt).toLocaleDateString(),
        updatedAt: new Date(course.updatedAt).toLocaleDateString(),
        status: course.isActive ? 'Active' : 'Inactive'
    }));
};

export const calculateUserEngagement = (userData) => {
    const totalCourses = userData.courses.length;
    const completedCourses = userData.courses.filter(course => course.completed).length;
    return {
        totalCourses,
        completedCourses,
        engagementRate: totalCourses > 0 ? (completedCourses / totalCourses) * 100 : 0
    };
};

export const sortCoursesByDate = (courses, order = 'desc') => {
    return courses.sort((a, b) => {
        const dateA = new Date(a.createdAt);
        const dateB = new Date(b.createdAt);
        return order === 'asc' ? dateA - dateB : dateB - dateA;
    });
};