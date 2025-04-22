import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { MaterialIcons, Ionicons } from '@expo/vector-icons';

interface AnswerFeedbackProps {
    isCorrect: boolean;
    correctAnswer: string;
    onContinue: () => void;
    isLastQuestion: boolean;
    showContinue?: boolean;
    isReviewMode?: boolean;
    remainingQuestions?: number;
    isReviewComplete?: boolean;
}

const correctMessages = [
    "¡Así se hace!",
    "¡Bien hecho!",
    "¡Buen trabajo!",
    "¡Correcto!",
    "¡Excelente!",
    "¡Perfecto!",
    "¡Genial!",
    "¡Maravilloso!"
];

const reviewMessages = [
    "¡Lo tienes ahora!",
    "¡Así se aprende!",
    "¡Vas mejorando!",
    "¡Correcto esta vez!",
    "¡Ahora sí!",
    "¡Aprendiste de tu error!"
];

const getRandomMessage = (isReview: boolean) => {
    const messages = isReview ? reviewMessages : correctMessages;
    return messages[Math.floor(Math.random() * messages.length)];
};

const AnswerFeedback: React.FC<AnswerFeedbackProps> = ({
    isCorrect,
    correctAnswer,
    onContinue,
    isLastQuestion,
    showContinue = true,
    isReviewMode = false,
    remainingQuestions = 0,
    isReviewComplete = false
}) => {
    const [feedbackMessage] = useState(getRandomMessage(isReviewMode));

    return (
        <View style={styles.container}>
            {showContinue && (
                <TouchableOpacity
                    style={[
                        styles.mainButton,
                        isCorrect ? styles.correctButton : styles.incorrectButton,
                        isReviewMode && isCorrect && { backgroundColor: '#FFC107' },
                        isReviewComplete && { backgroundColor: '#4CAF50' }
                    ]}
                    onPress={onContinue}
                >
                    <Text style={styles.mainButtonText}>
                        {isReviewComplete
                            ? "¡Nivel Completado!"
                            : isReviewMode
                                ? (isCorrect
                                    ? (remainingQuestions === 0
                                        ? "¡Completar Nivel!"
                                        : "Siguiente Pregunta")
                                    : "Intentar de nuevo")
                                : (isLastQuestion
                                    ? "Ver resultados"
                                    : (isCorrect ? "Siguiente" : "OK"))
                        }
                    </Text>
                </TouchableOpacity>
            )}

            <View style={[
                styles.feedbackMessage,
                isCorrect ? styles.correctMessage : styles.incorrectMessage,
                !showContinue && { marginTop: 0 },
                isReviewMode && isCorrect && {
                    backgroundColor: '#FFF8E1',
                    borderLeftColor: '#FFC107'
                },
                isReviewComplete && {
                    backgroundColor: '#E8F5E9',
                    borderLeftColor: '#4CAF50'
                }
            ]}>
                {isReviewComplete ? (
                    <>
                        <Ionicons
                            name="checkmark-done-circle"
                            size={24}
                            color="#4CAF50"
                            style={styles.icon}
                        />
                        <Text style={styles.feedbackText}>
                            ¡Has completado todas las preguntas de repaso!
                        </Text>
                    </>
                ) : isCorrect ? (
                    <>
                        <Ionicons
                            name="checkmark-circle"
                            size={24}
                            color={isReviewMode ? "#FFC107" : "#4CAF50"}
                            style={styles.icon}
                        />
                        <Text style={styles.feedbackText}>
                            {feedbackMessage}
                            {isReviewMode && remainingQuestions > 0 && (
                                <Text style={styles.reviewText}> ({remainingQuestions} restantes)</Text>
                            )}
                        </Text>
                    </>
                ) : (
                    <>
                        <MaterialIcons
                            name="error-outline"
                            size={24}
                            color="#D32F2F"
                            style={styles.icon}
                        />
                        <Text style={styles.feedbackText}>
                            La respuesta correcta es: <Text style={styles.correctAnswer}>{correctAnswer}</Text>
                        </Text>
                    </>
                )}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        width: '100%',
        paddingHorizontal: 20,
        marginTop: 20,
    },
    mainButton: {
        padding: 15,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
    },
    correctButton: {
        backgroundColor: '#4CAF50',
    },
    incorrectButton: {
        backgroundColor: '#F44336',
    },
    mainButtonText: {
        color: 'white',
        fontSize: 16,
        fontWeight: 'bold',
    },
    feedbackMessage: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 15,
        borderRadius: 8,
        marginTop: 10,
    },
    correctMessage: {
        backgroundColor: '#E8F5E9',
        borderLeftWidth: 4,
        borderLeftColor: '#4CAF50',
    },
    incorrectMessage: {
        backgroundColor: '#FFEBEE',
        borderLeftWidth: 4,
        borderLeftColor: '#F44336',
    },
    icon: {
        marginRight: 10,
    },
    feedbackText: {
        fontSize: 16,
        color: '#333',
        flex: 1,
    },
    correctAnswer: {
        fontWeight: 'bold',
        color: '#2E7D32',
    },
    reviewText: {
        fontStyle: 'italic',
        color: '#FF9800',
    },
});

export default AnswerFeedback;