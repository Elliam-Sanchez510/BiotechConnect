import React, { useState, useEffect } from 'react';
import {
  Text,
  View,
  StyleSheet,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  ScrollView,
  Platform
} from 'react-native';
import * as DocumentPicker from 'expo-document-picker';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { MaterialIcons } from '@expo/vector-icons';

type PdfFile = {
  id: string;
  name: string;
  uri: string;
  size?: number;
  uploadDate: number;
};

export function Books() {
  const [pdfList, setPdfList] = useState<PdfFile[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // Cargar PDFs al iniciar
  useEffect(() => {
    const loadPdfs = async () => {
      try {
        const keys = await AsyncStorage.getAllKeys();
        const pdfKeys = keys.filter(key => key.startsWith('pdf_'));
        const storedPdfs = await AsyncStorage.multiGet(pdfKeys);

        const pdfs = storedPdfs
          .map(([key, value]) => {
            if (!value) return null;
            try {
              const parsed = JSON.parse(value);
              return { ...parsed, id: key };
            } catch (error) {
              console.error('Error parsing PDF data:', error);
              return null;
            }
          })
          .filter((pdf): pdf is PdfFile => pdf !== null)
          .sort((a, b) => b.uploadDate - a.uploadDate);

        setPdfList(pdfs);
      } catch (error) {
        console.error('Error loading PDFs:', error);
        Alert.alert('Error', 'No se pudieron cargar los PDFs guardados');
      }
    };

    loadPdfs();
  }, []);

  const selectPdf = async () => {
    setIsLoading(true);
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: 'application/pdf',
        copyToCacheDirectory: true,
        multiple: false,
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        const file = result.assets[0];
        const pdfId = `pdf_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
        const pdfData: PdfFile = {
          id: pdfId,
          name: file.name || 'documento_sin_nombre.pdf',
          uri: file.uri,
          size: file.size,
          uploadDate: Date.now(),
        };

        await AsyncStorage.setItem(pdfId, JSON.stringify(pdfData));
        setPdfList(prev => [pdfData, ...prev]);
        Alert.alert('Éxito', `"${pdfData.name}" se ha guardado correctamente`);
      }
    } catch (error) {
      console.error('Error:', error);
      Alert.alert('Error', 'No se pudo subir el PDF');
    } finally {
      setIsLoading(false);
    }
  };

  const deletePdf = async (id: string) => {
    try {
      await AsyncStorage.removeItem(id);
      setPdfList(prev => prev.filter(pdf => pdf.id !== id));
      Alert.alert('PDF eliminado', 'El archivo se ha eliminado correctamente');
    } catch (error) {
      console.error('Error:', error);
      Alert.alert('Error', 'No se pudo eliminar el PDF');
    }
  };

  const formatFileSize = (bytes?: number): string => {
    if (!bytes || bytes === 0) return '0 bytes';
    const sizes = ['bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(1024));
    return `${parseFloat((bytes / Math.pow(1024, i)).toFixed(2))} ${sizes[i]}`;
  };

  const formatDate = (timestamp: number): string => {
    return new Date(timestamp).toLocaleString(undefined, {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Gestor de Documentos PDF</Text>

      <TouchableOpacity
        style={[styles.uploadButton, isLoading && styles.disabledButton]}
        onPress={selectPdf}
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

      <ScrollView style={styles.scrollContainer}>
        {pdfList.length === 0 ? (
          <View style={styles.emptyState}>
            <MaterialIcons name="picture-as-pdf" size={48} color="#94a3b8" />
            <Text style={styles.emptyText}>No hay PDFs subidos aún</Text>
            <Text style={styles.emptySubtext}>Presiona el botón para subir tu primer documento</Text>
          </View>
        ) : (
          pdfList.map(pdf => (
            <View key={pdf.id} style={styles.pdfCard}>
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
              <TouchableOpacity
                style={styles.deleteButton}
                onPress={() => deletePdf(pdf.id)}
              >
                <MaterialIcons name="delete" size={24} color="#e63946" />
              </TouchableOpacity>
            </View>
          ))
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#f8fafc',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 20,
    textAlign: 'center',
  },
  uploadButton: {
    backgroundColor: '#2563eb',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 16,
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
      },
      android: {
        elevation: 3,
      },
    }),
  },
  disabledButton: {
    opacity: 0.6,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  scrollContainer: {
    flex: 1,
  },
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
  pdfCard: {
    backgroundColor: '#ffffff',
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 3,
      },
      android: {
        elevation: 2,
      },
    }),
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

export default Books;