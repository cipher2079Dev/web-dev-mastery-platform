import React from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';

const HomeScreen = ({ navigation }) => {
  const handleStartCourse = () => {
    navigation.navigate('CourseScreen');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome to Web Dev Mastery!</Text>
      <Text style={styles.subtitle}>Your journey to mastering web development starts here.</Text>
      <Button title="Start Course" onPress={handleStartCourse} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 16,
    textAlign: 'center',
  },
});

export default HomeScreen;