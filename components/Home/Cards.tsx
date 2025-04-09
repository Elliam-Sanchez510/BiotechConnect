import React from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import Svg, { Circle, Defs, LinearGradient, Stop } from "react-native-svg";

const data = [
  {
    id: 1,
    title: "Selecciona la Respuesta Correcta",
    subtitle: "Quiz de selección de respuesta",
    charts: "100%",
    navigateTo: "",
  },
  {
    id: 2,
    title: "Seleciona los Pares",
    subtitle: "Examen de selección de pares",
    charts: "50%",

    navigateTo: "",
  },
  {
    id: 3,
    title: "Falso o Verdadero",
    subtitle: "Examen de verdadero o falso",
    charts: "75%",

    navigateTo: "",
  },
  {
    id: 4,
    title: "Sopa de Letras",
    subtitle: "Examen de sopa de letras",
    charts: "25%",
    navigateTo: "",
  },
];

// Definir un array de colores para las tarjetas
const cardColors = ["#9C27B0", "#4CAF50", "#8BC34A", "#00BCD4"];

interface CardsProps {
  navigation: any;
}

const Card = ({ navigation }: CardsProps): JSX.Element => {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
      <View style={{ flexDirection: "row" }}>
        {data.map((item, index) => (
          <View
            key={item.id}
            style={[styles.card, { backgroundColor: cardColors[index] }]}>
            <Svg width="152" height="136" viewBox="0 0 152 136" fill="none">
              <Circle
                opacity="0.2"
                cx="45.0752"
                cy="29.8396"
                r="106"
                transform="rotate(-0.148779 45.0752 29.8396)"
                fill="url(#paint0_linear_2367_374)"
              />
              <Defs>
                <LinearGradient
                  id="paint0_linear_2367_374"
                  x1="45.0752"
                  y1="-76.1604"
                  x2="86.0752"
                  y2="135.84"
                  gradientUnits="userSpaceOnUse">
                  <Stop stopColor="#BCF9FF" />
                  <Stop offset="1" stopColor="#82EFFF" stopOpacity="0" />
                </LinearGradient>
              </Defs>
            </Svg>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={{ color: "#fff", marginLeft: "5%" }}>
              {item.subtitle}
            </Text>
            <View style={styles.svgButton}>
              <Svg width="470" height="250" viewBox="0 0 109 200" fill="none">
                <Circle
                  opacity="0.2"
                  cx="139.329"
                  cy="127.128"
                  r="139"
                  transform="rotate(-0.148779 139.329 127.128)"
                  fill="url(#paint0_linear_2367_375)"
                />
                <Defs>
                  <LinearGradient
                    id="paint0_linear_2367_375"
                    x1="139.329"
                    y1="-11.8722"
                    x2="193.093"
                    y2="266.128"
                    gradientUnits="userSpaceOnUse">
                    <Stop stopColor="#BCF9FF" />
                    <Stop offset="1" stopColor="#82EFFF" stopOpacity="0" />
                  </LinearGradient>
                </Defs>
              </Svg>
              <View style={styles.chartsContainer}>
                <Svg width="100" height="100" viewBox="0 0 100 100" fill="none">
                  <Circle
                    cx="50"
                    cy="50"
                    r="45"
                    stroke="#fff"
                    strokeWidth="10"
                    strokeDasharray="283"
                    strokeDashoffset={item.charts}
                  />
                  <Text
                    style={{
                      color: "#fff",
                      fontSize: 24,
                      fontWeight: "bold",
                      textAlign: "center",
                      marginTop: "38%",
                    }}>
                    {item.charts}
                  </Text>
                </Svg>
              </View>
              <TouchableOpacity
                onPress={() => navigation.navigate(item.navigateTo)}
                style={styles.containerBtn}>
                <Text style={styles.textBtn}> Ver Datos</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: 10,
    shadowColor: "#000",
    marginTop: "2%",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    marginBottom: 20,
    width: 350,
    height: 220,
    marginLeft: 10,
  },
  title: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "bold",
    marginTop: "-30%",
    marginLeft: "5%",
  },
  svgButton: {
    marginTop: "-30%",
    marginLeft: "5%",
  },
  containerBtn: {
    backgroundColor: "rgba(200, 200, 200, 0.5)",
    width: 100,
    height: 50,
    borderRadius: 8,
    marginLeft: "5%",
    marginTop: "10%",
    marginBottom: "5%",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#fff",
  },
  textBtn: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
    textAlign: "center",
  },
  img: {
    width: 220,
    height: 220,
  },
  chartsContainer: {
    marginLeft: "60%",
    marginTop: "-35%",
    marginBottom: "-25%",
  },
});

export default Card;
