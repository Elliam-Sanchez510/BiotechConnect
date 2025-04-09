import React from "react";
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  View,
  FlatList,
} from "react-native";
import { WebView } from "react-native-webview";

const videos = [
  { id: "1", url: "https://www.youtube.com/embed/3jAszWxXp4s" },
  { id: "2", url: "https://www.youtube.com/embed/qvQ0RwpKoK8" },
  { id: "3", url: "https://www.youtube.com/embed/W-twI6OFMcg" },
  { id: "4", url: "https://www.youtube.com/embed/G_W6mk080Rg" },
  { id: "5", url: "https://www.youtube.com/embed/9mQN9CoJCis" },
  { id: "6", url: "https://www.youtube.com/embed/T4QjMaQ4e94" },
  { id: "7", url: "https://www.youtube.com/embed/XKSgZ0QbgqU" },
];

export function Videos() {
  const renderVideo = ({ item }: { item: { id: string; url: string } }) => (
    <View style={styles.videoContainer}>
      <WebView
        style={styles.webview}
        source={{ uri: item.url }}
        allowsFullscreenVideo
        javaScriptEnabled={true}
        domStorageEnabled={true}
        startInLoadingState={true}
        renderLoading={() => (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#4CAF50" />
          </View>
        )}
        renderError={() => (
          <View style={styles.errorContainer}>
            <Text style={styles.errorText}>Error al cargar el video</Text>
          </View>
        )}
      />
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Videos Educativos</Text>
      <FlatList
        data={videos}
        keyExtractor={(item) => item.id}
        renderItem={renderVideo}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: 20,
    flex: 1,
    backgroundColor: "#fff", // Fondo verde claro
  },
  header: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginVertical: 20,
    color: "#388E3C", // Verde oscuro
  },
  listContent: {
    paddingBottom: 20,
  },
  videoContainer: {
    height: 200,
    marginBottom: 15,
    borderRadius: 15,
    overflow: "hidden",
    backgroundColor: "#fff",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 6,
    marginHorizontal: 15,
  },
  webview: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
  },
  errorContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FFCDD2", // Fondo rojo claro para errores
  },
  errorText: {
    color: "#D32F2F", // Texto rojo oscuro
    fontSize: 16,
    fontWeight: "bold",
  },
});

export default Videos;
