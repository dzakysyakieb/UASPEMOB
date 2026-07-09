// Sumber produk KampusMarket sekarang memakai data kurasi sendiri
// (src/data/campusProducts.js) yang relevan dengan kebutuhan
// mahasiswa/mahasiswi — bukan lagi produk generik dari API publik.
// Endpoint auth (login) tetap memakai DummyJSON hanya untuk simulasi
// login akun demo, tidak berkaitan dengan data produk.

import { CAMPUS_PRODUCTS } from "../data/campusProducts";

const BASE_URL = "https://dummyjson.com";

// Delay kecil biar terasa natural seperti sungguhan fetch ke server,
// dan supaya StatusView "loading" sempat terlihat.
function delay(ms = 350) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// Ambil semua produk kampus (dengan limit & skip untuk pagination sederhana)
export async function fetchProducts({ limit = 60, skip = 0 } = {}) {
  await delay();
  return CAMPUS_PRODUCTS.slice(skip, skip + limit);
}

// Cari produk kampus berdasarkan kata kunci (search bar)
export async function searchProducts(query) {
  await delay();
  const q = query.trim().toLowerCase();
  if (!q) return CAMPUS_PRODUCTS;
  return CAMPUS_PRODUCTS.filter(
    (p) =>
      p.title.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)
  );
}

// Ambil daftar kategori unik dari produk kampus (untuk filter kategori)
export async function fetchCategories() {
  await delay();
  const unique = [...new Set(CAMPUS_PRODUCTS.map((p) => p.category))];
  return unique;
}

// Ambil produk kampus berdasarkan kategori tertentu
export async function fetchProductsByCategory(category) {
  await delay();
  return CAMPUS_PRODUCTS.filter((p) => p.category === category);
}

// Ambil detail satu produk kampus
export async function fetchProductById(id) {
  await delay();
  const found = CAMPUS_PRODUCTS.find((p) => String(p.id) === String(id));
  if (!found) {
    throw new Error("Produk tidak ditemukan.");
  }
  return found;
}

// Simulasi login memakai endpoint auth DummyJSON (khusus akun demo,
// tidak berkaitan dengan data produk kampus di atas).
export async function loginRequest(username, password) {
  const res = await fetch(`${BASE_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password, expiresInMins: 60 }),
  });
  if (!res.ok) {
    throw new Error("Username atau password salah");
  }
  return res.json();
}