import React from 'react';
import Header from '../components/common/Header';
import Sidebar from '../components/common/Sidebar';
import Footer from '../components/common/Footer';
import CourseManager from '../components/CourseManager';
import UserAnalytics from '../components/UserAnalytics';
import ContentEditor from '../components/ContentEditor';
import RevenueReports from '../components/RevenueReports';
import './dashboard.css';

const DashboardPage = () => {
    return (
        <div className="dashboard-container">
            <Header />
            <div className="dashboard-content">
                <Sidebar />
                <main className="main-content">
                    <h1>Admin Dashboard</h1>
                    <CourseManager />
                    <UserAnalytics />
                    <ContentEditor />
                    <RevenueReports />
                </main>
            </div>
            <Footer />
        </div>
    );
};

export default DashboardPage;