import React from 'react';
import { useParams } from 'react-router-dom';
import LessonPlayer from '../components/course/LessonPlayer';
import ProgressTracker from '../components/course/ProgressTracker';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { useCourse } from '../hooks/useCourse';

const LessonPage = () => {
    const { lessonId } = useParams();
    const { lesson, loading, error } = useCourse(lessonId);

    if (loading) {
        return <LoadingSpinner />;
    }

    if (error) {
        return <div>Error loading lesson: {error.message}</div>;
    }

    return (
        <div className="lesson-page">
            <h1>{lesson.title}</h1>
            <ProgressTracker currentLesson={lessonId} />
            <LessonPlayer videoUrl={lesson.videoUrl} />
            <div className="lesson-content">
                <h2>Lesson Content</h2>
                <p>{lesson.content}</p>
            </div>
        </div>
    );
};

export default LessonPage;