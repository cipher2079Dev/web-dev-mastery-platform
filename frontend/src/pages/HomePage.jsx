import React from 'react';
import Header from '../components/common/Header';
import Footer from '../components/common/Footer';
import CourseCard from '../components/course/CourseCard';
import { useCourses } from '../hooks/useCourse';

const HomePage = () => {
    const { courses, loading, error } = useCourses();

    if (loading) return <div>Loading...</div>;
    if (error) return <div>Error loading courses.</div>;

    return (
        <div>
            <Header />
            <main>
                <h1>Welcome to the Web Development Mastery Platform</h1>
                <p>Learn CSS, HTML, and JavaScript with our comprehensive courses.</p>
                <section>
                    <h2>Available Courses</h2>
                    <div className="course-grid">
                        {courses.map(course => (
                            <CourseCard key={course.id} course={course} />
                        ))}
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
};

export default HomePage;