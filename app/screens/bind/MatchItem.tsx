import React from "react";
import { Text, TouchableOpacity, StyleSheet, View } from "react-native";

interface MatchItemProps {
  text: string;
  onPress: () => void;
  isSelected: boolean;
  isMatched: boolean;
}

const MatchItem: React.FC<MatchItemProps> = ({
  text,
  onPress,
  isSelected,
  isMatched,
}) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[
        styles.item,
        isSelected && styles.selected,
        isMatched && styles.matched,
      ]}
      disabled={isMatched}
      activeOpacity={0.8} // Efecto de opacidad al presionar
    >
      <View style={styles.content}>
        <Text style={[styles.text, isMatched && styles.matchedText]}>
          {text}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  item: {
    padding: 15,
    borderWidth: 2,
    borderColor: "#E0E0E0",
    marginVertical: 8,
    borderRadius: 12,
    backgroundColor: "#FFFFFF",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 3,
    flex: 1, // Permite que los elementos se distribuyan uniformemente
    marginHorizontal: 5, // Espaciado horizontal entre elementos
  },
  content: {
    flexDirection: "row", // Alinea el contenido interno en fila
    justifyContent: "center", // Centra horizontalmente
    alignItems: "center", // Centra verticalmente
  },
  selected: {
    backgroundColor: "#FFEB3B", // Amarillo suave para el estado seleccionado
    borderColor: "#FBC02D",
  },
  matched: {
    backgroundColor: "#4CAF50", // Verde para el estado emparejado
    borderColor: "#388E3C",
  },
  text: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#424242",
    textAlign: "center",
  },
  matchedText: {
    color: "#FFFFFF", // Texto blanco para el estado emparejado
  },
});

export default MatchItem;
