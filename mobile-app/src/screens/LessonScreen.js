import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import LessonPlayer from '../components/course/LessonPlayer';
import CodeEditor from '../components/course/CodeEditor';
import ProgressTracker from '../components/course/ProgressTracker';
import QuizComponent from '../components/course/QuizComponent';

const LessonScreen = ({ route }) => {
    const { lesson } = route.params;

    return (
        <ScrollView style={styles.container}>
            <Text style={styles.title}>{lesson.title}</Text>
            <LessonPlayer videoUrl={lesson.videoUrl} />
            <CodeEditor starterCode={lesson.starterCode} />
            <ProgressTracker progress={lesson.progress} />
            <QuizComponent quiz={lesson.quiz} />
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
        marginBottom: 16,
    },
});

export default LessonScreen;