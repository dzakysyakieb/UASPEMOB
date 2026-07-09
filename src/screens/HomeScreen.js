import React, { useCallback, useEffect, useState, useMemo } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  Platform,
  useWindowDimensions,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../constants/colors";
import { CONTENT_MAX_WIDTH, getProductColumns } from "../constants/layout";
import ProductCard from "../components/ProductCard";
import StatusView from "../components/StatusView";
import { fetchProducts, fetchCategories } from "../api/products";
import { useCart } from "../context/CartContext";

const HORIZONTAL_PADDING = 20;
const GRID_GAP = 14;
const webPointer = Platform.OS === "web" ? { cursor: "pointer" } : null;

export default function HomeScreen({ navigation }) {
  const { toggleCart, isInCart } = useCart();
  const { width: windowWidth } = useWindowDimensions();
  const numColumns = getProductColumns(windowWidth);

  const [allProducts, setAllProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [status, setStatus] = useState("loading"); // loading | success | error
  const [errorMsg, setErrorMsg] = useState("");

  const [searchText, setSearchText] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const [gridWidth, setGridWidth] = useState(0);

  const loadData = useCallback(async () => {
    setStatus("loading");
    setErrorMsg("");
    try {
      const [products, cats] = await Promise.all([
        fetchProducts({ limit: 60 }),
        fetchCategories(),
      ]);
      setAllProducts(products);
      setCategories(["all", ...cats]);
      setStatus("success");
    } catch (e) {
      setErrorMsg(e.message || "Terjadi kesalahan saat memuat produk.");
      setStatus("error");
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  // Filter produk otomatis mengikuti kata kunci pencarian & kategori aktif
  // (pure client-side filtering supaya cepat & tidak lag saat mengetik)
  const filteredProducts = useMemo(() => {
    let list = allProducts;
    if (activeCategory !== "all") {
      list = list.filter((p) => p.category === activeCategory);
    }
    if (searchText.trim()) {
      const q = searchText.trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      );
    }
    return list;
  }, [allProducts, searchText, activeCategory]);

  // Lebar kartu dihitung dari lebar kontainer yang benar-benar terukur
  // (bukan lebar layar penuh), dan jumlah kolom otomatis bertambah di
  // layar lebar (web desktop) supaya memanfaatkan ruang secara penuh.
  const cardWidth = gridWidth
    ? (gridWidth - HORIZONTAL_PADDING * 2 - GRID_GAP * (numColumns - 1)) /
      numColumns
    : 150;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.pageWrapper}>
        <View style={styles.header}>
          <Text style={styles.greeting}>Cari barang bekas kampus 🎓</Text>
          <View style={styles.searchRow}>
            <Ionicons name="search-outline" size={18} color={COLORS.textLight} />
            <TextInput
              style={styles.searchInput}
              placeholder="Cari produk (mis. laptop, buku)..."
              placeholderTextColor={COLORS.textLight}
              value={searchText}
              onChangeText={setSearchText}
            />
            {searchText ? (
              <Ionicons
                name="close-circle"
                size={18}
                color={COLORS.textLight}
                onPress={() => setSearchText("")}
              />
            ) : null}
          </View>
        </View>

        {status === "success" && categories.length > 0 && (
          <FlatList
            horizontal
            style={{ flexGrow: 0, flexShrink: 0 }}
            data={categories}
            keyExtractor={(item) => item}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoryList}
            renderItem={({ item }) => {
              const active = item === activeCategory;
              return (
                <TouchableOpacity
                  style={[styles.chip, active && styles.chipActive, webPointer]}
                  onPress={() => setActiveCategory(item)}
                >
                  <Text style={[styles.chipText, active && styles.chipTextActive]}>
                    {item === "all" ? "Semua" : item}
                  </Text>
                </TouchableOpacity>
              );
            }}
          />
        )}

        {status === "loading" && <StatusView type="loading" message="Sedang memuat produk..." />}

        {status === "error" && (
          <StatusView type="error" message={errorMsg} onRetry={loadData} />
        )}

        {status === "success" && filteredProducts.length === 0 && (
          <StatusView type="empty" message="Produk tidak ditemukan. Coba kata kunci lain." />
        )}

        <View
          style={{ flex: 1 }}
          onLayout={(e) => setGridWidth(e.nativeEvent.layout.width)}
        >
          {status === "success" && filteredProducts.length > 0 && gridWidth > 0 && (
            <FlatList
              key={numColumns}
              style={{ flex: 1 }}
              data={filteredProducts}
              keyExtractor={(item) => String(item.id)}
              numColumns={numColumns}
              columnWrapperStyle={{
                justifyContent: "flex-start",
                gap: GRID_GAP,
              }}
              contentContainerStyle={styles.grid}
              showsVerticalScrollIndicator={false}
              initialNumToRender={12}
              maxToRenderPerBatch={12}
              windowSize={11}
              removeClippedSubviews={Platform.OS !== "web"}
              renderItem={({ item }) => (
                <ProductCard
                  product={item}
                  cardWidth={cardWidth}
                  onPress={() =>
                    navigation.navigate("ProductDetail", { id: item.id })
                  }
                  isWishlisted={isInCart(item.id)}
                  onToggleWishlist={() => toggleCart(item)}
                />
              )}
            />
          )}
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  pageWrapper: {
    flex: 1,
    width: "100%",
    maxWidth: CONTENT_MAX_WIDTH,
    alignSelf: "center",
  },
  header: { paddingHorizontal: 20, paddingTop: 12, paddingBottom: 8 },
  greeting: { fontSize: 18, fontWeight: "800", color: COLORS.text, marginBottom: 12 },
  searchRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 12,
    height: 46,
  },
  searchInput: { flex: 1, marginLeft: 8, fontSize: 14, color: COLORS.text },
  categoryList: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    gap: 8,
    alignItems: "flex-start",
  },
  chip: {
    paddingHorizontal: 14,
    height: 34,
    justifyContent: "center",
    borderRadius: 20,
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginRight: 8,
    alignSelf: "flex-start",
  },
  chipActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  chipText: { fontSize: 12, color: COLORS.text, textTransform: "capitalize" },
  chipTextActive: { color: COLORS.white, fontWeight: "700" },
  grid: { paddingHorizontal: HORIZONTAL_PADDING, paddingBottom: 20 },
});