import React, { useState } from 'react';
import { Modal, View, Text, Button, StyleSheet } from 'react-native';

const QuizModal = ({ visible, onClose, quizData }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [score, setScore] = useState(0);

  const handleAnswerSelect = (answer) => {
    setSelectedAnswer(answer);
  };

  const handleNextQuestion = () => {
    if (selectedAnswer === quizData[currentQuestionIndex].correctAnswer) {
      setScore(score + 1);
    }
    setSelectedAnswer(null);
    setCurrentQuestionIndex(currentQuestionIndex + 1);
  };

  const handleFinishQuiz = () => {
    onClose(score);
  };

  return (
    <Modal visible={visible} animationType="slide">
      <View style={styles.container}>
        {currentQuestionIndex < quizData.length ? (
          <>
            <Text style={styles.question}>
              {quizData[currentQuestionIndex].question}
            </Text>
            {quizData[currentQuestionIndex].answers.map((answer, index) => (
              <Button
                key={index}
                title={answer}
                onPress={() => handleAnswerSelect(answer)}
                color={selectedAnswer === answer ? 'blue' : 'gray'}
              />
            ))}
            <Button
              title="Next"
              onPress={handleNextQuestion}
              disabled={selectedAnswer === null}
            />
          </>
        ) : (
          <>
            <Text style={styles.result}>
              Your score: {score} out of {quizData.length}
            </Text>
            <Button title="Finish" onPress={handleFinishQuiz} />
          </>
        )}
        <Button title="Close" onPress={onClose} />
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
  },
  question: {
    fontSize: 18,
    marginBottom: 20,
  },
  result: {
    fontSize: 22,
    marginBottom: 20,
  },
});

export default QuizModal;