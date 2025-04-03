import React from 'react';
import {
    View,
    Text,
    Modal,
    Pressable,
    StyleSheet,
    ActivityIndicator,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

type DeleteConfirmationModalProps = {
    visible: boolean;
    onCancel: () => void;
    onConfirm: () => void;
    isDeleting: boolean;
    pdfName: string;
};

export const DeleteConfirmationModal: React.FC<DeleteConfirmationModalProps> = ({
    visible,
    onCancel,
    onConfirm,
    isDeleting,
    pdfName,
}) => {
    return (
        <Modal
            animationType="fade"
            transparent={true}
            visible={visible}
            onRequestClose={onCancel}
        >
            <View style={styles.modalOverlay}>
                <View style={styles.modalContainer}>
                    <View style={styles.modalHeader}>
                        <MaterialIcons name="warning" size={28} color="#f59e0b" />
                        <Text style={styles.modalTitle}>Confirmar eliminación</Text>
                    </View>

                    <Text style={styles.modalMessage}>
                        ¿Estás seguro de que deseas eliminar el archivo "{pdfName}"?
                    </Text>

                    <View style={styles.modalButtons}>
                        <Pressable
                            style={({ pressed }) => [
                                styles.modalButton,
                                styles.cancelButton,
                                pressed && styles.buttonPressed,
                            ]}
                            onPress={onCancel}
                        >
                            <Text style={styles.buttonText}>Cancelar</Text>
                        </Pressable>

                        <Pressable
                            style={({ pressed }) => [
                                styles.modalButton,
                                styles.confirmButton,
                                pressed && styles.buttonPressed,
                                isDeleting && styles.disabledButton,
                            ]}
                            onPress={onConfirm}
                            disabled={isDeleting}
                        >
                            {isDeleting ? (
                                <ActivityIndicator color="#fff" size="small" />
                            ) : (
                                <Text style={[styles.buttonText, styles.confirmButtonText]}>
                                    Eliminar
                                </Text>
                            )}
                        </Pressable>
                    </View>
                </View>
            </View>
        </Modal>
    );
};

const styles = StyleSheet.create({
    modalOverlay: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
    },
    modalContainer: {
        width: '85%',
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 20,
    },
    modalHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 16,
    },
    modalTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        marginLeft: 8,
        color: '#1e293b',
    },
    modalMessage: {
        fontSize: 15,
        color: '#475569',
        marginBottom: 24,
        lineHeight: 22,
    },
    modalButtons: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        gap: 12,
    },
    modalButton: {
        borderRadius: 6,
        paddingVertical: 10,
        paddingHorizontal: 16,
        minWidth: 80,
        alignItems: 'center',
        justifyContent: 'center',
    },
    cancelButton: {
        backgroundColor: '#f1f5f9',
    },
    confirmButton: {
        backgroundColor: '#dc2626',
    },
    disabledButton: {
        opacity: 0.7,
    },
    buttonPressed: {
        opacity: 0.8,
    },
    buttonText: {
        fontSize: 14,
        fontWeight: '500',
    },
    confirmButtonText: {
        color: '#fff',
    },
});

export default DeleteConfirmationModal;