import AsyncStorage from "@react-native-async-storage/async-storage";

// Función para registrar un usuario
export const registerUser = async (
  completeName: string,
  usernameOrEmail: string,
  password: string
) => {
  try {
    const users = await AsyncStorage.getItem("users");
    const parsedUsers = users ? JSON.parse(users) : [];

    const userExists = parsedUsers.some(
      (user: any) => user.username === usernameOrEmail
    );

    if (userExists) {
      return { success: false, message: "El usuario ya existe" };
    }

    const newUser = {
      completeName,
      username: usernameOrEmail,
      password,
    };

    const updatedUsers = [...parsedUsers, newUser];
    await AsyncStorage.setItem("users", JSON.stringify(updatedUsers));

    return { success: true, message: "Usuario registrado correctamente" };
  } catch (error) {
    console.error("Error al registrar usuario:", error);
    return { success: false, message: "Error al registrar usuario" };
  }
};

// Función para verificar las credenciales
export const loginUser = async (usernameOrEmail: string, password: string) => {
  try {
    const users = await AsyncStorage.getItem("users");
    const parsedUsers = users ? JSON.parse(users) : [];

    const user = parsedUsers.find(
      (user: any) =>
        user.username === usernameOrEmail && user.password === password
    );

    if (!user) {
      return { success: false, message: "Credenciales incorrectas" };
    }

    return { success: true, message: "Inicio de sesión correcto" };
  } catch (error) {
    console.error("Error al iniciar sesión:", error);
    return { success: false, message: "Error al iniciar sesión" };
  }
};

// Función para limpiar las credenciales
export const clearCredentials = async () => {
  try {
    await AsyncStorage.removeItem("credentials");
    return { success: true, message: "Credenciales eliminadas correctamente" };
  } catch (error) {
    console.error("Error al cerrar sesión:", error);
    return { success: false, message: "Error al cerrar sesión" };
  }
};
