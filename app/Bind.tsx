import React, { useState } from "react";
import { ScrollView, View, StyleSheet } from "react-native";
import BindInstructions from "@/components/BindInstructions";
import MatchGame from "@/components/screens/bind/MatchGame";

export function Bind() {
    const [gameStarted, setGameStarted] = useState(false);

    const startGame = () => {
        setGameStarted(true);
    };

    return (
        <ScrollView style={styles.container}>
            {!gameStarted ? (
                <BindInstructions onStartGame={startGame} />
            ) : (
                <MatchGame />
            )}
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 10,
    },
});

export default Bind;
