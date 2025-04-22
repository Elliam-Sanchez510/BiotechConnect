import Instructions from "@/app/screens/falsoVerdadero/Instructions";
import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import trueOrFalseData from "./utils/TrueOrFalseData";
import { FontAwesome } from "@expo/vector-icons";

const TrueOrFalseGame = (): JSX.Element => {
  const [gameStarted, setGameStarted] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswer, setUserAnswer] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [score, setScore] = useState(0);

  const handleAnswer = (answer: string) => {
    const correct = trueOrFalseData[currentIndex].answer === answer;
    setUserAnswer(answer);
    setIsCorrect(correct);
    if (correct) setScore(score + 1);
  };

  const handleNextQuestion = () => {
    if (currentIndex < trueOrFalseData.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setUserAnswer(null);
      setIsCorrect(null);
    }
  };

  const handleFinishGame = () => {
    alert(
      `🎉 ¡Juego terminado!\n\nTu puntuación final es ${score} de ${trueOrFalseData.length}`
    );
  };

  const startGame = () => setGameStarted(true);

  const currentQuestion = trueOrFalseData[currentIndex];

  const progress =
    (currentIndex + (userAnswer ? 1 : 0)) / trueOrFalseData.length;

  return (
    <ScrollView style={styles.container}>
      {!gameStarted ? (
        <View style={styles.instructionsContainer}>
          <Instructions />
          <TouchableOpacity style={styles.startButton} onPress={startGame}>
            <Text style={styles.startButtonText}>🚀 Comenzar Juego</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View>
          <View style={styles.progressBar}>
            <View
              style={[styles.progressFill, { width: `${progress * 100}%` }]}
            />
          </View>

          <Text style={styles.title}>🧪 Juego de Falso o Verdadero</Text>

          <View style={styles.questionContainer}>
            <Text style={styles.question}>Pregunta {currentIndex + 1}:</Text>
            <Text style={styles.text}>{currentQuestion.question}</Text>

            {userAnswer === null && (
              <View style={styles.buttonContainer}>
                <TouchableOpacity
                  style={[styles.answerButton, { backgroundColor: "#2196F3" }]}
                  onPress={() => handleAnswer("Verdadero")}>
                  <Text style={styles.answerButtonText}>Verdadero</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.answerButton, { backgroundColor: "#f44336" }]}
                  onPress={() => handleAnswer("Falso")}>
                  <Text style={styles.answerButtonText}>Falso</Text>
                </TouchableOpacity>
              </View>
            )}

            {userAnswer && (
              <View style={styles.feedbackContainer}>
                <FontAwesome
                  name={isCorrect ? "check-circle" : "times-circle"}
                  size={22}
                  color={isCorrect ? "green" : "red"}
                  style={{ marginRight: 8 }}
                />
                <Text
                  style={[
                    styles.feedbackText,
                    { color: isCorrect ? "green" : "red" },
                  ]}>
                  {isCorrect ? "¡Correcto!" : "Incorrecto."}
                </Text>
              </View>
            )}

            {userAnswer && (
              <Text style={styles.explanation}>
                📚 Explicación: {currentQuestion.explanation}
              </Text>
            )}
          </View>

          {userAnswer && currentIndex < trueOrFalseData.length - 1 && (
            <TouchableOpacity
              style={styles.nextButton}
              onPress={handleNextQuestion}>
              <Text style={styles.nextButtonText}>➡️ Siguiente pregunta</Text>
            </TouchableOpacity>
          )}

          {currentIndex === trueOrFalseData.length - 1 && userAnswer && (
            <TouchableOpacity
              style={styles.nextButton}
              onPress={handleFinishGame}>
              <Text style={styles.nextButtonText}>🏁 Terminar juego</Text>
            </TouchableOpacity>
          )}

          <Text style={styles.score}>
            🔢 Puntuación: {score} de {trueOrFalseData.length}
          </Text>
        </View>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f9f9f9",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 16,
    color: "#333",
    textAlign: "center",
  },
  instructionsContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 40,
  },
  questionContainer: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 16,
    elevation: 5,
    marginBottom: 20,
  },
  question: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 8,
    color: "#333",
  },
  text: {
    fontSize: 16,
    marginBottom: 12,
    color: "#444",
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
  },
  answerButton: {
    flex: 1,
    paddingVertical: 12,
    marginHorizontal: 5,
    borderRadius: 10,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  answerButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  feedbackContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 10,
  },
  feedbackText: {
    fontSize: 16,
    fontWeight: "600",
  },
  explanation: {
    fontSize: 14,
    color: "#555",
    marginTop: 10,
    lineHeight: 20,
  },
  score: {
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 20,
    textAlign: "center",
    color: "#333",
  },
  startButton: {
    backgroundColor: "#4CAF50",
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderRadius: 12,
    elevation: 5,
    marginTop: 30,
  },
  startButtonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
  },
  nextButton: {
    backgroundColor: "#2196F3",
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: "center",
    marginVertical: 16,
    elevation: 3,
  },
  nextButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  progressBar: {
    height: 10,
    backgroundColor: "#e0e0e0",
    borderRadius: 5,
    overflow: "hidden",
    marginBottom: 16,
  },
  progressFill: {
    height: "100%",
    backgroundColor: "#2196F3",
  },
});

export default TrueOrFalseGame;
