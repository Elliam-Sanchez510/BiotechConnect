import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import WelcomeScreen from "../screens/WelcomeScreen";
import LoginScreen from "../screens/auth/LoginScreen";
import RegisterScreen from "../screens/auth/RegisterScreen"; // Importa la pantalla de registro
import BottomTabs from "./BottomTabs"; // Importa las tabs desde el archivo correcto
import Profile from "../screens/Profile";
import Privacy from "../setting/Privacy";
import ShareProfile from "../setting/ShareProfile";
import ActivityCenter from "../setting/ActivityCenter";
import Saved from "../setting/Saved";
import DarkMode from "../setting/DarkMode";
import Security from "../setting/Security";
import PdfReader from "../screens/PdfReader";

const Stack = createStackNavigator();

export default function App() {
  return (
    <Stack.Navigator
      initialRouteName="Welcome"
      screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Welcome" component={WelcomeScreen} />
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Register" component={RegisterScreen} />
      <Stack.Screen name="MainTabs" component={BottomTabs} />
      <Stack.Screen name="Profile" component={Profile} />
      <Stack.Screen name="Privacy" component={Privacy} />
      <Stack.Screen name="Security" component={Security} />
      <Stack.Screen name="ShareProfile" component={ShareProfile} />
      <Stack.Screen name="ActivityCenter" component={ActivityCenter} />
      <Stack.Screen name="Saved" component={Saved} />
      <Stack.Screen name="PdfReader" component={PdfReader} />
      <Stack.Screen name="DarkMode" component={DarkMode} />
    </Stack.Navigator>
  );
}
