import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  SafeAreaView,
  TouchableOpacity,
  useWindowDimensions,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../constants/colors";
import { NARROW_MAX_WIDTH } from "../constants/layout";
import StatusView from "../components/StatusView";
import Button from "../components/Button";
import { fetchProductById } from "../api/products";
import { useCart } from "../context/CartContext";
import { toRupiah } from "../utils/currency";

export default function ProductDetailScreen({ route, navigation }) {
  const { id } = route.params;
  const { toggleCart, isInCart } = useCart();
  const { width: windowWidth } = useWindowDimensions();
  const isWideLayout = windowWidth >= 800; // desktop web: gambar & info berdampingan

  const [product, setProduct] = useState(null);
  const [status, setStatus] = useState("loading");
  const [errorMsg, setErrorMsg] = useState("");

  async function loadProduct() {
    setStatus("loading");
    try {
      const data = await fetchProductById(id);
      setProduct(data);
      setStatus("success");
    } catch (e) {
      setErrorMsg(e.message || "Gagal memuat detail produk.");
      setStatus("error");
    }
  }

  useEffect(() => {
    loadProduct();
  }, [id]);

  return (
    <SafeAreaView style={styles.container}>
      <View style={[styles.topBar, isWideLayout && styles.pageWrapper]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={20} color={COLORS.text} />
        </TouchableOpacity>
        <Text style={styles.topTitle} numberOfLines={1}>
          Detail Produk
        </Text>
        <View style={{ width: 32 }} />
      </View>

      {status === "loading" && <StatusView type="loading" message="Sedang memuat detail produk..." />}
      {status === "error" && (
        <StatusView type="error" message={errorMsg} onRetry={loadProduct} />
      )}

      {status === "success" && product && (
        <>
          <ScrollView contentContainerStyle={{ paddingBottom: 24 }}>
            <View
              style={[
                styles.contentInner,
                isWideLayout && styles.pageWrapper,
                isWideLayout && styles.wideRow,
              ]}
            >
              <Image
                source={{ uri: product.thumbnail }}
                style={[styles.image, isWideLayout && styles.imageWide]}
              />

              <View style={[styles.body, isWideLayout && styles.bodyWide]}>
                <Text style={styles.category}>{product.category}</Text>
                <Text style={styles.title}>{product.title}</Text>

                <View style={styles.ratingRow}>
                  <Ionicons name="star" size={14} color={COLORS.secondary} />
                  <Text style={styles.rating}>
                    {product.rating}  •  Stok: {product.stock}
                  </Text>
                </View>

                <Text style={styles.price}>{toRupiah(product.price)}</Text>

                <Text style={styles.sectionTitle}>Deskripsi</Text>
                <Text style={styles.description}>{product.description}</Text>

                {product.brand ? (
                  <>
                    <Text style={styles.sectionTitle}>Merek</Text>
                    <Text style={styles.description}>{product.brand}</Text>
                  </>
                ) : null}

                {Array.isArray(product.images) && product.images.length > 1 && (
                  <>
                    <Text style={styles.sectionTitle}>Galeri</Text>
                    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                      {product.images.map((img, idx) => (
                        <Image
                          key={idx}
                          source={{ uri: img }}
                          style={styles.thumbImage}
                        />
                      ))}
                    </ScrollView>
                  </>
                )}

                {isWideLayout && (
                  <Button
                    label={isInCart(product.id) ? "Hapus dari Keranjang" : "Tambah ke Keranjang"}
                    variant={isInCart(product.id) ? "danger" : "primary"}
                    onPress={() => toggleCart(product)}
                    style={{ marginTop: 24 }}
                  />
                )}
              </View>
            </View>
          </ScrollView>

          {!isWideLayout && (
            <View style={styles.footer}>
              <Button
                label={isInCart(product.id) ? "Hapus dari Keranjang" : "Tambah ke Keranjang"}
                variant={isInCart(product.id) ? "danger" : "primary"}
                onPress={() => toggleCart(product)}
              />
            </View>
          )}
        </>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  pageWrapper: {
    width: "100%",
    maxWidth: NARROW_MAX_WIDTH,
    alignSelf: "center",
  },
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  contentInner: {},
  wideRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 32,
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  backBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.card,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  topTitle: { fontSize: 15, fontWeight: "700", color: COLORS.text },
  image: { width: "100%", height: 300, backgroundColor: "#EEE" },
  imageWide: {
    width: undefined,
    flex: 1,
    height: 420,
    borderRadius: 16,
  },
  body: { padding: 20 },
  bodyWide: { flex: 1, minWidth: 280, padding: 0 },
  category: {
    fontSize: 12,
    color: COLORS.primary,
    fontWeight: "700",
    textTransform: "uppercase",
  },
  title: { fontSize: 20, fontWeight: "800", color: COLORS.text, marginTop: 6 },
  ratingRow: { flexDirection: "row", alignItems: "center", marginTop: 8, gap: 4 },
  rating: { fontSize: 13, color: COLORS.textLight, marginLeft: 4 },
  price: { fontSize: 24, fontWeight: "800", color: COLORS.primary, marginTop: 12 },
  sectionTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: COLORS.text,
    marginTop: 20,
    marginBottom: 6,
  },
  description: { fontSize: 13, color: COLORS.textLight, lineHeight: 20 },
  thumbImage: {
    width: 90,
    height: 90,
    borderRadius: 10,
    marginRight: 10,
    backgroundColor: "#EEE",
  },
  footer: {
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    backgroundColor: COLORS.card,
  },
});