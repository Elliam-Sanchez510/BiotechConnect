import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

type PdfCardProps = {
    pdf: {
        id: string;
        name: string;
        uploadDate: number;
        size?: number;
    };
    onDelete: (id: string) => void;
    formatDate: (timestamp: number) => string;
    formatFileSize: (bytes?: number) => string;
};

export const PdfCard: React.FC<PdfCardProps> = ({ pdf, onDelete, formatDate, formatFileSize }) => {
    return (
        <View style={styles.pdfCard}>
            <View style={styles.pdfInfo}>
                <View style={styles.pdfTitle}>
                    <MaterialIcons name="picture-as-pdf" size={24} color="#e63946" />
                    <Text style={styles.pdfName} numberOfLines={1} ellipsizeMode="middle">
                        {pdf.name}
                    </Text>
                </View>
                <View style={styles.metaData}>
                    <View style={styles.metaItem}>
                        <MaterialIcons name="access-time" size={14} color="#64748b" />
                        <Text style={styles.metaText}>{formatDate(pdf.uploadDate)}</Text>
                    </View>
                    <View style={styles.metaItem}>
                        <MaterialIcons name="storage" size={14} color="#64748b" />
                        <Text style={styles.metaText}>{formatFileSize(pdf.size)}</Text>
                    </View>
                </View>
            </View>
            <TouchableOpacity style={styles.deleteButton} onPress={() => onDelete(pdf.id)}>
                <MaterialIcons name="delete" size={24} color="#e63946" />
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    pdfCard: {
        backgroundColor: '#ffffff',
        padding: 12,
        borderRadius: 8,
        marginBottom: 10,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        elevation: 2,
    },
    pdfInfo: {
        flex: 1,
        gap: 8,
    },
    pdfTitle: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    pdfName: {
        fontSize: 16,
        fontWeight: '500',
        color: '#1e293b',
        flex: 1,
    },
    metaData: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingLeft: 32,
    },
    metaItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
    metaText: {
        fontSize: 12,
        color: '#64748b',
    },
    deleteButton: {
        padding: 8,
    },
});

export default PdfCard;