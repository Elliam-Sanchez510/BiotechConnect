import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { View } from "react-native";
import Home from "../screens/Home";
import Games from "../screens/Games";
import Books from "../screens/Books";
import Profile from "../screens/Profile";
import Videos from "../screens/Videos";
import { AntDesign, Entypo, FontAwesome6 } from "@expo/vector-icons";
import { StyleSheet } from "react-native";

const Tab = createBottomTabNavigator();

const BottomTabs = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: "#38845A",
        tabBarInactiveTintColor: "#6B6B6B",
        tabBarStyle: styles.tabBarStyle,
        tabBarShowLabel: false,
        headerShown: true,
        tabBarHideOnKeyboard: true,
      }}>
      <Tab.Screen
        name="Inicio"
        component={Home}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Entypo name="home" size={size} color={color} />
          ),
          tabBarLabel: "Inicio",
          headerShown: false,
        }}
      />

      <Tab.Screen
        name="Libros"
        component={Books}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Entypo name="book" size={size} color={color} />
          ),
          tabBarLabel: "Mis Libros",
          headerShown: false,
        }}
      />
      <Tab.Screen
        name="Juegos"
        component={Games}
        options={{
          tabBarIcon: ({ color, size }) => (
            <View
              style={{
                backgroundColor: "#38845A",
                borderRadius: 50,
                width: 60,
                height: 60,
                justifyContent: "center",
                alignItems: "center",
                position: "absolute",
                top: -30,
                shadowColor: "#000",
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.25,
                shadowRadius: 3.84,
                elevation: 5,
              }}>
              <Entypo name="game-controller" size={size} color="#fff" />
            </View>
          ),
          tabBarLabel: "Mis Juegos",
          headerShown: false,
        }}
      />
      <Tab.Screen
        name="Videos"
        component={Videos}
        options={{
          tabBarIcon: ({ color, size }) => (
            <View style={{}}>
              <AntDesign name="youtube" size={size + 5} color={color} />
            </View>
          ),
          tabBarLabel: "Videos",
          headerShown: false,
        }}
      />
      <Tab.Screen
        name="Perfil"
        component={Profile}
        options={{
          tabBarIcon: ({ color, size }) => (
            <FontAwesome6 name="user-large" size={size} color={color} />
          ),
          tabBarLabel: "Perfil",
          headerShown: false,
        }}
      />
    </Tab.Navigator>
  );
};

export default BottomTabs;

const styles = StyleSheet.create({
  tabBarStyle: {
    elevation: 10,
    backgroundColor: "#fff",
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowOffset: {
      width: 0,
      height: 10,
    },
    shadowRadius: 10,
    marginBottom: 10,
    marginHorizontal: 10,
    borderRadius: 20,
    paddingTop: 5,
    height: 60,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
});
