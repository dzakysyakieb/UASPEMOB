// DummyJSON mengembalikan harga produk dalam USD.
// Fungsi ini mengonversi ke Rupiah dengan kurs tetap agar tampilan
// harga sesuai konteks marketplace mahasiswa Indonesia.

const USD_TO_IDR_RATE = 16000;

export function toRupiah(usdPrice) {
  const idr = Math.round(usdPrice * USD_TO_IDR_RATE);
  return `Rp${idr.toLocaleString("id-ID")}`;
}
