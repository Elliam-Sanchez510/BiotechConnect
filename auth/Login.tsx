import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import FormLogin from "./FormLogin";

interface LogInProps {
  navigation: any;
}


const LogIn = ({ navigation }: LogInProps): JSX.Element => {
  return (
    <View style={styles.container}>
      <View style={styles.containerTitle}></View>
      <FormLogin navigation={navigation} />
      <TouchableOpacity
        style={{
          alignItems: "center",
        }}>
        <View style={styles.otherOptions}>
          <Text>Don't have an account? </Text>
          <Text
            style={styles.signUpLink}
            onPress={() => navigation.navigate("Register")}>
            Sign up
          </Text>
        </View>
      </TouchableOpacity>
    </View>
  );
};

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

export default LogIn;
