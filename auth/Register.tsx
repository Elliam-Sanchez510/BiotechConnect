import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import FormRegister from "./FormRegister";

interface LogInProps {
  navigation: any;
}


const Register = ({ navigation }: LogInProps): JSX.Element => {
  return (
    <View style={styles.container}>
      <View style={styles.containerTitle}></View>
      <FormRegister navigation={navigation} />
      <TouchableOpacity
        style={{
          alignItems: "center",
        }}>
        <View style={styles.otherOptions}>
          <Text>Ya tienes cuenta? </Text>
          <Text
            style={styles.signUpLink}
            onPress={() => navigation.navigate("LogIn")}>
            Iniciar sesión
          </Text>
        </View>
      </TouchableOpacity>
    </View>
  );
};

export default Register;
const styles = StyleSheet.create({
  container: {
    flex: 1,

    justifyContent: "center",
  },
  containerTitle: {
    alignItems: "center",
  },
  containerLogo: {
    marginTop: 50,
    marginBottom: 50,
    alignItems: "center",
  },
  title: {
    fontSize: 40,
    fontWeight: "bold",
    color: "#000",
  },
  details: {
    fontSize: 50,
    fontWeight: "bold",
    color: "#fff",
  },
  subtitle: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },
  input: {
    height: 40,
    borderColor: "gray",
    borderWidth: 1,
    marginBottom: 20,
  },

  signUpLink: {
    color: "#FFA500",
    fontWeight: "bold",
  },
  otherOptions: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 20,
  },
});
