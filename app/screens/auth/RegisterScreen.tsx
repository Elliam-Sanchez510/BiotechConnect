import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet } from "react-native";
import { registerUser } from "../../utils/auth";
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function RegisterScreen({ navigation }: { navigation: any }) {
  const [completeName, setCompleteName] = useState("");
  const [usernameOrEmail, setUsernameOrEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleRegister = async () => {
    const result = await registerUser(username, password);

    if (result.success) {
      await AsyncStorage.setItem("username", username);
      setMessage("Registro exitoso");
    } else {
      setMessage(result.message);
    if (!completeName.trim() || !usernameOrEmail.trim() || !password.trim()) {
      setMessage("Por favor, completa todos los campos.");
      return;
    }
    const result = await registerUser(completeName, usernameOrEmail, password);
    setMessage(result.message);

    if (result.success) {
      setCompleteName("");
      setUsernameOrEmail("");
      setPassword("");
      navigation.replace("Login");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Registrar Usuario</Text>
      <TextInput
        style={styles.input}
        placeholder="Nombre Completo"
        value={completeName}
        onChangeText={setCompleteName}
      />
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
      <Button title="Registrar" onPress={handleRegister} />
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
    color: "green",
  },
});
