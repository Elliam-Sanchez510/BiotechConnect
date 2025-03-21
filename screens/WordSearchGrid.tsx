import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";

// Función para generar la sopa de letras con palabras en direcciones específicas
const generarSopaDeLetras = (palabras: string[], filas: number, columnas: number) => {
    const sopa: string[][] = Array.from({ length: filas }, () =>
        Array.from({ length: columnas }, () => " ")
    );

    // Función para colocar una palabra en una posición aleatoria
    const colocarPalabra = (palabra: string) => {
        const direccion = Math.floor(Math.random() * 3); // 0: Horizontal, 1: Vertical, 2: Diagonal
        let palabraColocada = false;

        while (!palabraColocada) {
            // Seleccionar fila y columna inicial aleatoria
            const fila = Math.floor(Math.random() * filas);
            const columna = Math.floor(Math.random() * columnas);

            // Verificar si cabe la palabra en la dirección seleccionada
            if (direccion === 0 && columna + palabra.length <= columnas) {
                // Colocando palabra horizontalmente
                let puedeColocar = true;
                for (let i = 0; i < palabra.length; i++) {
                    if (sopa[fila][columna + i] !== " ") {
                        puedeColocar = false;
                        break;
                    }
                }

                if (puedeColocar) {
                    for (let i = 0; i < palabra.length; i++) {
                        sopa[fila][columna + i] = palabra[i];
                    }
                    palabraColocada = true;
                }
            } else if (direccion === 1 && fila + palabra.length <= filas) {
                // Colocando palabra verticalmente
                let puedeColocar = true;
                for (let i = 0; i < palabra.length; i++) {
                    if (sopa[fila + i][columna] !== " ") {
                        puedeColocar = false;
                        break;
                    }
                }

                if (puedeColocar) {
                    for (let i = 0; i < palabra.length; i++) {
                        sopa[fila + i][columna] = palabra[i];
                    }
                    palabraColocada = true;
                }
            } else if (direccion === 2 && fila + palabra.length <= filas && columna + palabra.length <= columnas) {
                // Colocando palabra diagonalmente
                let puedeColocar = true;
                for (let i = 0; i < palabra.length; i++) {
                    if (sopa[fila + i][columna + i] !== " ") {
                        puedeColocar = false;
                        break;
                    }
                }

                if (puedeColocar) {
                    for (let i = 0; i < palabra.length; i++) {
                        sopa[fila + i][columna + i] = palabra[i];
                    }
                    palabraColocada = true;
                }
            }
        }
    };

    // Colocamos todas las palabras en la sopa
    palabras.forEach((palabra) => colocarPalabra(palabra));

    // Rellenar las celdas vacías con letras aleatorias
    for (let i = 0; i < filas; i++) {
        for (let j = 0; j < columnas; j++) {
            if (sopa[i][j] === " ") {
                sopa[i][j] = String.fromCharCode(65 + Math.floor(Math.random() * 26)); // Letras aleatorias A-Z
            }
        }
    }

    return sopa;
};

const palabras = [
    "CÉLULAS",
    "ADN",
    "FOTOSÍNTESIS",
    "ÓRGANO",
    "TEJIDO",
    "ESPECIE",
    "MITOSIS",
    "CLOROFILA",
    "BACTERIA",
    "ECOSISTEMA",
    "GENÉTICA",
    "ENZIMA",
    "RESPIRACIÓN",
];

// Generamos la sopa de letras de 10x10
const sopaDeLetras = generarSopaDeLetras(palabras, 10, 10);

const WordSearchGrid = ({
    onWordFound,
}: {
    onWordFound: (word: string) => void;
}) => {
    const [selectedCells, setSelectedCells] = useState<any[]>([]);
    const [foundWords, setFoundWords] = useState<string[]>([]);

    const handleCellPress = (row: number, col: number) => {
        const cell = sopaDeLetras[row][col];
        setSelectedCells((prev) => [...prev, { row, col, letter: cell }]);

        // Verificamos si las celdas seleccionadas forman una palabra válida
        const selectedWord = getSelectedWord();
        if (selectedWord && palabras.includes(selectedWord) && !foundWords.includes(selectedWord)) {
            if (isValidWord(selectedCells)) {
                setFoundWords((prev) => [...prev, selectedWord]);
                onWordFound(selectedWord); // Llamamos al callback para mostrar la palabra encontrada
            }
        }
    };

    // Función para obtener la palabra seleccionada de las celdas
    const getSelectedWord = () => {
        if (selectedCells.length === 0) return "";

        let word = "";
        selectedCells.forEach((cell) => {
            word += cell.letter;
        });

        return word;
    };

    // Verifica si las celdas seleccionadas forman una palabra válida en una sola dirección
    const isValidWord = (cells: any[]) => {
        if (cells.length < 2) return false;

        const firstCell = cells[0];
        const lastCell = cells[cells.length - 1];

        // Comprobar si las celdas están en la misma fila (horizontal)
        if (firstCell.row === lastCell.row) {
            return cells.every((cell) => cell.row === firstCell.row);
        }

        // Comprobar si las celdas están en la misma columna (vertical)
        if (firstCell.col === lastCell.col) {
            return cells.every((cell) => cell.col === firstCell.col);
        }

        // Comprobar si las celdas están en la misma diagonal
        const rowDiff = Math.abs(firstCell.row - lastCell.row);
        const colDiff = Math.abs(firstCell.col - lastCell.col);
        if (rowDiff === colDiff) {
            return true; // Las celdas están en una diagonal
        }

        return false; // No está en línea recta (horizontal, vertical, o diagonal)
    };

    return (
        <View style={styles.grid}>
            {sopaDeLetras.map((row, rowIndex) => (
                <View key={rowIndex} style={styles.row}>
                    {row.map((letter, colIndex) => (
                        <TouchableOpacity
                            key={colIndex}
                            onPress={() => handleCellPress(rowIndex, colIndex)}
                            style={[
                                styles.cell,
                                selectedCells.some(
                                    (cell) => cell.row === rowIndex && cell.col === colIndex
                                )
                                    ? styles.selected
                                    : null,
                            ]}
                        >
                            <Text style={styles.letter}>{letter}</Text>
                        </TouchableOpacity>
                    ))}
                </View>
            ))}
            <View style={styles.foundWords}>
                {foundWords.map((word, index) => (
                    <Text key={index} style={styles.foundWord}>
                        {word}
                    </Text>
                ))}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    grid: {
        marginTop: 20,
        marginBottom: 20,
    },
    row: {
        flexDirection: "row",
    },
    cell: {
        width: 30,
        height: 30,
        justifyContent: "center",
        alignItems: "center",
        borderWidth: 1,
        borderColor: "#000",
    },
    selected: {
        backgroundColor: "#c8e6c9",
    },
    letter: {
        fontSize: 16,
        fontWeight: "bold",
    },
    foundWords: {
        marginTop: 20,
    },
    foundWord: {
        fontSize: 18,
        color: "green",
    },
});

export default WordSearchGrid;
