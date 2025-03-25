import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet } from "react-native";
import { loginUser } from "../../utils/auth";
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function LoginScreen({ navigation }: { navigation: any }) {
  const [usernameOrEmail, setUsernameOrEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleLogin = async () => {
    const result = await loginUser(usernameOrEmail, password);

    if (result.success) {
      await AsyncStorage.setItem("username", usernameOrEmail);
      navigation.replace("MainTabs");
    } else {
      try {
        if (!usernameOrEmail.trim() || !password.trim()) {
          setMessage("Por favor, completa todos los campos.");
          return;
        }

        const result = await loginUser(usernameOrEmail, password);
        setMessage(result.message);

        if (result.success) {
          setUsernameOrEmail("");
          setPassword("");
          navigation.replace("MainTabs");
        }
      } catch (error) {
        setMessage("Ocurrió un error. Por favor, inténtalo de nuevo.");
        console.error("Login error:", error);
      }
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Iniciar Sesión</Text>
      <TextInput
        style={styles.input}
        placeholder="Usuario o Correo Electrónico"
        value={usernameOrEmail}
        onChangeText={setUsernameOrEmail}
      />
      <TextInput
        style={styles.input}
        placeholder="Contraseña"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />
      <Button title="Iniciar Sesión" onPress={handleLogin} />
      <Button
        title="¿No tienes cuenta? Regístrate"
        onPress={() => navigation.navigate("Register")}
      />
      {message ? <Text style={styles.message}>{message}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 16,
    textAlign: "center",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 8,
    marginBottom: 16,
  },
  message: {
    marginTop: 16,
    textAlign: "center",
    color: "red",
  },
});