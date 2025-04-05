import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { DeleteConfirmationModal } from './DeleteConfirmationModal';

type PdfCardProps = {
    pdf: {
        id: string;
        name: string;
        uri: string;
        uploadDate: number;
        size?: number;
    };
    onDelete: (id: string) => void;
    formatDate: (timestamp: number) => string;
    formatFileSize: (bytes?: number) => string;
    onPress?: (uri: string) => void;
};

export const PdfCard: React.FC<PdfCardProps> = ({
    pdf,
    onDelete,
    formatDate,
    formatFileSize,
    onPress
}) => {
    const [showModal, setShowModal] = useState(false);
    const [isDeleting, setIsDeleting] = useState(false);

    const handleCardPress = () => {
        console.log(`PDF seleccionado: ${pdf.name} (${pdf.id})`);
        if (onPress) {
            onPress(pdf.uri);
        }
    };

    const handleDeletePress = (e: any) => {
        e.stopPropagation();
        setShowModal(true);
    };

    const handleConfirmDelete = async () => {
        setIsDeleting(true);
        try {
            await onDelete(pdf.id);
            setShowModal(false);
        } catch (error) {
            Alert.alert('Error', 'No se pudo eliminar el PDF');
            console.error('Error deleting PDF:', error);
        } finally {
            setIsDeleting(false);
        }
    };

    const handleCancelDelete = () => {
        setShowModal(false);
    };

    return (
        <>
            <TouchableOpacity
                style={styles.cardContainer}
                onPress={handleCardPress}
                activeOpacity={0.7}
            >
                <View style={styles.pdfCard}>
                    <View style={styles.pdfInfo}>
                        <View style={styles.pdfHeader}>
                            <MaterialIcons name="picture-as-pdf" size={24} color="#e63946" />
                            <Text style={styles.pdfName} numberOfLines={1} ellipsizeMode="middle">
                                {pdf.name}
                            </Text>
                        </View>

                        <View style={styles.metadataContainer}>
                            <View style={styles.metadataItem}>
                                <MaterialIcons name="access-time" size={14} color="#64748b" />
                                <Text style={styles.metadataText}>{formatDate(pdf.uploadDate)}</Text>
                            </View>

                            <View style={styles.metadataItem}>
                                <MaterialIcons name="storage" size={14} color="#64748b" />
                                <Text style={styles.metadataText}>{formatFileSize(pdf.size)}</Text>
                            </View>
                        </View>
                    </View>

                    <TouchableOpacity
                        style={styles.deleteButton}
                        onPress={handleDeletePress}
                        disabled={isDeleting}
                    >
                        <MaterialIcons
                            name="delete"
                            size={24}
                            color={isDeleting ? "#ccc" : "#e63946"}
                        />
                    </TouchableOpacity>
                </View>
            </TouchableOpacity>

            <DeleteConfirmationModal
                visible={showModal}
                onCancel={handleCancelDelete}
                onConfirm={handleConfirmDelete}
                isDeleting={isDeleting}
                pdfName={pdf.name}
            />
        </>
    );
};

const styles = StyleSheet.create({
    cardContainer: {
        paddingHorizontal: 8,
        marginBottom: 12,
    },
    pdfCard: {
        backgroundColor: '#fff',
        borderRadius: 10,
        padding: 16,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    pdfInfo: {
        flex: 1,
        marginRight: 12,
    },
    pdfHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 8,
    },
    pdfName: {
        fontSize: 16,
        fontWeight: '500',
        color: '#1e293b',
        marginLeft: 8,
        flex: 1,
    },
    metadataContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingLeft: 32,
    },
    metadataItem: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    metadataText: {
        fontSize: 12,
        color: '#64748b',
        marginLeft: 4,
    },
    deleteButton: {
        padding: 8,
    },
});

export default PdfCard;