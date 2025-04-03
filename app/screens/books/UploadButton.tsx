import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

type UploadButtonProps = {
    isLoading: boolean;
    onPress: () => void;
};

export const UploadButton: React.FC<UploadButtonProps> = ({ isLoading, onPress }) => {
    return (
        <TouchableOpacity
            style={[styles.uploadButton, isLoading && styles.disabledButton]}
            onPress={onPress}
            disabled={isLoading}
            activeOpacity={0.7}
        >
            {isLoading ? (
                <ActivityIndicator color="#fff" size="small" />
            ) : (
                <>
                    <MaterialIcons name="file-upload" size={20} color="white" />
                    <Text style={styles.buttonText}>Subir Nuevo PDF</Text>
                </>
            )}
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    uploadButton: {
        backgroundColor: '#2563eb',
        padding: 14,
        borderRadius: 8,
        alignItems: 'center',
        marginBottom: 16,
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 8,
    },
    disabledButton: {
        opacity: 0.6,
    },
    buttonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
    },
});

export default UploadButton;