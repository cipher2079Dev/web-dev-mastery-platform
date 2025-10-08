import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { fetchCourseDetails } from '../services/api';
import CourseCard from '../components/CourseCard';
import LoadingSpinner from '../components/common/LoadingSpinner';

const CourseScreen = ({ route }) => {
    const { courseId } = route.params;
    const [course, setCourse] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const getCourseDetails = async () => {
            try {
                const data = await fetchCourseDetails(courseId);
                setCourse(data);
            } catch (error) {
                console.error("Error fetching course details:", error);
            } finally {
                setLoading(false);
            }
        };

        getCourseDetails();
    }, [courseId]);

    if (loading) {
        return <LoadingSpinner />;
    }

    return (
        <ScrollView style={styles.container}>
            {course ? (
                <>
                    <Text style={styles.title}>{course.title}</Text>
                    <Text style={styles.description}>{course.description}</Text>
                    {course.lessons.map((lesson) => (
                        <CourseCard key={lesson.id} lesson={lesson} />
                    ))}
                </>
            ) : (
                <Text style={styles.error}>Course not found.</Text>
            )}
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 16,
        backgroundColor: '#fff',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 8,
    },
    description: {
        fontSize: 16,
        marginBottom: 16,
    },
    error: {
        fontSize: 18,
        color: 'red',
        textAlign: 'center',
    },
});

export default CourseScreen;