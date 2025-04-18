import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { loginUser } from "../../utils/auth";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { LinearGradient } from "expo-linear-gradient";
import FontAwesome from "@expo/vector-icons/FontAwesome";

export default function LoginScreen({ navigation }: { navigation: any }) {
  const [usernameOrEmail, setUsernameOrEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleLogin = async () => {
    if (!usernameOrEmail.trim() || !password.trim()) {
      setMessage("Por favor, completa todos los campos.");
      return;
    }
    try {
      const result = await loginUser(usernameOrEmail, password);
      if (result.success) {
        await AsyncStorage.setItem("username", usernameOrEmail);
        setUsernameOrEmail("");
        setPassword("");
        navigation.replace("MainTabs");
      } else {
        setMessage(result.message);
      }
    } catch (error) {
      setMessage("Ocurrió un error. Por favor, inténtalo de nuevo.");
      console.error("Login error:", error);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}>
      <Text style={styles.title}>Hola de nuevo!</Text>
      <Text style={styles.subtitle}>Inicia sesión en tu cuenta</Text>

      {/* Username */}
      <View style={styles.inputContainer}>
        <FontAwesome name="user" size={20} color="#888" style={styles.icon} />
        <TextInput
          style={styles.input}
          placeholder="Usuario o Correo"
          placeholderTextColor="#999"
          value={usernameOrEmail}
          onChangeText={setUsernameOrEmail}
        />
      </View>

      {/* Password */}
      <View style={styles.inputContainer}>
        <FontAwesome name="lock" size={20} color="#888" style={styles.icon} />
        <TextInput
          style={styles.input}
          placeholder="Contraseña"
          placeholderTextColor="#999"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />
      </View>

      <Text style={styles.forgotText}>¿Olvidaste tu contraseña?</Text>

      {/* Sign In button */}

      {/* Register */}
      <TouchableOpacity onPress={() => navigation.navigate("Register")}>
        <Text style={styles.link}>¿No tienes cuenta? Regístrate</Text>
      </TouchableOpacity>

      {/* Error message */}
      {message ? <Text style={styles.message}>{message}</Text> : null}

      <View style={styles.containerBtnSection}>
        <Text style={styles.buttonText}>Iniciar sesión</Text>
        <TouchableOpacity onPress={handleLogin} style={styles.buttonWrapper}>
          <LinearGradient
            colors={["#4CAF50", "#2196F3"]}
            start={[0, 0]}
            end={[1, 1]}
            style={styles.button}>
            <FontAwesome
              name="arrow-right"
              size={20}
              color="#fff"
              style={{ marginLeft: 10 }}
            />
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 30,
    justifyContent: "center",
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 36,
    fontWeight: "700",
    color: "#333",
    textAlign: "center",
  },
  subtitle: {
    fontSize: 16,
    color: "#888",
    textAlign: "center",
    marginBottom: 30,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 30,
    paddingHorizontal: 20,
    marginBottom: 15,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  icon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    height: 50,
    fontSize: 16,
    color: "#333",
  },
  forgotText: {
    textAlign: "right",
    color: "#888",
    marginBottom: 30,
    fontSize: 14,
  },
  containerBtnSection: {
    marginTop: "20%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",
  },

  buttonWrapper: {
    borderRadius: 30,
    overflow: "hidden",
  },
  button: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: 10,
    paddingLeft: 15,
    paddingRight: 20,
    borderRadius: 30,
  },
  buttonText: {
    color: "#333",
    fontSize: 20,
    fontWeight: "bold",
    marginRight: 10,
  },
  link: {
    textAlign: "center",
    color: "#6c63ff",
    fontSize: 16,
    marginTop: 10,
    textDecorationLine: "underline",
  },
  message: {
    textAlign: "center",
    color: "#d9534f",
    marginTop: 20,
    fontSize: 16,
  },
});
