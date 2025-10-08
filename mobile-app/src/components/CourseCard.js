import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const CourseCard = ({ course, onSelect }) => {
  return (
    <TouchableOpacity style={styles.card} onPress={() => onSelect(course.id)}>
      <View style={styles.content}>
        <Text style={styles.title}>{course.title}</Text>
        <Text style={styles.description}>{course.description}</Text>
        <Text style={styles.level}>{course.level}</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 8,
    elevation: 3,
    margin: 10,
    padding: 15,
  },
  content: {
    flexDirection: 'column',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  description: {
    fontSize: 14,
    color: '#666',
    marginVertical: 5,
  },
  level: {
    fontSize: 12,
    color: '#999',
  },
});

export default CourseCard;