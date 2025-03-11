import React from "react";

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Image,
} from "react-native";

interface StartScreenProps {
  navigation: any;
}

const Welcome = ({ navigation }: StartScreenProps): JSX.Element => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.logoContainer}>
        {/* <Image
          style={styles.imgLogo}
          source={require("../../assets/Imagotipo.png")}
        /> */}
      </View>
      <Text style={styles.title}>Biotech Connect</Text>
      <Text style={styles.subtitle}>
        Tu app para aprender sobre Biología y Biotecnología
      </Text>
      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={[styles.button, styles.loginButton]}
          onPress={() => navigation.navigate("LogIn")}>
          <Text style={styles.buttonText}>Iniciar sesión</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, styles.registerButton]}
          onPress={() => navigation.navigate("Register")}>
          <Text style={styles.buttonText}>Registrarse</Text>
        </TouchableOpacity>
      </View>
      <Text style={styles.infoText}>
        ¿Quieres aprender sobre biología y biotecnología? ¡Regístrate y comienza
        a aprender!
      </Text>
    </SafeAreaView>
  );
};

export default Welcome;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 20,
  },
  title: {
    fontSize: 36,
    fontWeight: "bold",
    color: "#3A6D41",
    marginBottom: 40,
  },

  logoContainer: {
    marginBottom: 20,
  },
  imgLogo: {
    width: 150,
    height: 150,
  },
  subtitle: {
    fontSize: 18,
    color: "#2E4A2B",
    marginBottom: 30,
    textAlign: "center",
    paddingHorizontal: 20,
  },
  buttonContainer: {
    marginTop: "40%",
    width: "100%",
    marginBottom: 40,
  },
  button: {
    height: 50,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    marginVertical: 10,
  },
  loginButton: {
    backgroundColor: "#38845A",
  },
  registerButton: {
    backgroundColor: "#FFA500",
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
  infoText: {
    fontSize: 14,
    color: "#3A6D41",
    textAlign: "center",
    paddingHorizontal: 20,
  },
});
