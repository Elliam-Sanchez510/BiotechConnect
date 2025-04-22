import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import WelcomeScreen from "../screens/WelcomeScreen";
import Games from "../screens/Games";
import BottomTabs from "./BottomTabs";
import PalabrasPares from "../PalabrasPares";

const Stack = createNativeStackNavigator();

const MainStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        animation: "slide_from_right",
      }}

      initialRouteName="Welcome">


      <Stack.Screen
        name="Welcome"
        component={WelcomeScreen}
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
        name="PalabrasPares"
        component={PalabrasPares}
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
