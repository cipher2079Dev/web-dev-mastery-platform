import React from 'react';
import Header from '../components/common/Header';
import Footer from '../components/common/Footer';
import Sidebar from '../components/common/Sidebar';
import CourseCard from '../components/course/CourseCard';
import { useAuth } from '../hooks/useAuth';
import { useCourse } from '../hooks/useCourse';

const DashboardPage = () => {
    const { user } = useAuth();
    const { courses } = useCourse();

    return (
        <div className="dashboard-page">
            <Header />
            <div className="dashboard-content">
                <Sidebar />
                <main>
                    <h1>Welcome, {user.name}!</h1>
                    <h2>Your Courses</h2>
                    <div className="course-list">
                        {courses.map(course => (
                            <CourseCard key={course.id} course={course} />
                        ))}
                    </div>
                </main>
            </div>
            <Footer />
        </div>
    );
};

export default DashboardPage;