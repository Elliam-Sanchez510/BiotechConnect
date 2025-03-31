import React from "react";
import {
  Text,
  View,
  StyleSheet,
  ScrollView,
  Alert,
  TouchableOpacity,
} from "react-native";

import Card from "@/components/Home/Cards";
import { FontAwesome5, Entypo } from "@expo/vector-icons";
import { librosLeidos, UltimosVideos } from "../utils/data";

interface HomeProps {
  navigation: any;
}

const Home = ({ navigation }: HomeProps) => {
  const handleCardPress = (title: string, message: string) => {
    Alert.alert(title, message);
  };

  return (
    <ScrollView style={styles.scrollContainer}>
      <View style={styles.container}>
        <Text style={styles.title}>🌿 Hola, ¿Qué deseas aprender hoy?</Text>
        <Card navigation={navigation} />

        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Seguir Aprendiendo</Text>
          <FontAwesome5 name="chevron-right" size={18} color="white" />
        </TouchableOpacity>

        <View style={styles.section}>
          <Text style={styles.title}>Libros Leídos</Text>
          {librosLeidos.map((libro) => (
            <View key={libro.id} style={styles.card}>
              <Text style={styles.cardText}>{libro.titulo}</Text>
              <Text>{libro.autor}</Text>
              <Text>{libro.fechaLectura}</Text>
              <View style={{ flexDirection: "row", alignItems: "center" }}>
                <Entypo name="book" size={24} color="black" />
              </View>
            </View>
          ))}
        </View>
        <View style={styles.section}>
          <Text style={styles.title}>Últimos Videos</Text>
          {UltimosVideos.map((video) => (
            <View key={video.id} style={styles.card}>
              <Text style={styles.cardText}>{video.titulo}</Text>
              <Text>{video.detalle}</Text>
              <Text>{video.fechaPublicacion}</Text>
              <Text>{video.duracion}</Text>
              <View className="flex-row items-center">
                <FontAwesome5 name="youtube" size={24} color="black" />
              </View>
            </View>
          ))}
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
  },
  scrollContainer: {
    flex: 1,
    marginTop: "10%",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#2E7D32",
    marginBottom: 15,
  },
  button: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#2E7D32",
    borderRadius: 10,
    paddingVertical: 12,
    marginBottom: 30,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "white",
    marginRight: 10,
  },
  section: {
    marginBottom: 20,
  },
  card: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  cardText: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 5,
    color: "#2E7D32",
  },
});

export default Home;
