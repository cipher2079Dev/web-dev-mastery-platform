// This file contains utility functions to assist with various tasks in the mobile app.

export const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
};

export const calculateProgress = (completedLessons, totalLessons) => {
    if (totalLessons === 0) return 0;
    return (completedLessons / totalLessons) * 100;
};

export const debounce = (func, delay) => {
    let timeoutId;
    return (...args) => {
        if (timeoutId) clearTimeout(timeoutId);
        timeoutId = setTimeout(() => {
            func.apply(null, args);
        }, delay);
    };
};