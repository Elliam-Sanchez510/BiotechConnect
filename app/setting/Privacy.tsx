import React, { useState } from 'react';
import { View, Text, StyleSheet, Switch, Alert, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

export function Privacy() {
    const [isProfileVisible, setIsProfileVisible] = useState(true);
    const [receiveNotifications, setReceiveNotifications] = useState(true);
    const [twoFactorAuth, setTwoFactorAuth] = useState(false);
    const [isEmailVisible, setIsEmailVisible] = useState(true);
    const [isPhoneVisible, setIsPhoneVisible] = useState(true);

    const toggleProfileVisibility = () => {
        setIsProfileVisible(previousState => !previousState);
        Alert.alert(
            'Configuración de visibilidad',
            `Tu perfil ahora está ${!isProfileVisible ? 'visible' : 'oculto'}.`,
        );
    };

    const toggleNotifications = () => {
        setReceiveNotifications(previousState => !previousState);
        Alert.alert(
            'Notificaciones',
            `Has ${receiveNotifications ? 'desactivado' : 'activado'} las notificaciones sobre cambios en políticas de privacidad.`,
        );
    };

    const toggleTwoFactorAuth = () => {
        setTwoFactorAuth(previousState => !previousState);
        Alert.alert(
            'Autenticación en dos pasos',
            `Has ${twoFactorAuth ? 'desactivado' : 'activado'} la autenticación en dos pasos.`,
        );
    };

    const toggleEmailVisibility = () => {
        setIsEmailVisible(previousState => !previousState);
        Alert.alert(
            'Visibilidad del correo electrónico',
            `Tu correo electrónico ahora está ${isEmailVisible ? 'visible' : 'oculto'}.`,
        );
    };

    const togglePhoneVisibility = () => {
        setIsPhoneVisible(previousState => !previousState);
        Alert.alert(
            'Visibilidad del número de teléfono',
            `Tu número de teléfono ahora está ${isPhoneVisible ? 'visible' : 'oculto'}.`,
        );
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Configuraciones de Privacidad</Text>
            <View style={styles.optionContainer}>
                <Text style={styles.label}>Visibilidad del perfil</Text>
                <Switch
                    value={isProfileVisible}
                    onValueChange={toggleProfileVisibility}
                />
            </View>
            <View style={styles.optionContainer}>
                <Text style={styles.label}>Recibir notificaciones</Text>
                <Switch
                    value={receiveNotifications}
                    onValueChange={toggleNotifications}
                />
            </View>
            <View style={styles.optionContainer}>
                <Text style={styles.label}>Autenticación en dos pasos</Text>
                <Switch
                    value={twoFactorAuth}
                    onValueChange={toggleTwoFactorAuth}
                />
            </View>
            <View style={styles.optionContainer}>
                <Text style={styles.label}>Visibilidad del correo electrónico</Text>
                <Switch
                    value={isEmailVisible}
                    onValueChange={toggleEmailVisibility}
                />
            </View>
            <View style={styles.optionContainer}>
                <Text style={styles.label}>Visibilidad del número de teléfono</Text>
                <Switch
                    value={isPhoneVisible}
                    onValueChange={togglePhoneVisibility}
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

export default Privacy;
