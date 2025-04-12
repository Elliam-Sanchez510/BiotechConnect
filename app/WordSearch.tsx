import React, { useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  PanResponder,
  UIManager,
  findNodeHandle,
  LayoutRectangle,
  Alert,
} from "react-native";
import { generateWordSearch } from "@/app/utils/wordSearchGenerator";

const WORDS = ["ADN", "CÉLULA", "GEN", "MITOCONDRIA", "FOTOSÍNTESIS"];
const SIZE = 12;

const WordSearchGame = () => {
  const [grid, setGrid] = useState<string[][]>([]);
  const [selectedCells, setSelectedCells] = useState<Set<string>>(new Set());
  const [foundWords, setFoundWords] = useState<string[]>([]);
  const cellRefs = useRef<Array<View | null>>([]);
  const cellLayouts = useRef<Array<LayoutRectangle>>([]);

  useEffect(() => {
    setGrid(generateWordSearch(WORDS, SIZE));
  }, []);

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onPanResponderGrant: (evt) =>
        handleTouch(evt.nativeEvent.pageX, evt.nativeEvent.pageY),
      onPanResponderMove: (evt) =>
        handleTouch(evt.nativeEvent.pageX, evt.nativeEvent.pageY),
      onPanResponderRelease: () => {
        validateWord(); // Validar la palabra al soltar el dedo
        setSelectedCells(new Set()); // Reiniciar las celdas seleccionadas
      },
    })
  ).current;

  const handleTouch = (x: number, y: number) => {
    cellLayouts.current.forEach((layout, index) => {
      const row = Math.floor(index / SIZE);
      const col = index % SIZE;
      const key = `${row}-${col}`;

      if (
        x >= layout.x &&
        x <= layout.x + layout.width &&
        y >= layout.y &&
        y <= layout.y + layout.height
      ) {
        setSelectedCells((prev) => {
          const newSet = new Set(prev);
          newSet.add(key); // Agregar la celda al conjunto
          return newSet;
        });
      }
    });
  };

  const validateWord = () => {
    const cellsArray = Array.from(selectedCells); // Convertir el Set a un array
    if (cellsArray.length < 2) {
      Alert.alert("Incorrecto", "Selecciona al menos dos letras.");
      return;
    }

    // Construir la palabra seleccionada
    const word = cellsArray
      .map((key) => {
        const [row, col] = key.split("-").map(Number);
        return grid[row][col];
      })
      .join("")
      .toUpperCase(); // Normalizar a mayúsculas

    console.log("Palabra seleccionada:", word); // Depuración

    // Validar la palabra
    if (WORDS.map((w) => w.toUpperCase()).includes(word)) {
      if (!foundWords.includes(word)) {
        setFoundWords((prev) => [...prev, word]);
        Alert.alert("¡Correcto!", `Has encontrado la palabra: ${word}`);
      }
    } else {
      Alert.alert("Incorrecto", "La palabra no es válida.");
    }

    setSelectedCells(new Set()); // Reiniciar selección
  };

  const measureCell = (index: number) => {
    const ref = cellRefs.current[index];
    if (!ref) return;

    const nodeHandle = findNodeHandle(ref);
    if (nodeHandle) {
      UIManager.measure(nodeHandle, (x, y, width, height, pageX, pageY) => {
        cellLayouts.current[index] = {
          x: pageX,
          y: pageY,
          width,
          height,
        };
      });
    }
  };

  return (
    <View style={styles.container} {...panResponder.panHandlers}>
      <Text style={styles.title}>Encuentra las palabras:</Text>
      <View style={styles.wordList}>
        {WORDS.map((word, index) => (
          <Text
            key={index}
            style={[
              styles.word,
              foundWords.includes(word) && styles.foundWord,
            ]}>
            {word}
          </Text>
        ))}
      </View>

      {/* Mostrar la palabra seleccionada en tiempo real */}
      <Text style={styles.selectedWord}>
        Palabra seleccionada:{" "}
        {Array.from(selectedCells)
          .map((key) => {
            const [row, col] = key.split("-").map(Number);
            return grid[row][col];
          })
          .join("")}
      </Text>

      {grid.map((row, rowIndex) => (
        <View key={rowIndex} style={styles.row}>
          {row.map((letter, colIndex) => {
            const index = rowIndex * SIZE + colIndex;
            const key = `${rowIndex}-${colIndex}`;
            const isSelected = selectedCells.has(key);

            return (
              <View
                key={key}
                ref={(ref) => {
                  cellRefs.current[index] = ref;
                  setTimeout(() => measureCell(index), 100);
                }}
                style={[styles.cell, isSelected && styles.selectedCell]}>
                <Text style={styles.letter}>{letter}</Text>
              </View>
            );
          })}
        </View>
      ))}
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    marginTop: 50,
    alignItems: "center",
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
  },
  wordList: {
    marginBottom: 20,
  },
  word: {
    fontSize: 16,
    color: "#000",
  },
  foundWord: {
    textDecorationLine: "line-through",
    color: "#4CAF50",
  },
  row: {
    flexDirection: "row",
  },
  cell: {
    width: 30,
    height: 30,
    borderWidth: 1,
    borderColor: "#ccc",
    justifyContent: "center",
    alignItems: "center",
    margin: 1,
    backgroundColor: "#fff",
  },
  selectedCell: {
    backgroundColor: "#81d4fa",
  },
  letter: {
    fontSize: 16,
    fontWeight: "bold",
  },
  selectedWord: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#FF5722",
    marginVertical: 10,
  },
});

export default WordSearchGame;
