import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import React from "react";
import Home from "../../screens/Home";
import Games from "../../screens/Games";
import Welcome from "@/auth/Welcome";
import LogIn from "@/auth/Login";
import Register from "@/auth/Register";
import BottomTabs from "./_layout";
import JoinWithLineGame from "@/components/joinWithLineGame/JoinWithLineGame";
import Juegos from "../../screens/Juegos";

const Stack = createNativeStackNavigator();

const MainStack = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          name="Welcome"
          component={Welcome}
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="LogIn"
          component={LogIn}
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="Register"
          component={Register}
          options={{
            headerShown: false,
          }}
        />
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
          name="Juegos"
          component={Juegos}
          options={{
            headerShown: false,
          }}
        />
          <Stack.Screen
            name="JoinWithLineGame"
            component={JoinWithLineGame}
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
