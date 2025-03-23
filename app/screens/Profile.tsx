import React from "react";
import { View, Text, Button, StyleSheet } from "react-native";
import { clearCredentials } from "../utils/auth";

export default function ProfileScreen({ navigation }: { navigation: any }) {
  const handleLogout = async () => {
    const result = await clearCredentials();
    if (result.success) {
      navigation.replace("Login"); // Redirige al usuario a la pantalla de inicio de sesión
    } else {
      alert(result.message); // Muestra un mensaje de error si ocurre un problema
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Perfil</Text>
      <Button title="Cerrar Sesión" onPress={handleLogout} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 16,
  },
});
