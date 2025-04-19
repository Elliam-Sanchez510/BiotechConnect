import React, { useState } from "react";
import {
  Image,
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { WebView } from "react-native-webview";

const driveLinks = [
  {
    id: "1",
    title: "Libro 1: Introducción a la Biotecnología",
    uri: "https://drive.google.com/file/d/1HTBohmwh0BZMaxmNRUVfuEIdtxevrNra/preview",
    cover: require("../../assets/images/book3.png"), // Imagen local
  },
  {
    id: "2",
    title: "Libro 2: Genética Básica",
    uri: "https://drive.google.com/file/d/1oUkmSWFxhJevKX1OvpnU9eRoLDwbrIoK/preview",
    cover: require("../../assets/images/book2.png"), // Imagen local
  },
  {
    id: "3",
    title: "Libro 3: Biología Molecular",
    uri: "https://drive.google.com/file/d/1XSIfBN_opNZs1ISQul8mdYmwMyWr2qRH/preview",
    cover: require("../../assets/images/book1.png"), // Imagen local
  },
];

const Books = () => {
  const [selectedBookUri, setSelectedBookUri] = useState<string | null>(null);

  const openBook = (bookUri: string) => {
    setSelectedBookUri(bookUri); // Establece el URI del libro seleccionado
  };

  const closeBook = () => {
    setSelectedBookUri(null); // Cierra el visor de PDF
  };

  const renderBookCard = ({ item }: { item: (typeof driveLinks)[0] }) => (
    <TouchableOpacity style={styles.card} onPress={() => openBook(item.uri)}>
      <Image source={item.cover} style={styles.cover} />
      <View style={styles.cardContent}>
        <Text style={styles.cardTitle}>{item.title}</Text>
      </View>
    </TouchableOpacity>
  );

  if (selectedBookUri) {
    return (
      <View style={styles.container}>
        <Text style={styles.header}>Visor de PDF</Text>
        <WebView
          source={{
            uri: selectedBookUri,
          }}
          style={styles.webview}
        />
        <TouchableOpacity style={styles.closeButton} onPress={closeBook}>
          <Text style={styles.closeButtonText}>Cerrar</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Biblioteca de Libros</Text>
      <FlatList
        data={driveLinks}
        keyExtractor={(item) => item.id}
        renderItem={renderBookCard}
        contentContainerStyle={styles.list}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8fafc",
    padding: 16,
  },
  header: {
    marginTop: 20,
    fontSize: 24,
    fontWeight: "bold",
    color: "#1e293b",
    marginBottom: 20,
    textAlign: "center",
  },
  list: {
    paddingBottom: 16,
  },
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 10,

    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#1e293b",
  },
  webview: {
    flex: 1,
    marginBottom: 16,
  },
  closeButton: {
    backgroundColor: "#ff5252",
    padding: 10,
    borderRadius: 5,
    alignItems: "center",
    marginTop: 10,
  },
  closeButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  cover: {
    width: "100%",
    height: 180,
    borderRadius: 10,
  },
  cardContent: {
    padding: 12,
  },
});

export default Books;
