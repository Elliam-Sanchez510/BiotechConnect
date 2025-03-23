import React, { useState } from 'react';
import { View, Text, StyleSheet, Switch, Alert, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

export function Security() {
    const [isTwoFactorAuth, setIsTwoFactorAuth] = useState(false);
    const [isLoginAlerts, setIsLoginAlerts] = useState(true);
    const [isDeviceRecognition, setIsDeviceRecognition] = useState(true);

    const toggleTwoFactorAuth = () => {
        setIsTwoFactorAuth(previousState => !previousState);
        Alert.alert(
            'Autenticación en dos pasos',
            `Has ${isTwoFactorAuth ? 'desactivado' : 'activado'} la autenticación en dos pasos.`,
        );
    };

    const toggleLoginAlerts = () => {
        setIsLoginAlerts(previousState => !previousState);
        Alert.alert(
            'Alertas de inicio de sesión',
            `Has ${isLoginAlerts ? 'desactivado' : 'activado'} las alertas de inicio de sesión.`,
        );
    };

    const toggleDeviceRecognition = () => {
        setIsDeviceRecognition(previousState => !previousState);
        Alert.alert(
            'Reconocimiento de dispositivo',
            `Has ${isDeviceRecognition ? 'desactivado' : 'activado'} el reconocimiento de dispositivo.`,
        );
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Configuraciones de Seguridad</Text>
            <View style={styles.optionContainer}>
                <Text style={styles.label}>Autenticación en dos pasos</Text>
                <Switch
                    value={isTwoFactorAuth}
                    onValueChange={toggleTwoFactorAuth}
                />
            </View>
            <View style={styles.optionContainer}>
                <Text style={styles.label}>Alertas de inicio de sesión</Text>
                <Switch
                    value={isLoginAlerts}
                    onValueChange={toggleLoginAlerts}
                />
            </View>
            <View style={styles.optionContainer}>
                <Text style={styles.label}>Reconocimiento de dispositivo</Text>
                <Switch
                    value={isDeviceRecognition}
                    onValueChange={toggleDeviceRecognition}
                />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#f4f4f9',
        alignItems: 'flex-start',
        justifyContent: 'flex-start',
    },
    title: {
        fontSize: width < 400 ? 24 : 32,
        fontWeight: '600',
        color: '#2C3E50',
        marginBottom: 20,
    },
    optionContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        width: '100%',
        padding: 15,
        borderRadius: 10,
        backgroundColor: '#fff',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        elevation: 2,
        marginBottom: 15,
    },
    label: {
        fontSize: width < 400 ? 16 : 18,
        fontWeight: '500',
        color: '#333',
    },
});

export default Security;
