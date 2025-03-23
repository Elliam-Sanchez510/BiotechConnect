import AsyncStorage from "@react-native-async-storage/async-storage";

// Función para registrar un usuario
export const registerUser = async (username: string, password: string) => {
  try {
    const users = await AsyncStorage.getItem("users");
    const parsedUsers = users ? JSON.parse(users) : [];

    const userExists = parsedUsers.some(
      (user: any) => user.username === username
    );
    if (userExists) {
      return { success: false, message: "El usuario ya existe" };
    }

    const newUser = { username, password };
    parsedUsers.push(newUser);

    await AsyncStorage.setItem("users", JSON.stringify(parsedUsers));
    return { success: true, message: "Usuario registrado exitosamente" };
  } catch (error) {
    console.error("Error al registrar usuario:", error);
    return { success: false, message: "Error al registrar usuario" };
  }
};

// Función para verificar las credenciales
export const loginUser = async (username: string, password: string) => {
  try {
    const users = await AsyncStorage.getItem("users");
    const parsedUsers = users ? JSON.parse(users) : [];

    const user = parsedUsers.find(
      (user: any) => user.username === username && user.password === password
    );

    if (user) {
      return { success: true, message: "Inicio de sesión exitoso" };
    } else {
      return { success: false, message: "Credenciales incorrectas" };
    }
  } catch (error) {
    console.error("Error al iniciar sesión:", error);
    return { success: false, message: "Error al iniciar sesión" };
  }
};

// Función para limpiar las credenciales
export const clearCredentials = async () => {
  try {
    await AsyncStorage.removeItem("users"); // Elimina los usuarios almacenados
    return { success: true, message: "Credenciales eliminadas correctamente" };
  } catch (error) {
    console.error("Error al limpiar las credenciales:", error);
    return { success: false, message: "Error al limpiar las credenciales" };
  }
};
