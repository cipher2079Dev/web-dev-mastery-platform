import React from 'react';
import { useAnalytics } from '../hooks/useAnalytics';
import Header from '../components/common/Header';
import Footer from '../components/common/Footer';
import LoadingSpinner from '../components/common/LoadingSpinner';

const AnalyticsPage = () => {
    const { data, loading, error } = useAnalytics();

    if (loading) {
        return <LoadingSpinner />;
    }

    if (error) {
        return <div>Error loading analytics data.</div>;
    }

    return (
        <div className="analytics-page">
            <Header />
            <main>
                <h1>Analytics Dashboard</h1>
                <section>
                    <h2>User Engagement</h2>
                    <p>Total Users: {data.totalUsers}</p>
                    <p>Active Users: {data.activeUsers}</p>
                    <p>New Signups: {data.newSignups}</p>
                </section>
                <section>
                    <h2>Course Performance</h2>
                    <p>Completed Courses: {data.completedCourses}</p>
                    <p>Average Completion Rate: {data.averageCompletionRate}%</p>
                </section>
                <section>
                    <h2>Revenue Reports</h2>
                    <p>Total Revenue: ${data.totalRevenue}</p>
                    <p>Monthly Revenue: ${data.monthlyRevenue}</p>
                </section>
            </main>
            <Footer />
        </div>
    );
};

export default AnalyticsPage;