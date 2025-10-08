// This file contains a custom hook for tracking analytics in the admin dashboard of the web development mastery platform.

import { useEffect, useState } from 'react';
import { fetchAnalyticsData } from '../utils/adminApi';

const useAnalytics = () => {
    const [analyticsData, setAnalyticsData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const getAnalyticsData = async () => {
            try {
                const data = await fetchAnalyticsData();
                setAnalyticsData(data);
            } catch (err) {
                setError(err);
            } finally {
                setLoading(false);
            }
        };

        getAnalyticsData();
    }, []);

    return { analyticsData, loading, error };
};

export default useAnalytics;