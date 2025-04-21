import React from "react";
import { View, Text, TouchableOpacity, Image, StyleSheet } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";

export default function WelcomeScreen({ navigation }: { navigation: any }) {
  return (
    <LinearGradient colors={["#4CAF50", "#2196F3"]} style={styles.container}>
      <View style={styles.img}>
        <Image
        
          source={require("../../assets/images/logo-biotech.png")}
          style={styles.image}
          resizeMode="contain"
        />
      </View>
      <View style={styles.content}>
        <Text style={styles.title}>Bienvenido a Biotech Connect</Text>
        <Text style={styles.subtitle}>
          Cerrando la brecha entre la biotecnología y la innovación. Explora,
          aprende y conéctate fácilmente.
        </Text>
        <Text style={styles.subtitle}>
          Tu viaje al mundo de la biotecnología comienza aquí.
        </Text>

        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate("Login")}>
          <Text style={styles.buttonText}>Comenzar</Text>
          <Ionicons
            name="arrow-forward-circle"
            size={24}
            color="#2196F3"
            style={{ marginLeft: 10 }}
          />
        </TouchableOpacity>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "space-between",
  },
  content: {
    alignItems: "baseline",
    marginLeft: 20,
  },
  img: {
    alignItems: "center",
    justifyContent: "center",
    marginTop: 60,
  },
  image: {
    width: 250,
    height: 250,
    borderRadius: 125, // Ajustado para que sea un círculo
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#fff",
  },
  subtitle: {
    fontSize: 16,
    color: "#f0f0f0",
    marginBottom: 50,
  },
  button: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    paddingVertical: 14,
    paddingHorizontal: 30,
    borderRadius: 30,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 6,
    marginBottom: 100,
  },
  buttonText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#2196F3",
  },
});
