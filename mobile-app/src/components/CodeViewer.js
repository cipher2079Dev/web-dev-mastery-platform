import React from 'react';
import { StyleSheet, View, Text, ScrollView } from 'react-native';

const CodeViewer = ({ code }) => {
  return (
    <View style={styles.container}>
      <ScrollView>
        <Text style={styles.codeText}>{code}</Text>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  codeText: {
    fontFamily: 'monospace',
    fontSize: 16,
    color: '#333',
  },
});

export default CodeViewer;