import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

interface QuestionCardProps {
  question: string;
  options: string[];
  correctAnswer: string;
  selectedOption: string | null;
  onSelect: (option: string) => void;
  isReviewMode?: boolean;
  isCorrect?: boolean;
  disabled?: boolean;  // Agregar esta línea para que la propiedad disabled sea aceptada
}

const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  options,
  correctAnswer,
  selectedOption,
  onSelect,
  isReviewMode = false,
  isCorrect = false,
  disabled = false, // Definir disabled con valor predeterminado como false
}) => {
  return (
    <View style={styles.card}>
      <Text style={styles.question}>{question}</Text>
      {options.map((option, index) => {
        const isSelected = selectedOption === option;
        const isCorrectOption = option === correctAnswer;

        return (
          <TouchableOpacity
            key={index}
            style={[
              styles.option,
              isSelected && {
                backgroundColor: isCorrectOption ? "green" : "red",
              },
            ]}
            onPress={() => onSelect(option)}
            disabled={disabled}  // Aquí usas la propiedad disabled
          >
            <Text style={styles.optionText}>{option}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};


const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 10,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 5,
    elevation: 3,
    width: "90%",
    marginBottom: 20,
    alignSelf: "center",
  },
  question: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
    textAlign: "center",
  },
  option: {
    backgroundColor: "#1e88e5",
    padding: 10,
    borderRadius: 5,
    marginVertical: 5,
    alignItems: "center",
  },
  optionText: {
    color: "#fff",
    fontSize: 16,
  },
  correctAnswerMessage: {
    marginTop: 10,
    color: "green",
    fontWeight: "bold",
    textAlign: "center",
  },
});

export default QuestionCard;
