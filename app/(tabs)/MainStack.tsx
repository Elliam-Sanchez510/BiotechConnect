import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import Games from "../../screens/Games";
import Joinwithadash from "../Joinwithadash";

const Stack = createNativeStackNavigator();

const MainStack = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          name="Games"
          component={Games}
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="Unir"
          component={Joinwithadash}
          options={{
            headerShown: false,
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default MainStack;
