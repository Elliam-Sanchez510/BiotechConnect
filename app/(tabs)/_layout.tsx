import React from "react";
import { StyleSheet, View } from "react-native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import Entypo from "@expo/vector-icons/Entypo";
import Home from "../../components/screens/Home";
import Books from "../../components/screens/Books";
import Videos from "../../components/screens/Videos";
import Profile from "../../components/screens/Profile";
import Games from "../../components/screens/Games";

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
            <Entypo name="home" size={size + 6} color={color} />
          ),
          tabBarLabel: "Inicio",
        }}
      />
      <Tab.Screen
        name="Juegos"
        component={Games}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Entypo name="game-controller" size={size} color={color} />
          ),
          tabBarLabel: "Mis Juegos",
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
        }}
      />
      <Tab.Screen
        name="Videos"
        component={Videos}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Entypo name="video" size={size} color={color} />
          ),
          tabBarLabel: "Videos",
        }}
      />
      <Tab.Screen
        name="Perfil"
        component={Profile}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Entypo name="user" size={size} color={color} />
          ),
          tabBarLabel: "Perfil",
        }}
      />
    </Tab.Navigator>
  );
};

export default BottomTabs;

const styles = StyleSheet.create({
  tabBarStyle: {
    borderTopWidth: 0,
    elevation: 10,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowOffset: {
      width: 0,
      height: 10,
    },
    shadowRadius: 10,
    paddingBottom: 5,
    height: 60,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
});