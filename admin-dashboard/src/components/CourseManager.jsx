import React, { useState, useEffect } from 'react';
import { fetchCourses, deleteCourse } from '../utils/adminApi';
import CourseCard from '../components/course/CourseCard';

const CourseManager = () => {
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const loadCourses = async () => {
            try {
                const fetchedCourses = await fetchCourses();
                setCourses(fetchedCourses);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        loadCourses();
    }, []);

    const handleDelete = async (courseId) => {
        try {
            await deleteCourse(courseId);
            setCourses(courses.filter(course => course.id !== courseId));
        } catch (err) {
            setError(err.message);
        }
    };

    if (loading) {
        return <div>Loading courses...</div>;
    }

    if (error) {
        return <div>Error: {error}</div>;
    }

    return (
        <div className="course-manager">
            <h2>Course Manager</h2>
            <div className="course-list">
                {courses.map(course => (
                    <CourseCard 
                        key={course.id} 
                        course={course} 
                        onDelete={handleDelete} 
                    />
                ))}
            </div>
        </div>
    );
};

export default CourseManager;