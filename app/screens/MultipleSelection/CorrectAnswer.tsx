import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { MaterialIcons, Ionicons } from '@expo/vector-icons';

interface AnswerFeedbackProps {
    isCorrect: boolean;
    correctAnswer: string;
    onContinue: () => void;
    isLastQuestion: boolean;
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

const getRandomMessage = () => {
    return correctMessages[Math.floor(Math.random() * correctMessages.length)];
};

const AnswerFeedback: React.FC<AnswerFeedbackProps> = ({
    isCorrect,
    correctAnswer,
    onContinue,
    isLastQuestion,
}) => {
    const [congratMessage] = useState(getRandomMessage());

    return (
        <View style={styles.container}>
            <TouchableOpacity
                style={[
                    styles.mainButton,
                    isCorrect ? styles.correctButton : styles.incorrectButton
                ]}
                onPress={onContinue}
            >
                <Text style={styles.mainButtonText}>
                    {isLastQuestion ? "Ver resultados" : (isCorrect ? "Siguiente" : "OK")}
                </Text>
            </TouchableOpacity>

            <View style={[
                styles.feedbackMessage,
                isCorrect ? styles.correctMessage : styles.incorrectMessage
            ]}>
                {isCorrect ? (
                    <>
                        <Ionicons name="checkmark-circle" size={24} color="#4CAF50" style={styles.icon} />
                        <Text style={styles.feedbackText}>
                            {congratMessage}
                        </Text>
                    </>
                ) : (
                    <>
                        <MaterialIcons name="error-outline" size={24} color="#D32F2F" style={styles.icon} />
                        <Text style={styles.feedbackText}>
                            La respuesta correcta era: <Text style={styles.correctAnswer}>{correctAnswer}</Text>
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
});

export default AnswerFeedback;