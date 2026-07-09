import { Platform } from "react-native";

// Konstanta untuk membuat tampilan web melebar penuh seperti website pada
// umumnya, tapi konten tetap dibatasi lebar maksimum supaya tidak terlalu
// merentang di layar lebar (pola umum e-commerce/marketplace web).
export const IS_WEB = Platform.OS === "web";

export const CONTENT_MAX_WIDTH = 1200; // untuk halaman grid (katalog)
export const NARROW_MAX_WIDTH = 720; // untuk halaman detail/keranjang
export const FORM_MAX_WIDTH = 460; // untuk form login/register/profil

// Tentukan jumlah kolom grid produk berdasarkan lebar layar,
// supaya di layar lebar (desktop) menampilkan lebih banyak kolom.
export function getProductColumns(windowWidth) {
  if (!IS_WEB) return 2; // di HP tetap 2 kolom
  if (windowWidth < 640) return 2;
  if (windowWidth < 900) return 3;
  if (windowWidth < 1180) return 4;
  return 5;
}
