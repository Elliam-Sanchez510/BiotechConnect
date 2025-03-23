import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import Games from "../../components/screens/Games";
import BottomTabs from "./_layout";
import Bind from "../Bind";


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
    </NavigationContainer>
  );
};

export default MainStack;
