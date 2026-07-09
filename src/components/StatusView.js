import React from "react";
import { View, Text, ActivityIndicator, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../constants/colors";
import Button from "./Button";

// Menampilkan status pengambilan data dari API dengan jelas:
// loading -> spinner, error -> pesan + tombol coba lagi, empty -> pesan kosong
export default function StatusView({ type, message, onRetry }) {
  if (type === "loading") {
    return (
      <View style={styles.wrap}>
        <ActivityIndicator size="large" color={COLORS.primary} />
        <Text style={styles.text}>{message || "Sedang memuat data..."}</Text>
      </View>
    );
  }

  if (type === "error") {
    return (
      <View style={styles.wrap}>
        <Ionicons name="cloud-offline-outline" size={40} color={COLORS.danger} />
        <Text style={styles.text}>
          {message || "Gagal memuat data. Periksa koneksi internet Anda."}
        </Text>
        {onRetry ? (
          <Button label="Coba Lagi" onPress={onRetry} style={{ marginTop: 12, paddingHorizontal: 24 }} />
        ) : null}
      </View>
    );
  }

  if (type === "empty") {
    return (
      <View style={styles.wrap}>
        <Ionicons name="search-outline" size={40} color={COLORS.textLight} />
        <Text style={styles.text}>{message || "Tidak ada data ditemukan."}</Text>
      </View>
    );
  }

  return null;
}

const styles = StyleSheet.create({
  wrap: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 60,
    paddingHorizontal: 24,
  },
  text: {
    marginTop: 10,
    fontSize: 13,
    color: COLORS.textLight,
    textAlign: "center",
  },
});
