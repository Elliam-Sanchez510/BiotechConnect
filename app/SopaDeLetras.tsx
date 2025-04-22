import React, { useState, useMemo, useEffect } from 'react';
import {
  Text,
  View,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  ScrollView,
} from 'react-native';

const niveles = [
  {
    nombre: 'Nivel 1 - Célula',
    palabras: ['ADN', 'CELULA', 'GEN', 'MITOCONDRIA', 'FOTOSINTESIS'],
  },
  {
    nombre: 'Nivel 2 - Sistema Nervioso',
    palabras: ['NEURONA', 'SINAPSIS', 'AXON', 'CEREBRO', 'MEDULA'],
  },
  {
    nombre: 'Nivel 3 - Sistema Circulatorio',
    palabras: ['CORAZON', 'ARTERIA', 'VENA', 'SANGRE', 'PLAQUETAS'],
  },
];

const generarSopa = (palabras: string[]) => {
  const filas = 12;
  const columnas = 12;
  const letras = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const sopa: string[][] = Array.from({ length: filas }, () =>
    Array.from({ length: columnas }, () => letras[Math.floor(Math.random() * letras.length)]),
  );

  const posicionesUsadas: Set<string> = new Set();

  const insertarPalabra = (palabra: string) => {
    const direccion = Math.random() < 0.5 ? 'H' : 'V';
    const largo = palabra.length;

    let fila = 0;
    let columna = 0;
    let colocada = false;

    for (let intentos = 0; intentos < 100 && !colocada; intentos++) {
      fila = Math.floor(Math.random() * (direccion === 'H' ? filas : filas - largo));
      columna = Math.floor(Math.random() * (direccion === 'V' ? columnas : columnas - largo));

      let espacioDisponible = true;

      for (let i = 0; i < largo; i++) {
        const f = direccion === 'H' ? fila : fila + i;
        const c = direccion === 'H' ? columna + i : columna;
        if (posicionesUsadas.has(`${f},${c}`)) {
          espacioDisponible = false;
          break;
        }
      }

      if (espacioDisponible) {
        for (let i = 0; i < largo; i++) {
          const f = direccion === 'H' ? fila : fila + i;
          const c = direccion === 'H' ? columna + i : columna;
          sopa[f][c] = palabra[i];
          posicionesUsadas.add(`${f},${c}`);
        }
        colocada = true;
      }
    }
  };

  palabras.forEach(insertarPalabra);
  return sopa;
};

export default function SopaDeLetras() {
  const [nivelActual, setNivelActual] = useState(0);
  const palabrasObjetivo = niveles[nivelActual].palabras;
  const [seleccion, setSeleccion] = useState<{ fila: number; columna: number }[]>([]);
  const [palabrasEncontradas, setPalabrasEncontradas] = useState<string[]>([]);
  const [coordenadasCorrectas, setCoordenadasCorrectas] = useState<{ fila: number; columna: number }[]>([]);
  const sopa = useMemo(() => generarSopa(palabrasObjetivo), [nivelActual]);

  const manejarSeleccion = (fila: number, columna: number) => {
    const yaCorrecta = coordenadasCorrectas.some(
      coord => coord.fila === fila && coord.columna === columna,
    );
    if (yaCorrecta) return;

    const yaSeleccionada = seleccion.find(sel => sel.fila === fila && sel.columna === columna);
    if (yaSeleccionada) {
      setSeleccion(seleccion.filter(sel => !(sel.fila === fila && sel.columna === columna)));
    } else {
      setSeleccion([...seleccion, { fila, columna }]);
    }
  };

  const comprobarSeleccion = () => {
    const letrasSeleccionadas = seleccion.map(sel => sopa[sel.fila][sel.columna]);
    const palabraFormada = letrasSeleccionadas.join('');
    const palabraFormadaInversa = letrasSeleccionadas.slice().reverse().join('');

    const encontrada = palabrasObjetivo.find(
      p =>
        (p === palabraFormada || p === palabraFormadaInversa) &&
        !palabrasEncontradas.includes(p),
    );

    if (encontrada) {
      setPalabrasEncontradas([...palabrasEncontradas, encontrada]);
      setCoordenadasCorrectas([...coordenadasCorrectas, ...seleccion]);
    }

    setSeleccion([]);
  };

  useEffect(() => {
    if (palabrasEncontradas.length === palabrasObjetivo.length) {
      // Eliminar el Alert que antes mostraba el mensaje de "Pasando al siguiente nivel"
    }
  }, [palabrasEncontradas]);

  const siguienteNivel = () => {
    setNivelActual(nivelActual + 1);
    setSeleccion([]);
    setPalabrasEncontradas([]);
    setCoordenadasCorrectas([]);
  };

  const screenWidth = Dimensions.get('window').width;
  const cellSize = Math.floor((screenWidth - 40) / sopa[0].length);

  const estaSeleccionada = (fila: number, columna: number) =>
    seleccion.some(sel => sel.fila === fila && sel.columna === columna);

  const esCorrecta = (fila: number, columna: number) =>
    coordenadasCorrectas.some(coord => coord.fila === fila && coord.columna === columna);

  return (
    <ScrollView contentContainerStyle={styles.scroll}>
      <Text style={styles.titulo}>{niveles[nivelActual].nombre}</Text>

      <View style={styles.grid}>
        {sopa.map((fila, i) => (
          <View key={i} style={styles.fila}>
            {fila.map((letra, j) => {
              const seleccionada = estaSeleccionada(i, j);
              const correcta = esCorrecta(i, j);
              return (
                <TouchableOpacity
                  key={j}
                  onPress={() => manejarSeleccion(i, j)}
                  disabled={correcta}
                  style={[
                    styles.celda,
                    { width: cellSize, height: cellSize },
                    seleccionada && styles.seleccionada,
                    correcta && styles.correcta,
                  ]}
                >
                  <Text style={styles.letra}>{letra}</Text>
                </TouchableOpacity>
              );
            })}
          </View>
        ))}
      </View>

      <TouchableOpacity
        style={[
          styles.boton,
          seleccion.length < 2 && { backgroundColor: '#ccc' },
        ]}
        onPress={comprobarSeleccion}
        disabled={seleccion.length < 2}
      >
        <Text style={styles.botonTexto}>Comprobar selección</Text>
      </TouchableOpacity>

      <Text style={styles.listaTitulo}>📋 Palabras a buscar:</Text>
      {palabrasObjetivo.map((palabra, index) => (
        <Text
          key={index}
          style={{
            color: palabrasEncontradas.includes(palabra) ? 'green' : 'black',
            fontWeight: palabrasEncontradas.includes(palabra) ? 'bold' : 'normal',
          }}
        >
          {palabra} {palabrasEncontradas.includes(palabra) ? '✓' : ''}
        </Text>
      ))}

      {palabrasEncontradas.length === palabrasObjetivo.length && nivelActual < niveles.length - 1 && (
        <View style={styles.completado}>
          <Text style={styles.nivelCompletado}>Nivel completado</Text>
          <TouchableOpacity style={styles.button} onPress={siguienteNivel}>
            <Text style={styles.buttonText}>Siguiente Nivel</Text>
          </TouchableOpacity>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    padding: 20,
    backgroundColor: '#fff',
    alignItems: 'center',
    flexGrow: 1,
  },
  titulo: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },
  grid: {
    marginBottom: 20,
  },
  fila: {
    flexDirection: 'row',
  },
  celda: {
    borderWidth: 1,
    borderColor: '#ccc',
    justifyContent: 'center',
    alignItems: 'center',
    margin: 1,
  },
  seleccionada: {
    backgroundColor: '#add8e6',
  },
  correcta: {
    backgroundColor: '#a6e3a1',
  },
  letra: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  boton: {
    backgroundColor: '#007aff',
    padding: 10,
    borderRadius: 6,
    alignItems: 'center',
    marginBottom: 15,
  },
  botonTexto: {
    color: '#fff',
    fontWeight: 'bold',
  },
  listaTitulo: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  button: {
    backgroundColor: '#007aff',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 5,
    marginTop: 20,
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  completado: {
    marginTop: 20,
    alignItems: 'center',
  },
  nivelCompletado: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },
});
