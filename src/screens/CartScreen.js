import React from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
  SafeAreaView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../constants/colors";
import { NARROW_MAX_WIDTH } from "../constants/layout";
import StatusView from "../components/StatusView";
import { useCart } from "../context/CartContext";
import { toRupiah } from "../utils/currency";

export default function CartScreen({ navigation }) {
  const { items, removeFromCart } = useCart();

  const total = items.reduce((sum, p) => sum + p.price, 0);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.pageWrapper}>
      <View style={styles.header}>
        <Text style={styles.title}>Keranjang / Wishlist</Text>
        <Text style={styles.subtitle}>{items.length} produk disimpan</Text>
      </View>

      {items.length === 0 ? (
        <StatusView
          type="empty"
          message="Belum ada produk di keranjang. Tambahkan dari halaman Katalog."
        />
      ) : (
        <>
          <FlatList
            data={items}
            keyExtractor={(item) => String(item.id)}
            contentContainerStyle={{ padding: 20 }}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.row}
                onPress={() =>
                  navigation.navigate("ProductDetail", { id: item.id })
                }
              >
                <Image source={{ uri: item.thumbnail }} style={styles.thumb} />
                <View style={{ flex: 1, marginLeft: 12 }}>
                  <Text style={styles.itemTitle} numberOfLines={2}>
                    {item.title}
                  </Text>
                  <Text style={styles.itemPrice}>{toRupiah(item.price)}</Text>
                </View>
                <TouchableOpacity
                  onPress={() => removeFromCart(item.id)}
                  hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                >
                  <Ionicons name="trash-outline" size={20} color={COLORS.danger} />
                </TouchableOpacity>
              </TouchableOpacity>
            )}
          />
          <View style={styles.footer}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalValue}>{toRupiah(total)}</Text>
          </View>
        </>
      )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  pageWrapper: {
    flex: 1,
    width: "100%",
    maxWidth: NARROW_MAX_WIDTH,
    alignSelf: "center",
  },
  header: { padding: 20, paddingBottom: 8 },
  title: { fontSize: 20, fontWeight: "800", color: COLORS.text },
  subtitle: { fontSize: 13, color: COLORS.textLight, marginTop: 4 },
  row: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.card,
    borderRadius: 14,
    padding: 10,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  thumb: { width: 60, height: 60, borderRadius: 10, backgroundColor: "#EEE" },
  itemTitle: { fontSize: 13, fontWeight: "600", color: COLORS.text },
  itemPrice: { fontSize: 14, fontWeight: "700", color: COLORS.primary, marginTop: 4 },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    backgroundColor: COLORS.card,
  },
  totalLabel: { fontSize: 14, color: COLORS.textLight },
  totalValue: { fontSize: 20, fontWeight: "800", color: COLORS.primary },
});
