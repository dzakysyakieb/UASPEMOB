import React from "react";
import { View, Text, StyleSheet, Image, SafeAreaView } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../constants/colors";
import { FORM_MAX_WIDTH } from "../constants/layout";
import Button from "../components/Button";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

export default function ProfileScreen() {
  const { user, logout } = useAuth();
  const { items } = useCart();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.pageWrapper}>
      <View style={styles.header}>
        <Image
          source={{
            uri:
              user?.avatar ||
              `https://ui-avatars.com/api/?name=${encodeURIComponent(
                user?.nama || "User"
              )}&background=4F46E5&color=fff`,
          }}
          style={styles.avatar}
        />
        <Text style={styles.name}>DETAIL AKUN</Text>
        <Text style={styles.email}>{user?.email}</Text>
      </View>

      <View style={styles.statsRow}>
        <View style={styles.statBox}>
          <Text style={styles.statValue}>{items.length}</Text>
          <Text style={styles.statLabel}>Wishlist</Text>
        </View>
      </View>

      <View style={styles.menu}>
        <View style={styles.menuItem}>
          <Ionicons name="person-outline" size={18} color={COLORS.text} />
          <Text style={styles.menuText}>Edit Profil</Text>
        </View>
        <View style={styles.menuItem}>
          <Ionicons name="settings-outline" size={18} color={COLORS.text} />
          <Text style={styles.menuText}>Pengaturan</Text>
        </View>
        <View style={styles.menuItem}>
          <Ionicons name="help-circle-outline" size={18} color={COLORS.text} />
          <Text style={styles.menuText}>Bantuan</Text>
        </View>
      </View>

      <View style={{ padding: 20 }}>
        <Button label="Keluar" variant="danger" onPress={logout} />
      </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  pageWrapper: {
    width: "100%",
    maxWidth: FORM_MAX_WIDTH,
    alignSelf: "center",
  },
  header: { alignItems: "center", paddingTop: 32, paddingBottom: 20 },
  avatar: { width: 90, height: 90, borderRadius: 45, backgroundColor: "#EEE" },
  name: { fontSize: 18, fontWeight: "800", color: COLORS.text, marginTop: 12 },
  email: { fontSize: 13, color: COLORS.textLight, marginTop: 4 },
  statsRow: { flexDirection: "row", justifyContent: "center", marginBottom: 20 },
  statBox: {
    backgroundColor: COLORS.card,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingVertical: 14,
    paddingHorizontal: 30,
    alignItems: "center",
  },
  statValue: { fontSize: 20, fontWeight: "800", color: COLORS.primary },
  statLabel: { fontSize: 12, color: COLORS.textLight, marginTop: 2 },
  menu: { paddingHorizontal: 20 },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 14,
    marginBottom: 10,
    gap: 10,
  },
  menuText: { fontSize: 14, color: COLORS.text, marginLeft: 10 },
});