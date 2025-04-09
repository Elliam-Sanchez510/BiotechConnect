import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { useRouter } from "expo-router";
import { FontAwesome5, Ionicons } from "@expo/vector-icons";

const gameData = [
  {
    title: "Unir",
    description: "Responde preguntas y pon a prueba tus conocimientos.",
    icon: <FontAwesome5 name="check-circle" size={24} color="#4CAF50" />,
    route: "/Bind",
  },
  {
    title: "Selección Múltiple",
    description: "Responde preguntas y pon a prueba tus conocimientos.",
    icon: <FontAwesome5 name="check-circle" size={24} color="#4CAF50" />,
    route: "/MultipleSelection",
  },
  {
    title: "Falso o Verdadero",
    description: "Descubre mitos y verdades sobre la biología.",
    icon: <Ionicons name="help-circle" size={24} color="#4CAF50" />,
    route: "/TrueOrFalse",
  },
  {
    title: "Sopa de Letras",
    description:
      "Encuentra palabras clave sobre biología en el menor tiempo posible.",
    icon: <FontAwesome5 name="font" size={24} color="#4CAF50" />,
    route: "/WordSearch",
  },
];

const Games = () => {
  const router = useRouter();

  return (
    <ScrollView style={styles.scrollContainer}>
      <View style={styles.container}>
        {/* Encabezado */}
        <Text style={styles.subtitle}>
          Aprende biología de forma divertida con nuestros juegos diseñados para
          desafiar tu conocimiento y reforzar conceptos clave.
        </Text>
        <Text style={styles.title}>Elige tu reto:</Text>

        {/* Tarjetas de juegos */}
        <View style={styles.cardContainer}>
          {gameData.map((game, index) => (
            <TouchableOpacity
              key={index}
              style={styles.gameCard}
              onPress={() =>
                router.push(
                  game.route as
                    | `/Bind`
                    | `/MultipleSelection`
                    | `/TrueOrFalse`
                    | `/WordSearch`
                )
              }>
              <View style={styles.cardIcon}>{game.icon}</View>
              <Text style={styles.cardTitle}>{game.title}</Text>
              <Text style={styles.cardDescription}>{game.description}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scrollContainer: {
    paddingTop: "10%",
    flex: 1,
  },
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#2E7D32", // Verde oscuro
    textAlign: "center",
  },
  subtitle: {
    color: "#6C757D",
    textAlign: "center",
    marginBottom: 20,
    fontSize: 16,
    fontWeight: "400",
  },
  cardContainer: {
    width: "100%",
    alignItems: "center",
  },
  gameCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 15,
    padding: 20,
    width: "90%",
    marginBottom: 15,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 5,
  },
  cardIcon: {
    marginBottom: 10,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#2E7D32", // Verde oscuro
    marginBottom: 5,
  },
  cardDescription: {
    fontSize: 14,
    color: "#6C757D",
    textAlign: "center",
  },
});

export default Games;
