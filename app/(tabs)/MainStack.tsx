import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import WelcomeScreen from "../../components/screens/WelcomeScreen";
import LoginScreen from "../../components/screens/LoginScreen";
import Games from "../../components/screens/Games";
import BottomTabs from "./BottomTabs"; // Cambia la ruta si es necesario
import Bind from "../Bind";

const Stack = createNativeStackNavigator();

const MainStack = () => {
  return (
    <Stack.Navigator initialRouteName="Welcome">
      <Stack.Screen
        name="Welcome"
        component={WelcomeScreen}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="Login"
        component={LoginScreen}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="Games"
        component={Games}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="Bind"
        component={Bind}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="Tabs"
        component={BottomTabs}
        options={{
          headerShown: false,
        }}
      />
    </Stack.Navigator>
  );
};

export default MainStack;
