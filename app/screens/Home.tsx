import React from "react";
import {
  Text,
  View,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { FontAwesome5, Entypo } from "@expo/vector-icons";
import { librosLeidos, UltimosVideos } from "../utils/data";
import Card from "@/components/Home/Cards";

interface HomeProps {
  navigation: any;
}

const Home = ({ navigation }: HomeProps) => {
  return (
    <ScrollView style={styles.scrollContainer}>
      <View style={styles.container}>
        {/* Encabezado */}
        <View style={styles.header}>
          <Text style={styles.greeting}>🌿 Bienvenido</Text>
          <Card navigation={navigation} />
          <Text style={styles.subtitle}>¿Qué deseas aprender hoy?</Text>
        </View>

        {/* Botón principal */}
        <TouchableOpacity
          style={styles.mainButton}
          onPress={() => navigation.navigate("LearnMore")}>
          <Text style={styles.mainButtonText}>Seguir Aprendiendo</Text>
          <FontAwesome5 name="chevron-right" size={18} color="white" />
        </TouchableOpacity>

        {/* Sección de Libros Leídos */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>📚 Libros Leídos</Text>
          {librosLeidos.map((libro) => (
            <View key={libro.id} style={styles.card}>
              <View style={styles.cardContent}>
                <Entypo name="book" size={24} color="#4CAF50" />
                <View style={styles.cardTextContainer}>
                  <Text style={styles.cardTitle}>{libro.titulo}</Text>
                  <Text style={styles.cardSubtitle}>{libro.autor}</Text>
                  <Text style={styles.cardDate}>{libro.fechaLectura}</Text>
                </View>
              </View>
            </View>
          ))}
        </View>

        {/* Sección de Últimos Videos */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🎥 Últimos Videos</Text>
          {UltimosVideos.map((video) => (
            <View key={video.id} style={styles.card}>
              <View style={styles.cardContent}>
                <FontAwesome5 name="youtube" size={24} color="#FF0000" />
                <View style={styles.cardTextContainer}>
                  <Text style={styles.cardTitle}>{video.titulo}</Text>
                  <Text style={styles.cardSubtitle}>{video.detalle}</Text>
                  <Text style={styles.cardDate}>{video.fechaPublicacion}</Text>
                </View>
              </View>
            </View>
          ))}
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scrollContainer: {
    marginTop: "10%",
    flex: 1,
    backgroundColor: "#F5F5F5",
  },
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  header: {
    marginBottom: 20,
    alignItems: "center",
  },
  greeting: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#2E7D32",
  },
  subtitle: {
    fontSize: 18,
    color: "#6C757D",
    marginTop: 5,
  },
  mainButton: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#00BCD4",
    borderRadius: 10,
    paddingVertical: 12,
    marginBottom: 30,
  },
  mainButtonText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "white",
    marginRight: 10,
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#2E7D32",
    marginBottom: 10,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 10,
    padding: 15,
    marginBottom: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardContent: {
    flexDirection: "row",
    alignItems: "center",
  },
  cardTextContainer: {
    marginLeft: 10,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#2E7D32",
  },
  cardSubtitle: {
    fontSize: 14,
    color: "#6C757D",
  },
  cardDate: {
    fontSize: 12,
    color: "#9E9E9E",
  },
});

export default Home;
