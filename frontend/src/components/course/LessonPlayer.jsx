import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { fetchLessonData } from '../../utils/api';
import LoadingSpinner from '../common/LoadingSpinner';
import CodeEditor from './CodeEditor';
import QuizComponent from './QuizComponent';

const LessonPlayer = () => {
    const { lessonId } = useParams();
    const [lessonData, setLessonData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const getLessonData = async () => {
            try {
                const data = await fetchLessonData(lessonId);
                setLessonData(data);
            } catch (error) {
                console.error('Error fetching lesson data:', error);
            } finally {
                setLoading(false);
            }
        };

        getLessonData();
    }, [lessonId]);

    if (loading) {
        return <LoadingSpinner />;
    }

    return (
        <div className="lesson-player">
            <h1>{lessonData.title}</h1>
            <p>{lessonData.description}</p>
            <div className="lesson-content">
                <h2>Lesson Content</h2>
                <div dangerouslySetInnerHTML={{ __html: lessonData.content }} />
            </div>
            <CodeEditor starterCode={lessonData.starterCode} />
            <QuizComponent quiz={lessonData.quiz} />
        </div>
    );
};

export default LessonPlayer;