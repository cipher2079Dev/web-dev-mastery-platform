import React, { useEffect, useState } from 'react';
import CourseManager from '../components/CourseManager';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { fetchCourses } from '../utils/adminApi';

const CoursesPage = () => {
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const loadCourses = async () => {
            try {
                const data = await fetchCourses();
                setCourses(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        loadCourses();
    }, []);

    if (loading) {
        return <LoadingSpinner />;
    }

    if (error) {
        return <div>Error: {error}</div>;
    }

    return (
        <div className="courses-page">
            <h1>Manage Courses</h1>
            <CourseManager courses={courses} />
        </div>
    );
};

export default CoursesPage;