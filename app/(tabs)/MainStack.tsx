import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import React from "react";
import Home from "./Home";
import Games from "./Games";
import Books from "./Books";
import Videos from "./Videos";
import Profile from "./Profile";



const Stack = createNativeStackNavigator();

const MainStack = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          name="Home"
          component={Home}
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
          name="Books"
          component={Books}
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="Videos"
          component={Videos}
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="Profile"
          component={Profile}
          options={{
            headerShown: false,
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default MainStack;
