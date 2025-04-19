import React from "react";
import { View, StyleSheet } from "react-native";
import Pdf from "react-native-pdf";
import { RouteProp } from "@react-navigation/native";
import { RootStackParamList } from "../navigation/types";

type PdfReaderRouteProp = RouteProp<RootStackParamList, "PdfReader">;

interface PdfReaderProps {
  route: PdfReaderRouteProp;
}

export default function PdfReader({ route }: PdfReaderProps) {
  const { pdfUri } = route.params;

  return (
    <View style={styles.container}>
      <Pdf
        source={{ uri: pdfUri }}
        style={styles.pdf}
        onError={(error: any) => {
          console.error("Error al cargar el PDF:", error);
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8fafc",
  },
  pdf: {
    flex: 1,
    width: "100%",
    height: "100%",
  },
});
