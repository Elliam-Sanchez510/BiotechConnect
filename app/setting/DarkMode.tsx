import React, { useState } from 'react';
import { View, Text, Switch, StyleSheet } from 'react-native';

export function DarkMode() {
    const [isDarkMode, setIsDarkMode] = useState(false);

    const toggleSwitch = () => setIsDarkMode(previousState => !previousState);

    return (
        <View style={[styles.container, isDarkMode ? styles.darkBackground : styles.lightBackground]}>
            <Text style={[styles.title, isDarkMode ? styles.darkText : styles.lightText]}>
                Modo Oscuro
            </Text>
            <Switch
                trackColor={{ false: "#767577", true: "#81b0ff" }}
                thumbColor={isDarkMode ? "#f5dd4b" : "#f4f3f4"}
                onValueChange={toggleSwitch}
                value={isDarkMode}
            />
            <Text style={[styles.statusText, isDarkMode ? styles.darkText : styles.lightText]}>
                {isDarkMode ? "Modo oscuro activado" : "Modo oscuro desactivado"}
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    title: {
        fontSize: 26,
        fontWeight: '600',
        marginBottom: 20,
    },
    darkBackground: {
        backgroundColor: '#333',
    },
    lightBackground: {
        backgroundColor: '#f4f4f9',
    },
    darkText: {
        color: '#f4f4f9',
    },
    lightText: {
        color: '#333',
    },
    statusText: {
        marginTop: 20,
        fontSize: 16,
    },
});

export default DarkMode;
