import React from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Platform,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../constants/colors";
import { toRupiah } from "../utils/currency";

// Kartu produk reusable dipakai di grid Katalog.
// `cardWidth` dihitung secara dinamis oleh parent (HomeScreen) berdasarkan
// lebar kontainer sebenarnya, bukan lebar layar penuh — supaya rapi baik
// di HP maupun di browser web (yang biasanya lebih lebar).
export default function ProductCard({
  product,
  onPress,
  onToggleWishlist,
  isWishlisted,
  cardWidth = 160,
}) {
  return (
    <TouchableOpacity
      style={[styles.card, { width: cardWidth }, webPointer]}
      activeOpacity={0.85}
      onPress={onPress}
    >
      <View>
        <Image
          source={{ uri: product.thumbnail }}
          style={[styles.image, { height: cardWidth }]}
        />
        {onToggleWishlist ? (
          <TouchableOpacity
            style={[styles.wishlistBtn, webPointer]}
            onPress={onToggleWishlist}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          >
            <Ionicons
              name={isWishlisted ? "heart" : "heart-outline"}
              size={18}
              color={isWishlisted ? COLORS.danger : COLORS.textLight}
            />
          </TouchableOpacity>
        ) : null}
      </View>
      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={2}>
          {product.title}
        </Text>
        <Text style={styles.category}>{product.category}</Text>
        <View style={styles.bottomRow}>
          <Text style={styles.price} numberOfLines={1}>
            {toRupiah(product.price)}
          </Text>
          <View style={styles.ratingRow}>
            <Ionicons name="star" size={12} color={COLORS.secondary} />
            <Text style={styles.rating}>{product.rating}</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const webPointer = Platform.OS === "web" ? { cursor: "pointer" } : null;

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.card,
    borderRadius: 14,
    marginBottom: 16,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  image: {
    width: "100%",
    backgroundColor: "#EEE",
  },
  wishlistBtn: {
    position: "absolute",
    top: 8,
    right: 8,
    backgroundColor: "rgba(255,255,255,0.9)",
    borderRadius: 20,
    padding: 6,
  },
  info: { padding: 10 },
  title: {
    fontSize: 13,
    fontWeight: "600",
    color: COLORS.text,
    minHeight: 34,
  },
  category: {
    fontSize: 11,
    color: COLORS.textLight,
    marginTop: 2,
    textTransform: "capitalize",
  },
  bottomRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 8,
    gap: 4,
  },
  price: {
    fontSize: 13,
    fontWeight: "700",
    color: COLORS.primary,
    flexShrink: 1,
  },
  ratingRow: { flexDirection: "row", alignItems: "center", gap: 2 },
  rating: { fontSize: 11, color: COLORS.textLight, marginLeft: 2 },
});

