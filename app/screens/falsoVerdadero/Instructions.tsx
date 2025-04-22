import React from "react";
import { Text, View, StyleSheet } from "react-native";
import FontAwesome from "@expo/vector-icons/FontAwesome";

const Instructions = () => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <FontAwesome name="info-circle" size={24} color="#4CAF50" />
        <Text style={styles.title}>Instrucciones</Text>
      </View>

      <View style={styles.instructionsBox}>
        <Text style={styles.instruction}>
          1. Lee cada afirmación cuidadosamente.
        </Text>
        <Text style={styles.instruction}>
          2. Responde con "Verdadero" o "Falso".
        </Text>
        <Text style={styles.instruction}>
          3. Compara tus respuestas con las explicaciones para aprender más
          sobre biología.
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    margin: 20,
    padding: 20,
    backgroundColor: "#fff",
    borderRadius: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 6,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    color: "#333",
    marginLeft: 10,
  },
  instructionsBox: {
    borderLeftWidth: 4,
    borderLeftColor: "#2196F3",
    paddingLeft: 15,
  },
  instruction: {
    fontSize: 16,
    color: "#555",
    marginBottom: 12,
    lineHeight: 24,
  },
});

export default Instructions;
