import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { FontAwesome5, Ionicons } from "@expo/vector-icons";
import GameCard from "./GameCard";

const gameData = [
  {
    title: "Unir",
    description: "Responde preguntas y pon a prueba tus conocimientos.",
    icon: <FontAwesome5 name="check-circle" size={24} color="#1b5e20" />,
    route: "/Bind",
  },
  {
    title: "Selección Múltiple",
    description: "Responde preguntas y pon a prueba tus conocimientos.",
    icon: <FontAwesome5 name="check-circle" size={24} color="#1b5e20" />,
    route: "/MultipleSelection",
  },
  {
    title: "Falso o Verdadero",
    description: "Descubre mitos y verdades sobre la biología.",
    icon: <Ionicons name="help-circle" size={24} color="#1b5e20" />,
    route: "/TrueOrFalse",
  },
  {
    title: "Sopa de Letras",
    description:
      "Encuentra palabras clave sobre biología en el menor tiempo posible.",
    icon: <FontAwesome5 name="font" size={24} color="#1b5e20" />,
    route: "/WordSearch",
  },
];

const Games = () => {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.subtitle}>
        Aprende biología de forma divertida con nuestros juegos diseñados para
        desafiar tu conocimiento y reforzar conceptos clave.
      </Text>

      <Text style={styles.title}>Elige tu reto:</Text>

      <View style={styles.cardContainer}>
        {gameData.map((game, index) => (
          <GameCard
            key={index}
            title={game.title}
            description={game.description}
            icon={game.icon}
            onPress={() =>
              router.push(
                game.route as
                  | `/Bind`
                  | `/MultipleSelection`
                  | `/TrueOrFalse`
                  | `/WordSearch`
              )
            }
          />
        ))}
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#1b5e20",
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 20,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#ffffff",
    textAlign: "center",
  },
  subtitle: {
    color: "#c8e6c9",
    textAlign: "center",
    marginBottom: 20,
    fontSize: 16,
    fontWeight: "400",
  },
  cardContainer: {
    width: "100%",
    alignItems: "center",
    paddingVertical: 10,
  },
  gameCard: {
    marginBottom: 15,
    backgroundColor: "#2e7d32",
    borderRadius: 15,
    padding: 20,
    width: "90%",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 6,
    elevation: 8,
  },
});

export default Games;
