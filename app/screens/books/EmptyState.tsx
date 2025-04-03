import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

export const EmptyState: React.FC = () => {
    return (
        <View style={styles.emptyState}>
            <MaterialIcons name="picture-as-pdf" size={48} color="#94a3b8" />
            <Text style={styles.emptyText}>No hay PDFs subidos aún</Text>
            <Text style={styles.emptySubtext}>Presiona el botón para subir tu primer documento</Text>
        </View>
    );
};

const styles = StyleSheet.create({
    emptyState: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 40,
        gap: 12,
    },
    emptyText: {
        fontSize: 18,
        color: '#64748b',
        textAlign: 'center',
    },
    emptySubtext: {
        fontSize: 14,
        color: '#94a3b8',
        textAlign: 'center',
    },
});

export default EmptyState;