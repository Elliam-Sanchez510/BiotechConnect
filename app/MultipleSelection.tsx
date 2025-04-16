import { questions } from "@/app/utils/dataSelections";
import QuestionCard from "@/app/screens/QuestionCard";
import { View, Text, StyleSheet } from "react-native";
import { useState } from "react";
import StartScreen from "./screens/MultipleSelection/StartScreen";
import ProgressBar from "./screens/MultipleSelection/ProgressBar";
import AnswerFeedback from "./screens/MultipleSelection/CorrectAnswer";

function getRandomQuestions(arr: typeof questions, count: number) {
  const shuffled = [...arr].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
}

const MultipleSelection = (): JSX.Element => {
  const [gameStarted, setGameStarted] = useState(false);
  const [shuffledQuestions] = useState(() => getRandomQuestions(questions, 10));
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isFinished, setIsFinished] = useState(false);
  const [score, setScore] = useState(0);

  const handleStartGame = () => {
    setGameStarted(true);
  };

  const handleAnswer = (option: string) => {
    setSelectedOption(option);
    if (option === shuffledQuestions[currentQuestion].correctAnswer) {
      setScore(score + 1);
    }
  };

  const handleContinue = () => {
    if (currentQuestion < shuffledQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedOption(null);
    } else {
      setIsFinished(true);
    }
  };

  const isCorrect = selectedOption === shuffledQuestions[currentQuestion].correctAnswer;
  const isLastQuestion = currentQuestion === shuffledQuestions.length - 1;

  if (!gameStarted) {
    return <StartScreen onStart={handleStartGame} />;
  }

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
          <ProgressBar
            current={currentQuestion + 1}
            total={shuffledQuestions.length}
          />

          <QuestionCard
            question={shuffledQuestions[currentQuestion].question}
            options={shuffledQuestions[currentQuestion].options}
            correctAnswer={shuffledQuestions[currentQuestion].correctAnswer}
            selectedOption={selectedOption}
            onSelect={handleAnswer}
          />

          {selectedOption && (
            <AnswerFeedback
              isCorrect={isCorrect}
              correctAnswer={shuffledQuestions[currentQuestion].correctAnswer}
              onContinue={handleContinue}
              isLastQuestion={isLastQuestion}
            />
          )}
        </>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'flex-start',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    paddingTop: 20,
  },
  resultContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
    borderRadius: 10,
    width: '90%',
    marginTop: '30%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  resultText: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
    color: '#333',
  },
});

export default MultipleSelection;