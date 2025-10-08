// This file contains a custom React hook for tracking user progress in the course. 

import { useState, useEffect } from 'react';

// Custom hook to manage course progress
const useProgress = (courseId) => {
    const [progress, setProgress] = useState(0);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProgress = async () => {
            setLoading(true);
            try {
                const response = await fetch(`/api/progress/${courseId}`);
                const data = await response.json();
                setProgress(data.progress);
            } catch (error) {
                console.error("Error fetching progress:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchProgress();
    }, [courseId]);

    const updateProgress = (newProgress) => {
        setProgress(newProgress);
        // Optionally, send the updated progress to the server
        fetch(`/api/progress/${courseId}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ progress: newProgress }),
        });
    };

    return { progress, loading, updateProgress };
};

export default useProgress;