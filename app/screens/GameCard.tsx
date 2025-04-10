import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { FontAwesome5 } from "@expo/vector-icons";

interface GameCardProps {
  title: string;
  description: string;
  icon: JSX.Element;
  onPress: () => void;
  progress?: number; // Progreso opcional (0-100)
}

const GameCard: React.FC<GameCardProps> = ({
  title,
  description,
  icon,
  onPress,
  progress,
}) => {
  return (
    <TouchableOpacity
      style={styles.gameCard}
      onPress={onPress}
      activeOpacity={0.8} // Efecto de opacidad al presionar
    >
      <View style={styles.gameContent}>
        <View style={styles.iconContainer}>{icon}</View>
        <View style={styles.textContainer}>
          <Text style={styles.gameTitle}>{title}</Text>
          <Text style={styles.gameDescription}>{description}</Text>
          {progress !== undefined && (
            <View style={styles.progressBarContainer}>
              <View style={[styles.progressBar, { width: `${progress}%` }]} />
            </View>
          )}
        </View>
        <FontAwesome5 name="chevron-right" size={20} color="#6C757D" />
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  gameCard: {
    backgroundColor: "#ffffff",
    paddingVertical: 20,
    paddingHorizontal: 15,
    borderRadius: 15,
    marginBottom: 15,
    width: "100%",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 5,
    borderWidth: 1,
    borderColor: "#E0E0E0", // Borde sutil para resaltar la tarjeta
  },
  gameContent: {
    flexDirection: "row",
    alignItems: "center",
  },
  iconContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "#E8F5E9", // Fondo verde claro para el ícono
    justifyContent: "center",
    alignItems: "center",
    marginRight: 15,
  },
  textContainer: {
    flex: 1,
  },
  gameTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#1b5e20", // Verde oscuro
    marginBottom: 5,
  },
  gameDescription: {
    fontSize: 14,
    color: "#6C757D", // Gris para el texto secundario
    flexWrap: "wrap",
    marginBottom: 10,
  },
  progressBarContainer: {
    height: 5,
    backgroundColor: "#E0E0E0",
    borderRadius: 5,
    overflow: "hidden",
    marginTop: 5,
  },
  progressBar: {
    height: "100%",
    backgroundColor: "#4CAF50", // Verde para el progreso
  },
});

export default GameCard;
