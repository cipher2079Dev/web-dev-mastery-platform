import React from 'react';
import { useParams } from 'react-router-dom';
import Header from '../components/common/Header';
import Footer from '../components/common/Footer';
import CourseCard from '../components/course/CourseCard';
import ProgressTracker from '../components/course/ProgressTracker';
import LessonPlayer from '../components/course/LessonPlayer';
import { useCourse } from '../hooks/useCourse';

const CoursePage = () => {
    const { courseId } = useParams();
    const { course, lessons, loading, error } = useCourse(courseId);

    if (loading) return <div>Loading...</div>;
    if (error) return <div>Error loading course: {error.message}</div>;

    return (
        <div className="course-page">
            <Header />
            <main>
                <CourseCard course={course} />
                <ProgressTracker lessons={lessons} />
                <LessonPlayer lessons={lessons} />
            </main>
            <Footer />
        </div>
    );
};

export default CoursePage;