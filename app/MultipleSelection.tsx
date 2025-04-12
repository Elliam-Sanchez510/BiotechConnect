import { questions } from "@/app/utils/dataSelections";
import QuestionCard from "@/app/screens/QuestionCard";
import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";

function getRandomQuestions(arr: typeof questions, count: number) {
  const shuffled = [...arr].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
}

const MultipleSelection = (): JSX.Element => {
  const [shuffledQuestions] = useState(() => getRandomQuestions(questions, 10));
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isFinished, setIsFinished] = useState(false);
  const [score, setScore] = useState(0);

  const handleAnswer = (option: string) => {
    setSelectedOption(option);
    if (option === shuffledQuestions[currentQuestion].correctAnswer) {
      setScore(score + 1);
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestion < shuffledQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedOption(null);
    } else {
      setIsFinished(true);
    }
  };

  return (
    <View style={styles.container}>
      {isFinished ? (
        <View style={styles.resultContainer}>
          <Text style={styles.resultText}>🎉 ¡Juego terminado! 🎉</Text>
          <Text style={styles.resultText}>
            Tu puntaje: {score} / {shuffledQuestions.length}
          </Text>
        </View>
      ) : (
        <>
          <QuestionCard
            question={shuffledQuestions[currentQuestion].question}
            options={shuffledQuestions[currentQuestion].options}
            correctAnswer={shuffledQuestions[currentQuestion].correctAnswer}
            selectedOption={selectedOption}
            onSelect={handleAnswer}
          />
          {selectedOption && (
            <TouchableOpacity
              style={[
                styles.nextButton,
                selectedOption ===
                shuffledQuestions[currentQuestion].correctAnswer
                  ? styles.correctButton
                  : styles.incorrectButton,
              ]}
              onPress={handleNextQuestion}>
              <Text style={styles.nextButtonText}>Siguiente pregunta</Text>
            </TouchableOpacity>
          )}
        </>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
    padding: 20,
  },
  nextButton: {
    padding: 15,
    borderRadius: 10,
    marginTop: 20,
    width: "80%",
    alignItems: "center",
  },
  correctButton: {
    backgroundColor: "#4CAF50", // Verde para respuestas correctas
  },
  incorrectButton: {
    backgroundColor: "#F44336", // Rojo para respuestas incorrectas
  },
  nextButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  resultContainer: {
    alignItems: "center",
  },
  resultText: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
    textAlign: "center",
  },
});

export default MultipleSelection;
