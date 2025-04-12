import React from "react";
import { Text, View, StyleSheet, TouchableOpacity } from "react-native";

const BindInstructions = ({ onStartGame }: { onStartGame: () => void }) => {
  return (
    <View>
      <View style={styles.instructionsContainer}>
        <Text style={styles.instructionsTitle}>📖 Instrucciones</Text>
        <Text style={styles.instructions}>
          1. Lee cada definición en la columna A y selecciona la palabra que
          corresponde en la columna B.
        </Text>
        <Text style={styles.instructions}>
          2. Toca la palabra que creas correcta para emparejarla con su
          definición.
        </Text>
        <Text style={styles.instructions}>
          3. Verifica tus respuestas y revisa las explicaciones para reforzar tu
          conocimiento.
        </Text>

        <TouchableOpacity style={styles.startButton} onPress={onStartGame}>
          <Text style={styles.buttonText}>🚀 Comenzar Juego</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.funFact}>
        🧬 Dato curioso: ¿Sabías que el ADN humano compartimos en un 60% con los
        plátanos? ¡La biología es sorprendente!
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  instructionsContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: "#F5F5F5", // Fondo claro
    borderRadius: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 5,
  },
  instructionsTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#2E7D32", // Verde oscuro
    marginBottom: 20,
    textAlign: "center",
  },
  instructions: {
    fontSize: 16,
    color: "#6C757D", // Gris oscuro
    marginBottom: 10,
    textAlign: "center",
    lineHeight: 22,
  },
  startButton: {
    marginTop: 30,
    backgroundColor: "#4CAF50", // Verde atractivo
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderRadius: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 5,
  },
  buttonText: {
    color: "#FFF",
    fontSize: 18,
    fontWeight: "bold",
  },
  funFact: {
    marginTop: "95%",
    fontSize: 16,
    color: "#6C757D",
    textAlign: "center",
    lineHeight: 22,
    fontStyle: "italic",
  },
});

export default BindInstructions;
