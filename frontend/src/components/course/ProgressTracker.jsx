import React from 'react';
import { useProgress } from '../../../hooks/useProgress';
import './ProgressTracker.css';

const ProgressTracker = () => {
    const { totalLessons, completedLessons } = useProgress();

    const progressPercentage = (completedLessons / totalLessons) * 100;

    return (
        <div className="progress-tracker">
            <h2>Course Progress</h2>
            <div className="progress-bar">
                <div
                    className="progress-fill"
                    style={{ width: `${progressPercentage}%` }}
                ></div>
            </div>
            <div className="progress-info">
                <span>{completedLessons} of {totalLessons} lessons completed</span>
                <span>{progressPercentage.toFixed(2)}% completed</span>
            </div>
        </div>
    );
};

export default ProgressTracker;