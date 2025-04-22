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
import GameCard from "./GameCard";

const gameData: Array<{
  title: string;
  description: string;
  icon: JSX.Element;
  route: "/PalabrasPares" | "/SeleccionMultiple" | "/FalsoVerdadero" | "/SopaDeLetras";
}> = [
  {
    title: "Pares de Palabras",
    description: "Responde preguntas y pon a prueba tus conocimientos.",
    icon: <FontAwesome5 name="equals" size={24} color="#4CAF50" />,
    route: "/PalabrasPares",
  },
  {
    title: "Selección Múltiple",
    description: "Responde preguntas y pon a prueba tus conocimientos.",
    icon: <FontAwesome5 name="check-circle" size={24} color="#4CAF50" />,
    route: "/SeleccionMultiple",
  },
  {
    title: "Falso o Verdadero",
    description: "Descubre mitos y verdades sobre la biología.",
    icon: <Ionicons name="help-circle" size={24} color="#4CAF50" />,
    route: "/FalsoVerdadero",
  },
  {
    title: "Sopa de Letras",
    description:
      "Encuentra palabras clave sobre biología en el menor tiempo posible.",
    icon: <FontAwesome5 name="font" size={24} color="#4CAF50" />,
    route: "/SopaDeLetras",
  },
];

const Games = () => {
  const router = useRouter();

  return (
    <ScrollView style={styles.scrollContainer}>
      <View style={styles.container}>
        {/* Encabezado */}
        <Text style={styles.subtitle}>
          🌟{" "}
          <Text style={{ fontWeight: "bold", color: "#4CAF50" }}>
            Aprende biología
          </Text>{" "}
          de forma divertida con nuestros{" "}
          <Text style={{ fontStyle: "italic", color: "#2E7D32" }}>
            juegos interactivos
          </Text>{" "}
          diseñados para desafiar tu conocimiento y reforzar conceptos clave. 🚀
        </Text>
        <Text style={styles.title}>Elige tu reto:</Text>

        <>
          {gameData.map((game, index) => (
            <View key={index} style={styles.cardContainer}>
              <GameCard
                title={game.title}
                description={game.description}
                icon={game.icon}
                onPress={() => router.push(game.route)}
              />
            </View>
          ))}
        </>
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
    fontSize: 28,
    fontWeight: "bold",
    color: "#2E7D32",
    textAlign: "center",
    marginTop: 20,
    marginBottom: 20,
  },
  subtitle: {
    marginTop: 20,
    fontSize: 18,
    color: "#6C757D",
    textAlign: "center",
    marginBottom: 20,
    marginHorizontal: 20,
    marginVertical: 20,
    fontStyle: "italic",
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
    color: "#2E7D32",
    marginBottom: 5,
  },
  cardDescription: {
    fontSize: 14,
    color: "#6C757D",
    textAlign: "center",
  },
});

export default Games;
