import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, Image } from "react-native";

export default function WelcomeScreen({ navigation }: { navigation: any }) {
  return (
    <View style={styles.container}>
      <View style={styles.overlay}>
        <Text style={styles.title}>🌿 ¡Bienvenido a BiotechConnect! 🌱</Text>
        <Text style={styles.subtitle}>
          Explora el fascinante mundo de la biotecnología con nosotros.
        </Text>
        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate("Login")}>
          <Text style={styles.buttonText}>Continuar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f4f8f2",
  },
  background: {
    position: "absolute",
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
  overlay: {
    backgroundColor: "rgba(45, 106, 79, 0.8)",
    padding: 20,
    borderRadius: 15,
    alignItems: "center",
    width: "85%",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#ffffff",
    textAlign: "center",
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 18,
    color: "#e0ecf0",
    textAlign: "center",
    marginBottom: 20,
  },
  button: {
    backgroundColor: "#c2eeff",
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 10,
  },
  buttonText: {
    color: "#0e6f90",
    fontSize: 18,
    fontWeight: "bold",
  },
});
