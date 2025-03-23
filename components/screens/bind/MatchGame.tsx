import React, { useState } from "react";
import { View, Text, StyleSheet, Alert, Button } from "react-native";
import MatchItem from "./MatchItem";
import { matchData, shuffledAnswers } from "../../BindData";

const MatchGame = () => {
    const [selectedQuestion, setSelectedQuestion] = useState<number | null>(null);
    const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
    const [matchedPairs, setMatchedPairs] = useState<number[]>([]);
    const [score, setScore] = useState(0);
    const [gameOver, setGameOver] = useState(false);

    const handleSelectQuestion = (id: number) => {
        setSelectedQuestion(selectedQuestion === id ? null : id); // Deselección al tocar de nuevo
    };

    const handleSelectAnswer = (id: number) => {
        if (selectedQuestion === null) return;

        const correctPair = matchData.find(q => q.id === selectedQuestion)?.answer === shuffledAnswers.find(a => a.id === id)?.answer;

        if (correctPair) {
            setMatchedPairs([...matchedPairs, selectedQuestion]);
            setScore(score + 1);
        } else {
            Alert.alert("Incorrecto", "Inténtalo de nuevo.");
        }

        setSelectedQuestion(null);

        if (matchedPairs.length + 1 === matchData.length) {
            setGameOver(true);
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Unir con una Raya</Text>

            {!gameOver ? (
                <>
                    <View style={styles.columns}>
                        <View style={styles.column}>
                            {matchData.map(({ id, question }) => (
                                <MatchItem
                                    key={id}
                                    text={question}
                                    onPress={() => handleSelectQuestion(id)}
                                    isSelected={selectedQuestion === id}
                                    isMatched={matchedPairs.includes(id)}
                                />
                            ))}
                        </View>

                        <View style={styles.column}>
                            {shuffledAnswers.map(({ id, answer }) => (
                                <MatchItem
                                    key={id}
                                    text={answer}
                                    onPress={() => handleSelectAnswer(id)}
                                    isSelected={selectedAnswer === id}
                                    isMatched={matchedPairs.includes(id)}
                                />
                            ))}
                        </View>
                    </View>
                </>
            ) : (
                <View style={styles.result}>
                    <Text style={styles.score}>🎉 ¡Juego Terminado! 🎉</Text>
                    <Text style={styles.score}>Puntuación: {score} / {matchData.length}</Text>
                    <Button title="Reiniciar" onPress={() => {
                        setMatchedPairs([]);
                        setScore(0);
                        setGameOver(false);
                    }} />
                </View>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        padding: 20,
        alignItems: "center",
    },
    title: {
        fontSize: 22,
        fontWeight: "bold",
        marginBottom: 15,
    },
    columns: {
        flexDirection: "row",
        justifyContent: "space-between",
        width: "100%",
    },
    column: {
        width: "45%",
    },
    score: {
        marginTop: 20,
        fontSize: 18,
        fontWeight: "bold",
    },
    result: {
        alignItems: "center",
        marginTop: 20,
    }
});

export default MatchGame;
