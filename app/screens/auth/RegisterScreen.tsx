import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { registerUser } from "../../utils/auth";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function RegisterScreen({ navigation }: { navigation: any }) {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleRegister = async () => {
    if (!username.trim() || !email.trim() || !password.trim()) {
      setMessage("Por favor, completa todos los campos.");
      return;
    }
    try {
      const result = await registerUser(username, email, password);
      if (result.success) {
        await AsyncStorage.setItem("username", username);
        setUsername("");
        setEmail("");
        setPassword("");
        navigation.replace("MainTabs");
      } else {
        setMessage(result.message);
      }
    } catch (error) {
      setMessage("Ocurrió un error. Por favor, inténtalo de nuevo.");
      console.error("Register error:", error);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🌱 Crear Cuenta</Text>
      <TextInput
        style={styles.input}
        placeholder="Nombre de usuario"
        placeholderTextColor="#6c757d"
        value={username}
        onChangeText={setUsername}
      />
      <TextInput
        style={styles.input}
        placeholder="Correo Electrónico"
        placeholderTextColor="#6c757d"
        value={email}
        keyboardType="email-address"
        onChangeText={setEmail}
      />
      <TextInput
        style={styles.input}
        placeholder="Contraseña"
        placeholderTextColor="#6c757d"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />
      <TouchableOpacity style={styles.button} onPress={handleRegister}>
        <Text style={styles.buttonText}>Registrarse</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => navigation.navigate("Login")}>
        <Text style={styles.link}>¿Ya tienes cuenta? Inicia sesión</Text>
      </TouchableOpacity>
      {message ? <Text style={styles.message}>{message}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
    backgroundColor: "#f4f8f2",
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
    color: "#2d6a4f",
  },
  input: {
    borderWidth: 1,
    borderColor: "#6c757d",
    borderRadius: 10,
    padding: 12,
    marginBottom: 16,
    backgroundColor: "#ffffff",
    fontSize: 16,
  },
  button: {
    backgroundColor: "#2d6a4f",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 10,
  },
  buttonText: {
    color: "#ffffff",
    fontSize: 18,
    fontWeight: "bold",
  },
  link: {
    color: "#1b4332",
    fontSize: 16,
    textAlign: "center",
    textDecorationLine: "underline",
  },
  message: {
    marginTop: 16,
    textAlign: "center",
    color: "#d90429",
    fontSize: 16,
  },
});
