import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet, ScrollView, Alert } from "react-native";
import * as DocumentPicker from "expo-document-picker";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { UploadButton } from "./books/UploadButton";
import { EmptyState } from "./books/EmptyState";
import { PdfCard } from "./books/PdfCard";
import { useNavigation } from "@react-navigation/native";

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
  const navigation = useNavigation();

  useEffect(() => {
    const loadPdfs = async () => {
      try {
        const keys = await AsyncStorage.getAllKeys();
        const pdfKeys = keys.filter((key) => key.startsWith("pdf_"));
        const storedPdfs = await AsyncStorage.multiGet(pdfKeys);

        const pdfs = storedPdfs
          .map(([key, value]) => {
            if (!value) return null;
            try {
              const parsed = JSON.parse(value);
              return { ...parsed, id: key };
            } catch (error) {
              console.error("Error parsing PDF data:", error);
              return null;
            }
          })
          .filter((pdf): pdf is PdfFile => pdf !== null)
          .sort((a, b) => b.uploadDate - a.uploadDate);

        setPdfList(pdfs);
      } catch (error) {
        console.error("Error loading PDFs:", error);
        Alert.alert("Error", "No se pudieron cargar los PDFs guardados");
      }
    };

    loadPdfs();
  }, []);

  const selectPdf = async () => {
    setIsLoading(true);
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: "application/pdf",
        copyToCacheDirectory: true,
        multiple: false,
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        const file = result.assets[0];
        const pdfId = `pdf_${Date.now()}_${Math.random()
          .toString(36)
          .substring(2, 9)}`;
        const pdfData: PdfFile = {
          id: pdfId,
          name: file.name || "documento_sin_nombre.pdf",
          uri: file.uri,
          size: file.size,
          uploadDate: Date.now(),
        };

        await AsyncStorage.setItem(pdfId, JSON.stringify(pdfData));
        setPdfList((prev) => [pdfData, ...prev]);
        Alert.alert("Éxito", `"${pdfData.name}" se ha guardado correctamente`);
      }
    } catch (error) {
      console.error("Error:", error);
      Alert.alert("Error", "No se pudo subir el PDF");
    } finally {
      setIsLoading(false);
    }
  };

  const deletePdf = async (id: string) => {
    try {
      await AsyncStorage.removeItem(id);
      setPdfList((prev) => prev.filter((pdf) => pdf.id !== id));
      Alert.alert("PDF eliminado", "El archivo se ha eliminado correctamente");
    } catch (error) {
      console.error("Error:", error);
      Alert.alert("Error", "No se pudo eliminar el PDF");
    }
  };

  const openPdf = (pdfUri: string) => {
    navigation.navigate("PdfReader", { pdfUri }); // Navega a la pantalla PdfReader
  };

  const formatFileSize = (bytes?: number): string => {
    if (!bytes || bytes === 0) return "0 bytes";
    const sizes = ["bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(1024));
    return `${parseFloat((bytes / Math.pow(1024, i)).toFixed(2))} ${sizes[i]}`;
  };

  const formatDate = (timestamp: number): string => {
    return new Date(timestamp).toLocaleString(undefined, {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Gestor de Documentos PDF</Text>
      <UploadButton isLoading={isLoading} onPress={selectPdf} />
      <ScrollView style={styles.scrollContainer}>
        {pdfList.length === 0 ? (
          <EmptyState />
        ) : (
          pdfList.map((pdf) => (
            <PdfCard
              key={pdf.id}
              pdf={pdf}
              onDelete={deletePdf}
              onPress={() => openPdf(pdf.uri)} // Abre el lector de PDF
              formatDate={formatDate}
              formatFileSize={formatFileSize}
            />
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
    backgroundColor: "#f8fafc",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#1e293b",
    marginBottom: 20,
    textAlign: "center",
  },
  scrollContainer: {
    flex: 1,
  },
});

export default Books;
