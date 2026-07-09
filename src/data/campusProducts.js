// Dataset produk KampusMarket — semua barang di sini sengaja dikurasi
// supaya relevan dengan kebutuhan mahasiswa/mahasiswi (barang bekas kampus),
// menggantikan produk generik bawaan API publik (kosmetik, dsb).
//
// CATATAN GAMBAR:
// Sebelumnya gambar memakai picsum.photos dengan seed acak, sehingga foto
// yang muncul acak dan TIDAK sesuai dengan nama produk (mis. buku kalkulus
// tapi fotonya pemandangan). Sekarang diganti memakai LoremFlickr, yaitu
// layanan foto placeholder berbasis KATA KUNCI (bukan seed acak), sehingga
// gambar yang muncul relevan dengan kategori/nama produknya
// (mis. kata kunci "laptop,thinkpad" untuk produk laptop bekas).
// Format: https://loremflickr.com/600/600/<kata-kunci-dipisah-koma>

function img(keywords, lock) {
  // `lock` dipakai supaya gambar tetap konsisten setiap kali dibuka
  // (tidak berubah-ubah), tapi tiap produk tetap dapat foto berbeda.
  return `https://loremflickr.com/600/600/${keywords}?lock=${lock}`;
}

export const CAMPUS_PRODUCTS = [
  // ===== Buku & Modul Kuliah =====
  {
    id: 1,
    title: "Buku Kalkulus Dasar Edisi 9 (Purcell)",
    category: "buku-kuliah",
    price: 65000,
    rating: 4.6,
    stock: 3,
    brand: "Erlangga",
    description:
      "Buku wajib mata kuliah Kalkulus semester 1. Kondisi bekas 85%, ada sedikit coretan pensil di bab integral. Cocok untuk mahasiswa Teknik/MIPA.",
    thumbnail: img("math,textbook,book", 101),
    images: [
      img("math,textbook,book", 101),
      img("mathematics,book,pages", 102),
      img("study,book,desk", 103),
    ],
  },
  {
    id: 2,
    title: "Modul Praktikum Kimia Dasar",
    category: "buku-kuliah",
    price: 30000,
    rating: 4.2,
    stock: 5,
    brand: "Fotokopi Kampus",
    description:
      "Modul praktikum lengkap 14 percobaan, sudah dijilid rapi. Masih dipakai untuk kurikulum tahun ini.",
    thumbnail: img("chemistry,lab,notebook", 104),
    images: [img("chemistry,lab,notebook", 104), img("laboratory,manual,book", 105)],
  },
  {
    id: 3,
    title: "Buku Akuntansi Pengantar (Kieso)",
    category: "buku-kuliah",
    price: 85000,
    rating: 4.5,
    stock: 2,
    brand: "Salemba Empat",
    description:
      "Buku pegangan mahasiswa Akuntansi/Manajemen semester awal. Sampul sedikit lecek, isi bersih dan lengkap.",
    thumbnail: img("accounting,book,finance", 106),
    images: [img("accounting,book,finance", 106), img("business,book,textbook", 107)],
  },
  {
    id: 25,
    title: "Buku Fisika Dasar untuk Teknik (Halliday)",
    category: "buku-kuliah",
    price: 70000,
    rating: 4.5,
    stock: 4,
    brand: "Erlangga",
    description:
      "Buku pegangan Fisika Dasar 1 & 2 untuk Fakultas Teknik. Sampul masih bagus, ada highlight di beberapa bab.",
    thumbnail: img("physics,textbook,book", 108),
    images: [img("physics,textbook,book", 108), img("physics,book,formula", 109)],
  },
  {
    id: 26,
    title: "Buku Pemrograman Dasar (Java/Python)",
    category: "buku-kuliah",
    price: 55000,
    rating: 4.7,
    stock: 6,
    brand: "Informatika",
    description:
      "Cocok untuk mahasiswa Informatika/Sistem Informasi semester awal. Berisi contoh kode lengkap dan latihan soal.",
    thumbnail: img("programming,book,code", 110),
    images: [img("programming,book,code", 110), img("laptop,code,book", 111)],
  },
  {
    id: 27,
    title: "Kamus Bahasa Inggris-Indonesia Saku",
    category: "buku-kuliah",
    price: 25000,
    rating: 4.1,
    stock: 8,
    brand: "Gramedia",
    description:
      "Kamus saku ukuran kecil, praktis dibawa ke kelas Bahasa Inggris atau untuk tugas terjemahan.",
    thumbnail: img("dictionary,book,english", 112),
    images: [img("dictionary,book,english", 112)],
  },

  // ===== Elektronik Kampus =====
  {
    id: 4,
    title: "Laptop Bekas Lenovo ThinkPad i5 Gen 8",
    category: "elektronik-kampus",
    price: 3200000,
    rating: 4.4,
    stock: 1,
    brand: "Lenovo",
    description:
      "RAM 8GB, SSD 256GB, baterai masih tahan 3-4 jam. Cocok untuk tugas kuliah, coding ringan, dan presentasi. Lengkap dengan charger original.",
    thumbnail: img("laptop,thinkpad,computer", 113),
    images: [
      img("laptop,thinkpad,computer", 113),
      img("laptop,keyboard", 114),
      img("laptop,charger,cable", 115),
    ],
  },
  {
    id: 5,
    title: "Kalkulator Scientific Casio fx-991ID",
    category: "elektronik-kampus",
    price: 95000,
    rating: 4.8,
    stock: 6,
    brand: "Casio",
    description:
      "Kalkulator scientific wajib anak Teknik & Ekonomi. Fungsi lengkap, tombol masih normal semua, baterai baru diganti.",
    thumbnail: img("calculator,scientific", 116),
    images: [img("calculator,scientific", 116), img("calculator,buttons", 117)],
  },
  {
    id: 6,
    title: "Headset Kabel untuk Kelas Online/Zoom",
    category: "elektronik-kampus",
    price: 40000,
    rating: 4.1,
    stock: 8,
    brand: "Generic",
    description:
      "Headset dengan mic, cocok untuk kuliah daring, rapat organisasi, atau dengar kuliah rekaman. Fungsi normal 100%.",
    thumbnail: img("headset,headphones,mic", 118),
    images: [img("headset,headphones,mic", 118), img("headphones,audio", 119)],
  },
  {
    id: 7,
    title: "Flashdisk 32GB (Bekas, Fungsi Normal)",
    category: "elektronik-kampus",
    price: 25000,
    rating: 4.0,
    stock: 10,
    brand: "SanDisk",
    description:
      "Cocok buat kumpul tugas/print di rental. Sudah diformat bersih, tidak ada bad sector.",
    thumbnail: img("usb,flashdrive", 120),
    images: [img("usb,flashdrive", 120), img("usb,drive,storage", 121)],
  },
  {
    id: 28,
    title: "Mouse Wireless Bekas (Baterai Awet)",
    category: "elektronik-kampus",
    price: 35000,
    rating: 4.3,
    stock: 7,
    brand: "Logitech",
    description:
      "Mouse wireless masih responsif, klik kanan-kiri normal. Cocok untuk desain, coding, atau kerja tugas sehari-hari.",
    thumbnail: img("wireless,mouse,computer", 122),
    images: [img("wireless,mouse,computer", 122)],
  },
  {
    id: 29,
    title: "Powerbank 10000mAh Bekas Pakai",
    category: "elektronik-kampus",
    price: 60000,
    rating: 4.2,
    stock: 5,
    brand: "Xiaomi",
    description:
      "Masih ngecas normal untuk HP dan headset. Cocok buat kuliah seharian di kampus tanpa takut baterai habis.",
    thumbnail: img("powerbank,charger,battery", 123),
    images: [img("powerbank,charger,battery", 123)],
  },
  {
    id: 30,
    title: "Speaker Bluetooth Mini untuk Presentasi",
    category: "elektronik-kampus",
    price: 85000,
    rating: 4.4,
    stock: 4,
    brand: "JBL",
    description:
      "Suara jernih, cocok buat presentasi kelompok di kelas atau nonton bareng di kos. Baterai tahan lama.",
    thumbnail: img("bluetooth,speaker,portable", 124),
    images: [img("bluetooth,speaker,portable", 124)],
  },

  // ===== Alat Tulis & Perlengkapan Kuliah =====
  {
    id: 8,
    title: "Drafter/Meja Gambar Lipat Anak Arsitektur",
    category: "alat-kuliah",
    price: 150000,
    rating: 4.3,
    stock: 2,
    brand: "Kenko",
    description:
      "Drafter ukuran A3, engsel masih kencang, cocok untuk mahasiswa Arsitektur/Sipil/DKV yang butuh gambar manual.",
    thumbnail: img("drafting,table,architecture", 125),
    images: [img("drafting,table,architecture", 125), img("drawing,board", 126)],
  },
  {
    id: 9,
    title: "Set Alat Gambar Teknik (Jangka, Penggaris, Mal)",
    category: "alat-kuliah",
    price: 60000,
    rating: 4.4,
    stock: 4,
    brand: "Butterfly",
    description:
      "Lengkap 1 set dalam kotak plastik, cocok untuk mata kuliah Gambar Teknik/Mekanika. Kondisi masih bagus.",
    thumbnail: img("compass,ruler,drawing", 127),
    images: [img("compass,ruler,drawing", 127), img("technical,drawing,tools", 128)],
  },
  {
    id: 10,
    title: "Map & Binder Tugas Kuliah (Isi 5 Warna)",
    category: "alat-kuliah",
    price: 20000,
    rating: 4.0,
    stock: 12,
    brand: "Bantex",
    description:
      "Cocok buat organisir tugas per mata kuliah. Kondisi masih rapi, sedikit bekas pemakaian di bagian sudut.",
    thumbnail: img("binder,folder,office", 129),
    images: [img("binder,folder,office", 129), img("folder,paper,stack", 130)],
  },
  {
    id: 31,
    title: "Pensil Mekanik & Isi Cadangan",
    category: "alat-kuliah",
    price: 15000,
    rating: 4.2,
    stock: 15,
    brand: "Faber-Castell",
    description:
      "Pensil mekanik 0.5mm lengkap dengan beberapa isi cadangan. Cocok untuk ujian dan tugas menggambar teknik.",
    thumbnail: img("mechanical,pencil,stationery", 131),
    images: [img("mechanical,pencil,stationery", 131)],
  },
  {
    id: 32,
    title: "Stopmap Plastik & Alat Tulis Lengkap",
    category: "alat-kuliah",
    price: 18000,
    rating: 4.0,
    stock: 10,
    brand: "Kenko",
    description:
      "Paket stopmap plastik warna-warni plus pulpen dan penggaris. Praktis buat kumpul tugas kuliah.",
    thumbnail: img("stationery,pen,folder", 132),
    images: [img("stationery,pen,folder", 132)],
  },

  // ===== Tas & Ransel =====
  {
    id: 11,
    title: "Tas Ransel Laptop Anti Air",
    category: "tas-ransel",
    price: 110000,
    rating: 4.5,
    stock: 5,
    brand: "Eiger",
    description:
      "Muat laptop 14 inch, buku, dan botol minum. Bahan waterproof, resleting masih kuat. Cocok dipakai harian ke kampus.",
    thumbnail: img("backpack,laptop,bag", 133),
    images: [
      img("backpack,laptop,bag", 133),
      img("backpack,straps", 134),
      img("backpack,outdoor", 135),
    ],
  },
  {
    id: 12,
    title: "Totebag Kanvas Organisasi Kampus",
    category: "tas-ransel",
    price: 35000,
    rating: 4.2,
    stock: 15,
    brand: "Handmade",
    description:
      "Totebag kanvas tebal, cocok buat bawa buku atau laptop tipis. Sablon logo bisa custom nama himpunan.",
    thumbnail: img("totebag,canvas,bag", 136),
    images: [img("totebag,canvas,bag", 136), img("tote,bag,cotton", 137)],
  },
  {
    id: 13,
    title: "Sling Bag Kecil untuk Kelas",
    category: "tas-ransel",
    price: 50000,
    rating: 4.1,
    stock: 7,
    brand: "Local Brand",
    description:
      "Praktis buat bawa dompet, hp, dan alat tulis ke kelas. Tali masih kuat, tidak ada sobek.",
    thumbnail: img("sling,bag,crossbody", 138),
    images: [img("sling,bag,crossbody", 138), img("shoulder,bag,small", 139)],
  },
  {
    id: 33,
    title: "Tas Selempang Kanvas Kasual",
    category: "tas-ransel",
    price: 45000,
    rating: 4.0,
    stock: 6,
    brand: "Local Brand",
    description:
      "Tas selempang kanvas, muat dompet, HP, dan botol minum kecil. Cocok buat gaya kasual ke kampus.",
    thumbnail: img("messenger,bag,canvas", 140),
    images: [img("messenger,bag,canvas", 140)],
  },

  // ===== Fashion Kampus =====
  {
    id: 14,
    title: "Kemeja Almamater Bekas Sidang/Presentasi",
    category: "fashion-kampus",
    price: 75000,
    rating: 4.0,
    stock: 3,
    brand: "Tailor Kampus",
    description:
      "Kemeja putih formal ukuran M, sering dipakai untuk sidang skripsi atau presentasi tugas akhir. Sudah dicuci bersih.",
    thumbnail: img("white,shirt,formal", 141),
    images: [img("white,shirt,formal", 141), img("shirt,hanger", 142)],
  },
  {
    id: 15,
    title: "Jaket Himpunan Mahasiswa (PDH)",
    category: "fashion-kampus",
    price: 90000,
    rating: 4.3,
    stock: 4,
    brand: "Konveksi Kampus",
    description:
      "Jaket almamater/himpunan ukuran L, bahan masih tebal dan hangat. Cocok dipakai kegiatan organisasi atau santai.",
    thumbnail: img("jacket,hoodie,student", 143),
    images: [img("jacket,hoodie,student", 143), img("jacket,varsity", 144)],
  },
  {
    id: 16,
    title: "Kaos Event Kampus (Seminar/Lomba)",
    category: "fashion-kampus",
    price: 30000,
    rating: 3.9,
    stock: 9,
    brand: "Local Print",
    description:
      "Kaos dari acara seminar nasional, ukuran L, bahan cotton combed 24s. Nyaman dipakai kuliah santai.",
    thumbnail: img("tshirt,print,cotton", 145),
    images: [img("tshirt,print,cotton", 145), img("tshirt,folded", 146)],
  },
  {
    id: 34,
    title: "Celana Chino Bekas untuk Kuliah/Presentasi",
    category: "fashion-kampus",
    price: 65000,
    rating: 4.1,
    stock: 5,
    brand: "Uniqlo",
    description:
      "Bahan adem, cocok dipadu kemeja untuk presentasi atau sidang. Warna netral, mudah dipadu-padankan.",
    thumbnail: img("chino,pants,trousers", 147),
    images: [img("chino,pants,trousers", 147)],
  },
  {
    id: 35,
    title: "Sepatu Sneakers Bekas untuk Kuliah",
    category: "fashion-kampus",
    price: 120000,
    rating: 4.2,
    stock: 3,
    brand: "Converse",
    description:
      "Sneakers casual, cocok dipakai harian ke kampus. Sol masih tebal, upper bersih tanpa noda membandel.",
    thumbnail: img("sneakers,shoes,casual", 148),
    images: [img("sneakers,shoes,casual", 148), img("shoes,sole", 149)],
  },

  // ===== Sepeda & Transportasi Kampus =====
  {
    id: 17,
    title: "Sepeda Lipat Bekas untuk Mobilitas Kampus",
    category: "sepeda-transportasi",
    price: 850000,
    rating: 4.4,
    stock: 1,
    brand: "United",
    description:
      "Sepeda lipat 20 inch, rantai baru diganti, ban masih bagus. Cocok buat mondar-mandir kos-kampus.",
    thumbnail: img("folding,bicycle,bike", 150),
    images: [
      img("folding,bicycle,bike", 150),
      img("bicycle,wheel", 151),
      img("bicycle,chain", 152),
    ],
  },
  {
    id: 18,
    title: "Helm Half Face Bekas (SNI)",
    category: "sepeda-transportasi",
    price: 65000,
    rating: 4.2,
    stock: 6,
    brand: "KYT",
    description:
      "Helm sudah SNI, busa dalam masih empuk dan bersih. Cocok untuk mahasiswa yang naik motor ke kampus.",
    thumbnail: img("motorcycle,helmet", 153),
    images: [img("motorcycle,helmet", 153), img("helmet,half-face", 154)],
  },
  {
    id: 19,
    title: "Skuter Listrik Lipat Bekas",
    category: "sepeda-transportasi",
    price: 1500000,
    rating: 4.1,
    stock: 2,
    brand: "Xiaomi",
    description:
      "Baterai masih awet ±15km sekali cas, cocok buat commuting dari kos ke kampus tanpa capek jalan kaki.",
    thumbnail: img("electric,scooter,folding", 155),
    images: [img("electric,scooter,folding", 155), img("scooter,wheel", 156)],
  },
  {
    id: 36,
    title: "Jas Hujan Ponco Bekas (Masih Rapat)",
    category: "sepeda-transportasi",
    price: 22000,
    rating: 3.9,
    stock: 8,
    brand: "AXIO",
    description:
      "Ponco motor, masih kedap air, cocok buat musim hujan berangkat kuliah naik motor.",
    thumbnail: img("raincoat,poncho,rain", 157),
    images: [img("raincoat,poncho,rain", 157)],
  },

  // ===== Perlengkapan Kos =====
  {
    id: 20,
    title: "Rak Buku Susun 4 untuk Kamar Kos",
    category: "perlengkapan-kos",
    price: 70000,
    rating: 4.3,
    stock: 3,
    brand: "Olymplast",
    description:
      "Rak plastik ringan, mudah dibongkar pasang saat pindah kos. Muat buku kuliah dan printer mini.",
    thumbnail: img("bookshelf,plastic,shelf", 158),
    images: [img("bookshelf,plastic,shelf", 158), img("shelf,books,room", 159)],
  },
  {
    id: 21,
    title: "Meja Lipat Belajar Portable",
    category: "perlengkapan-kos",
    price: 95000,
    rating: 4.5,
    stock: 4,
    brand: "Informa",
    description:
      "Meja lipat ringan buat belajar di kasur atau lantai kos. Kaki masih kokoh, permukaan tidak baret parah.",
    thumbnail: img("folding,table,desk", 160),
    images: [img("folding,table,desk", 160), img("study,table,room", 161)],
  },
  {
    id: 22,
    title: "Rice Cooker Mini 1 Liter",
    category: "perlengkapan-kos",
    price: 80000,
    rating: 4.4,
    stock: 5,
    brand: "Cosmos",
    description:
      "Ukuran pas buat anak kos, hemat listrik, masih berfungsi normal. Cocok masak nasi/mie porsi 1-2 orang.",
    thumbnail: img("rice,cooker,kitchen", 162),
    images: [img("rice,cooker,kitchen", 162), img("cooker,appliance", 163)],
  },
  {
    id: 37,
    title: "Setrika Mini Portable untuk Kos",
    category: "perlengkapan-kos",
    price: 55000,
    rating: 4.1,
    stock: 6,
    brand: "Maspion",
    description:
      "Setrika ukuran kecil, hemat tempat di kos, masih panas merata. Cocok buat rapikan kemeja sebelum kuliah.",
    thumbnail: img("iron,ironing,appliance", 164),
    images: [img("iron,ironing,appliance", 164)],
  },
  {
    id: 38,
    title: "Lampu Belajar LED Meja",
    category: "perlengkapan-kos",
    price: 45000,
    rating: 4.4,
    stock: 9,
    brand: "Philips",
    description:
      "Lampu meja LED dengan pengatur kecerahan, cocok buat belajar malam hari tanpa bikin mata capek.",
    thumbnail: img("desk,lamp,led", 165),
    images: [img("desk,lamp,led", 165)],
  },
  {
    id: 39,
    title: "Gantungan Baju Portable Serbaguna",
    category: "perlengkapan-kos",
    price: 40000,
    rating: 4.0,
    stock: 7,
    brand: "Olymplast",
    description:
      "Rak gantung baju lipat, praktis buat kos ukuran kecil yang butuh tempat jemur/gantung tambahan.",
    thumbnail: img("clothes,rack,hanger", 166),
    images: [img("clothes,rack,hanger", 166)],
  },

  // ===== Alat Olahraga Kampus =====
  {
    id: 23,
    title: "Matras Yoga untuk UKM Olahraga",
    category: "alat-olahraga",
    price: 45000,
    rating: 4.2,
    stock: 6,
    brand: "Nike",
    description:
      "Cocok buat kegiatan UKM olahraga atau olahraga santai di kos. Permukaan masih empuk, tidak sobek.",
    thumbnail: img("yoga,mat,fitness", 167),
    images: [img("yoga,mat,fitness", 167), img("yoga,exercise", 168)],
  },
  {
    id: 24,
    title: "Bola Basket Bekas Latihan UKM",
    category: "alat-olahraga",
    price: 55000,
    rating: 4.0,
    stock: 3,
    brand: "Molten",
    description:
      "Bola masih kembali dengan baik, permukaan masih ada grip. Cocok untuk latihan rutin UKM basket kampus.",
    thumbnail: img("basketball,ball,sport", 169),
    images: [img("basketball,ball,sport", 169), img("basketball,court", 170)],
  },
  {
    id: 40,
    title: "Raket Badminton Bekas UKM",
    category: "alat-olahraga",
    price: 60000,
    rating: 4.3,
    stock: 4,
    brand: "Yonex",
    description:
      "Senar masih kencang, grip masih nyaman dipakai. Cocok untuk latihan UKM Badminton atau main santai.",
    thumbnail: img("badminton,racket,sport", 171),
    images: [img("badminton,racket,sport", 171)],
  },
  {
    id: 41,
    title: "Sepatu Olahraga Lari Bekas",
    category: "alat-olahraga",
    price: 130000,
    rating: 4.2,
    stock: 3,
    brand: "Adidas",
    description:
      "Sepatu lari ringan, sol masih empuk untuk lari pagi atau olahraga UKM. Ukuran 42, kondisi terawat.",
    thumbnail: img("running,shoes,sport", 172),
    images: [img("running,shoes,sport", 172)],
  },
  {
    id: 42,
    title: "Botol Minum Olahraga 1 Liter",
    category: "alat-olahraga",
    price: 25000,
    rating: 4.1,
    stock: 10,
    brand: "Tupperware",
    description:
      "Botol minum bebas BPA, cocok dibawa olahraga, ke lab, atau ke kelas. Tidak bocor, tutup masih rapat.",
    thumbnail: img("water,bottle,sports", 173),
    images: [img("water,bottle,sports", 173)],
  },

  // ===== Skripsi & Tugas Akhir (kategori baru) =====
  {
    id: 43,
    title: "Jasa Print & Jilid Skripsi (Voucher)",
    category: "skripsi-tugas-akhir",
    price: 50000,
    rating: 4.6,
    stock: 20,
    brand: "Percetakan Kampus",
    description:
      "Voucher print dan jilid skripsi/laporan hardcover, bisa dipakai di rental percetakan sekitar kampus.",
    thumbnail: img("printing,binding,thesis", 174),
    images: [img("printing,binding,thesis", 174)],
  },
  {
    id: 44,
    title: "Flashdisk Backup Data Skripsi 64GB",
    category: "skripsi-tugas-akhir",
    price: 45000,
    rating: 4.4,
    stock: 8,
    brand: "Kingston",
    description:
      "Kapasitas lega untuk backup data skripsi, revisi, dan file presentasi sidang. Kondisi bekas, fungsi normal.",
    thumbnail: img("usb,storage,backup", 175),
    images: [img("usb,storage,backup", 175)],
  },
  {
    id: 45,
    title: "Map Sidang Skripsi + Snelhecter",
    category: "skripsi-tugas-akhir",
    price: 15000,
    rating: 4.0,
    stock: 15,
    brand: "Bantex",
    description:
      "Map khusus berkas sidang skripsi, rapi dan tahan lecek. Cocok buat bawa berkas revisi ke dosen pembimbing.",
    thumbnail: img("document,folder,paper", 176),
    images: [img("document,folder,paper", 176)],
  },
];
