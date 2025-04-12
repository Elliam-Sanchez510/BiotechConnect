export function generateWordSearch(words: string[], size: number): string[][] {
  const grid = Array.from({ length: size }, () => Array(size).fill(""));

  const directions = [
    [0, 1], // Derecha
    [1, 0], // Abajo
    [1, 1], // Diagonal abajo-derecha
    [0, -1], // Izquierda
    [-1, 0], // Arriba
    [-1, -1], // Diagonal arriba-izquierda
    [-1, 1], // Diagonal arriba-derecha
    [1, -1], // Diagonal abajo-izquierda
  ];

  const placeWord = (word: string): boolean => {
    for (let tries = 0; tries < 100; tries++) {
      const dir = directions[Math.floor(Math.random() * directions.length)];
      const row = Math.floor(Math.random() * size);
      const col = Math.floor(Math.random() * size);

      let canPlace = true;
      for (let i = 0; i < word.length; i++) {
        const newRow = row + i * dir[0];
        const newCol = col + i * dir[1];

        if (
          newRow < 0 ||
          newRow >= size ||
          newCol < 0 ||
          newCol >= size ||
          (grid[newRow][newCol] && grid[newRow][newCol] !== word[i])
        ) {
          canPlace = false;
          break;
        }
      }

      if (canPlace) {
        for (let i = 0; i < word.length; i++) {
          const newRow = row + i * dir[0];
          const newCol = col + i * dir[1];
          grid[newRow][newCol] = word[i];
        }
        return true;
      }
    }
    return false;
  };

  // Colocar las palabras en la cuadrícula
  for (const word of words) {
    if (!placeWord(word.toUpperCase())) {
      console.warn(`No se pudo colocar la palabra: ${word}`);
    }
  }

  // Rellenar las celdas vacías con letras aleatorias
  const alphabet = "ABCDEFGHIJKLMNÑOPQRSTUVWXYZ";
  for (let i = 0; i < size; i++) {
    for (let j = 0; j < size; j++) {
      if (!grid[i][j]) {
        grid[i][j] = alphabet[Math.floor(Math.random() * alphabet.length)];
      }
    }
  }

  return grid;
}
