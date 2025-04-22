import { questions } from "@/app/utils/dataSelections";
import QuestionCard from "@/app/screens/QuestionCard";
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from "react-native";
import { useState, useEffect } from "react";
import AsyncStorage from '@react-native-async-storage/async-storage';
import ProgressBar from "./screens/seleccionMultiple/ProgressBar";
import AnswerFeedback from "./screens/seleccionMultiple/CorrectAnswer";

const LEVELS = [
  { id: 1, name: "Principiante", color: "#4CAF50" },
  { id: 2, name: "Intermedio", color: "#FFC107" },
  { id: 3, name: "Avanzado", color: "#F44336" }
];

const questionsPerLevel = 10;
const levelQuestions = [
  questions.slice(0, 10),
  questions.slice(10, 20),
  questions.slice(20, 30)
];

const SeleccionMultiple = () => {
  const [currentLevel, setCurrentLevel] = useState<number | null>(null);
  const [unlockedLevels, setUnlockedLevels] = useState<number>(1);
  const [gameState, setGameState] = useState<'level-select' | 'playing' | 'review'>('level-select');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [wrongAnswers, setWrongAnswers] = useState<any[]>([]);
  const [shuffledQuestions, setShuffledQuestions] = useState<any[]>([]);
  const [reviewQuestions, setReviewQuestions] = useState<any[]>([]);
  const [remainingQuestions, setRemainingQuestions] = useState<any[]>([]);
  const [isReviewComplete, setIsReviewComplete] = useState(false);

  useEffect(() => {
    const loadProgress = async () => {
      const savedLevel = await AsyncStorage.getItem('unlockedLevels');
      if (savedLevel) setUnlockedLevels(parseInt(savedLevel));
    };
    loadProgress();
  }, []);

  const startLevel = (level: number) => {
    setCurrentLevel(level);
    const shuffled = [...levelQuestions[level - 1]].sort(() => 0.5 - Math.random());
    setShuffledQuestions(shuffled);
    setGameState('playing');
    setCurrentQuestionIndex(0);
    setWrongAnswers([]);
    setReviewQuestions([]);
    setRemainingQuestions([]);
    setSelectedOption(null);
    setIsReviewComplete(false);
  };

  const handleAnswer = (option: string) => {
    setSelectedOption(option);
    const currentQuestion = shuffledQuestions[currentQuestionIndex];

    if (option !== currentQuestion.correctAnswer &&
      !wrongAnswers.some(q => q.question === currentQuestion.question)) {
      setWrongAnswers([...wrongAnswers, currentQuestion]);
    }
  };

  const handleContinue = () => {
    if (currentQuestionIndex < shuffledQuestions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedOption(null);
    } else {
      prepareReviewSession();
    }
  };

  const handleReviewAnswer = (option: string) => {
    const currentQuestion = reviewQuestions[currentQuestionIndex];
    setSelectedOption(option);

    if (option === currentQuestion.correctAnswer) {
      const updatedRemaining = remainingQuestions.filter(
        q => q.question !== currentQuestion.question
      );
      setRemainingQuestions(updatedRemaining);

      if (updatedRemaining.length === 0) {
        setIsReviewComplete(true);
      } else if (currentQuestionIndex < reviewQuestions.length - 1) {
        setCurrentQuestionIndex(currentQuestionIndex + 1);
      } else {
        const newShuffled = [...updatedRemaining].sort(() => 0.5 - Math.random());
        setReviewQuestions(newShuffled);
        setCurrentQuestionIndex(0);
      }
    }
  };

  const prepareReviewSession = () => {
    if (wrongAnswers.length > 0) {
      const shuffledWrongAnswers = [...wrongAnswers].sort(() => 0.5 - Math.random());
      setReviewQuestions(shuffledWrongAnswers);
      setRemainingQuestions(shuffledWrongAnswers);
      setCurrentQuestionIndex(0);
      setGameState('review');
      setIsReviewComplete(false);
    } else {
      completeLevel();
    }
  };

  const completeLevel = async () => {
    if (currentLevel === unlockedLevels) {
      const newUnlockedLevel = Math.min(unlockedLevels + 1, LEVELS.length);
      setUnlockedLevels(newUnlockedLevel);
      await AsyncStorage.setItem('unlockedLevels', newUnlockedLevel.toString());
    }
    setGameState('level-select');
  };

  const renderLevelSelect = () => (
    <View style={styles.levelSelectionContainer}>
      <Text style={styles.levelSelectionTitle}>Selecciona un Nivel</Text>
      {LEVELS.map(level => (
        <TouchableOpacity
          key={level.id}
          style={[
            styles.levelButton,
            {
              backgroundColor: level.color,
              opacity: level.id <= unlockedLevels ? 1 : 0.6
            }
          ]}
          onPress={() => level.id <= unlockedLevels && startLevel(level.id)}
          disabled={level.id > unlockedLevels}
        >
          <Text style={styles.levelButtonText}>{level.name}</Text>
          {level.id > unlockedLevels && (
            <Text style={styles.lockedText}>🔒 Completar nivel {level.id - 1} para desbloquear</Text>
          )}
        </TouchableOpacity>
      ))}
    </View>
  );

  const renderGame = () => {
    const currentQuestion = gameState === 'playing'
      ? shuffledQuestions[currentQuestionIndex]
      : reviewQuestions[currentQuestionIndex];

    const isCorrect = selectedOption === currentQuestion?.correctAnswer;
    const isLastQuestion = gameState === 'playing'
      ? currentQuestionIndex === shuffledQuestions.length - 1
      : remainingQuestions.length <= 1;

    return (
      <View style={styles.gameContainer}>
        <View style={styles.levelHeader}>
          <Text style={styles.levelTitle}>
            {gameState === 'review'
              ? `Repaso: ${reviewQuestions.length - remainingQuestions.length}/${reviewQuestions.length}`
              : `Nivel ${currentLevel}: ${LEVELS[currentLevel! - 1].name}`
            }
          </Text>
          <ProgressBar
            current={gameState === 'playing'
              ? currentQuestionIndex + 1
              : reviewQuestions.length - remainingQuestions.length}
            total={gameState === 'playing'
              ? shuffledQuestions.length
              : reviewQuestions.length}
            color={LEVELS[currentLevel! - 1].color}
          />
        </View>

        <QuestionCard
          question={currentQuestion.question}
          options={currentQuestion.options}
          correctAnswer={currentQuestion.correctAnswer}
          selectedOption={selectedOption}
          onSelect={gameState === 'playing' ? handleAnswer : handleReviewAnswer}
          disabled={isReviewComplete}
        />

        {selectedOption && (
          <AnswerFeedback
            isCorrect={isCorrect}
            correctAnswer={currentQuestion.correctAnswer}
            onContinue={() => {
              if (gameState === 'playing') {
                handleContinue();
              } else if (isReviewComplete) {
                completeLevel();
              } else {
                handleReviewAnswer(selectedOption);
              }
            }}
            isLastQuestion={isLastQuestion}
            showContinue={gameState === 'playing' || isCorrect || isReviewComplete}
            isReviewMode={gameState === 'review'}
            remainingQuestions={remainingQuestions.length}
            isReviewComplete={isReviewComplete}
          />
        )}
      </View>
    );
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {gameState === 'level-select' && renderLevelSelect()}
      {(gameState === 'playing' || gameState === 'review') && renderGame()}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#f5f5f5',
  },
  levelSelectionContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  levelSelectionTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 30,
    color: '#333',
  },
  levelButton: {
    width: '80%',
    padding: 20,
    borderRadius: 10,
    marginVertical: 10,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  levelButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  lockedText: {
    color: 'white',
    fontSize: 12,
    marginTop: 5,
    fontStyle: 'italic',
  },
  gameContainer: {
    flex: 1,
    padding: 20,
    paddingTop: 40,
  },
  levelHeader: {
    marginBottom: 20,
  },
  levelTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
    textAlign: 'center',
  },
});

export default SeleccionMultiple;
