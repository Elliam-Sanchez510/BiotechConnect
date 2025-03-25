import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface StatusIndicatorProps {
    isOnline: boolean;
}

const StatusIndicator: React.FC<StatusIndicatorProps> = ({ isOnline }) => {
    return (
        <View style={styles.statusContainer}>
            <View style={[styles.statusIndicator, { backgroundColor: isOnline ? '#27AE60' : '#C0392B' }]} />
            <Text style={styles.statusText}>{isOnline ? 'En línea' : 'Desconectado'}</Text>
        </View>
    );
};

const styles = StyleSheet.create({
    statusContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 20,
    },
    statusIndicator: {
        width: 14,
        height: 14,
        borderRadius: 7,
        marginRight: 8,
    },
    statusText: {
        fontSize: 16,
        color: '#2C3E50',
    },
});

export default StatusIndicator;
