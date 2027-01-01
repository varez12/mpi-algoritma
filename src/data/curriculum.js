export const PEMANTIK_ITEMS = [
  {
    q: 'Tahukah kamu bagaimana cara membuat game atau aplikasi di ponsel tanpa harus mengetik ribuan baris kode yang rumit?',
    a: 'Dengan pemrograman visual berbasis blok seperti Scratch atau Blockly, perintah logika disusun seperti puzzle sehingga bebas salah ketik sintaks.',
  },
  {
    q: 'Jika merakit mainan Lego, lebih cepat membuat semua bagian dari nol atau memakai bagian siap pakai seperti roda dan pintu?',
    a: 'Memakai bagian siap pakai! Dalam pemrograman, konsep ini disebut modularisasi: program dibagi menjadi fungsi dan prosedur yang bisa dipanggil berulang.',
  },
];

export const MODULES = [
  {
    id: 'A',
    num: '1',
    title: 'Mengenal Scratch & Blockly',
    short: 'Pemrograman visual, bagian layar, 9 blok Scratch vs 7 blok Blockly',
    badge: 'Blok Visual',
    color: '#4f46e5',
    tone: 'indigo',
    desc: 'Memahami konsep blok puzzle, 8 bagian layar Scratch (Stage & Sprite), 9 kategori blok Scratch, 7 kategori Google Blockly, serta perbedaan tujuan dan keluaran kode keduanya.',
  },
  {
    id: 'F',
    num: '2',
    title: 'Logika Percabangan (If–Else)',
    short: 'Alur keputusan bersyarat, batas > vs ≥ & cabang DO/ELSE',
    badge: 'Percabangan',
    color: '#2563eb',
    tone: 'blue',
    desc: 'Memahami cara komputer mengambil keputusan bersyarat If–Else, menghindari kesalahan batas (> vs >=), serta menguji cabang DO dan ELSE dengan kasus nyata.',
  },
  {
    id: 'B',
    num: '3',
    title: 'Literasi Numerik',
    short: 'Variabel numerik, operator + − × ÷ mod & rata-rata',
    badge: 'Numerik',
    color: '#0891b2',
    tone: 'cyan',
    desc: 'Mengolah data angka dalam program memakai variabel, operator aritmatika termasuk sisa bagi (mod), kalkulator kasir, serta perhitungan rata-rata nilai.',
  },
  {
    id: 'C',
    num: '4',
    title: 'Modularisasi Program',
    short: 'Fungsi (return), Prosedur, My Blocks & Functions',
    badge: 'Modular',
    color: '#7c3aed',
    tone: 'violet',
    desc: 'Memecah program besar menjadi modul input, proses, output, dan utilitas memakai Fungsi berparameter serta Prosedur yang efisien dan reusable.',
  },
  {
    id: 'D',
    num: '5',
    title: 'Literasi Sains',
    short: 'Simulasi gravitasi, konversi suhu C→F & grafik data',
    badge: 'Sains Lab',
    color: '#059669',
    tone: 'emerald',
    desc: 'Memodelkan fenomena fisika benda jatuh memantul, mengolah data suhu eksperimen harian, dan mengonversi Celsius ke Fahrenheit secara otomatis.',
  },
  {
    id: 'E',
    num: '6',
    title: 'Konverter Sistem Bilangan',
    short: 'Desimal (10), Biner (2), Oktal (8) & Heksadesimal (16)',
    badge: 'Konverter',
    color: '#d97706',
    tone: 'amber',
    desc: 'Menguasai basis bilangan komputer serta membangun algoritma perulangan pembagian berulang (mod) untuk konversi antar sistem bilangan.',
  },
];

export const SCRATCH_INTERFACE_PARTS = [
  { name: 'Stage', func: 'Arena atau layar utama tempat jalannya animasi atau program.', tag: 'Layar Aksi' },
  { name: 'Sprite', func: 'Objek atau karakter yang dapat diprogram (secara default kucing oranye Scratch Cat).', tag: 'Karakter' },
  { name: 'Sprite List', func: 'Daftar semua sprite yang ada dalam proyek untuk memilih atau menambah karakter.', tag: 'Daftar Objek' },
  { name: 'Blocks Palette', func: 'Tempat semua blok perintah tersedia dan dikelompokkan menurut warna kategori.', tag: 'Gudang Blok' },
  { name: 'Code Area / Workspace', func: 'Area utama tempat menyusun, menempelkan, dan merangkai blok menjadi program.', tag: 'Kanvas Kode' },
  { name: 'Costume', func: 'Tab untuk mengubah tampilan, ekspresi, atau pose dari sebuah sprite.', tag: 'Tampilan' },
  { name: 'Sound', func: 'Tab untuk menambahkan, merekam, atau mengedit efek suara dan musik.', tag: 'Audio' },
  { name: 'Backdrop', func: 'Gambar latar belakang yang ditampilkan di Stage.', tag: 'Latar' },
];

export const SCRATCH_CATEGORIES = [
  { cat: 'Motion', color: '#4C97FF', func: 'Menggerakkan, memutar, dan mengatur posisi koordinat (x, y) sprite.' },
  { cat: 'Looks', color: '#9966FF', func: 'Mengubah tampilan, menampilkan balon teks say/think, atau mengganti kostum.' },
  { cat: 'Sound', color: '#CF63CF', func: 'Memainkan efek suara atau mengatur volume.' },
  { cat: 'Events', color: '#FFBF00', func: 'Pemicu dimulainya program (mis. ketika bendera hijau diklik atau tombol ditekan).' },
  { cat: 'Control', color: '#FFAB19', func: 'Mengatur alur perulangan (forever, repeat) dan kondisi (if–then–else).' },
  { cat: 'Sensing', color: '#5CB1D6', func: 'Mendeteksi sentuhan antar objek, posisi mouse, atau input pengguna.' },
  { cat: 'Operators', color: '#59C059', func: 'Operasi matematika (+, −, ×, ÷, mod), angka acak, dan perbandingan logika.' },
  { cat: 'Variables', color: '#FF8C1A', func: 'Menyimpan dan mengubah nilai data seperti skor, waktu, atau suhu.' },
  { cat: 'My Blocks', color: '#FF6680', func: 'Membuat blok prosedur kustom buatan sendiri untuk modularisasi program.' },
];

export const BLOCKLY_CATEGORIES = [
  { cat: 'Logic', color: '#D99B00', func: 'Percabangan kondisi (if, else) dan perbandingan logika (=, >, <, >=).' },
  { cat: 'Loops', color: '#059669', func: 'Perulangan perintah (repeat, repeat while, count with).' },
  { cat: 'Math', color: '#4F46E5', func: 'Angka, aritmatika dasar, sisa pembagian (remainder), dan pembulatan.' },
  { cat: 'Text', color: '#16A34A', func: 'Menampilkan output teks (print), string literal, dan penggabungan teks (join).' },
  { cat: 'Lists', color: '#7C3AED', func: 'Menyimpan dan mengolah kumpulan data dalam daftar (array).' },
  { cat: 'Variables', color: '#EA580C', func: 'Membuat, mengisi (set), dan membaca variabel data program.' },
  { cat: 'Functions', color: '#9333EA', func: 'Membungkus langkah berulang menjadi fungsi bernilai kembali atau prosedur.' },
];

export const SCRATCH_VS_BLOCKLY = [
  { aspek: 'Pengembang', scratch: 'MIT Media Lab', blockly: 'Google' },
  { aspek: 'Fokus Utama', scratch: 'Animasi, cerita interaktif, dan gim edukasi', blockly: 'Logika pemrograman & transisi ke kode teks' },
  { aspek: 'Tampilan & Multimedia', scratch: 'Kaya karakter (Sprite), kostum, dan efek suara', blockly: 'Lebih sederhana dan fokus pada struktur blok' },
  { aspek: 'Output Kode Teks', scratch: 'Tidak menampilkan kode Python/JavaScript langsung', blockly: 'Dapat menampilkan terjemahan kode (Python, JavaScript, dll.)' },
  { aspek: 'Kelebihan Utama', scratch: 'Sangat ramah pemula dan memicu kreativitas visual', blockly: 'Menjembatani blok visual menuju pemrograman teks profesional' },
  { aspek: 'Tantangan / Kekurangan', scratch: 'Kurang cocok untuk aplikasi berbasis teks atau struktur algoritma kompleks', blockly: 'Tidak memiliki editor sprite/animasi interaktif bawaan' },
];

export const NUMERIC_FORMULAS = [
  { tujuan: 'Menghitung total harga', rumus: 'total = harga × jumlahBarang', contoh: '15.000 × 3 = 45.000' },
  { tujuan: 'Menghitung rata-rata', rumus: 'rataRata = jumlahNilai ÷ banyakData', contoh: '(80 + 90 + 85) ÷ 3 = 85' },
  { tujuan: 'Menghitung luas persegi', rumus: 'luas = sisi × sisi', contoh: '4 × 4 = 16' },
  { tujuan: 'Menghitung kecepatan', rumus: 'kecepatan = jarak ÷ waktu', contoh: '120 ÷ 2 = 60 km/jam' },
  { tujuan: 'Konversi suhu Celsius ke Fahrenheit', rumus: 'F = (C × 9 ÷ 5) + 32', contoh: '(30 × 9 ÷ 5) + 32 = 86°F' },
];

export const MODULAR_COMPARISON = [
  {
    jenis: 'Fungsi (Function)',
    ciri: 'Memproses parameter masukan lalu mengembalikan nilai hasil (return) ke pemanggil.',
    contoh: ['hitungLuas(panjang, lebar)', 'hitungRataRata(a, b, c)', 'celsiusKeFahrenheit(C)'],
  },
  {
    jenis: 'Prosedur (Procedure)',
    ciri: 'Menjalankan rangkaian instruksi/tugas tertentu tanpa harus mengembalikan nilai.',
    contoh: ['tampilkanMenu()', 'mainkanSuara()', 'gerakkanSprite(langkah)'],
  },
];

export const SCIENCE_SIMULATIONS = [
  { topik: 'Gerak Benda & Gravitasi', contoh: 'Bola jatuh dipercepat gravitasi lalu memantul saat menyentuh lantai.' },
  { topik: 'Suhu & Kalor', contoh: 'Mengonversi perubahan suhu dari skala Celsius ke Fahrenheit secara real-time.' },
  { topik: 'Cahaya & Warna', contoh: 'Percobaan pencampuran komponen warna RGB pada layar simulasi.' },
  { topik: 'Ekosistem', contoh: 'Memodelkan hubungan populasi predator dan mangsa dari waktu ke waktu.' },
  { topik: 'Tata Surya', contoh: 'Animasi lintasan planet bergerak mengelilingi matahari.' },
];

export const NUMBER_SYSTEMS = [
  { name: 'Desimal', base: 10, digits: '0 – 9', sample: '25, 100, 375', desc: 'Sistem bilangan yang digunakan manusia sehari-hari.' },
  { name: 'Biner', base: 2, digits: '0 dan 1', sample: '1010, 1101, 1001', desc: 'Sistem dasar komputer karena transistor hanya mengenal kondisi OFF (0) dan ON (1).' },
  { name: 'Oktal', base: 8, digits: '0 – 7', sample: '17, 25, 64', desc: 'Mengelompokkan 3 bit biner sekaligus dalam sistem digital.' },
  { name: 'Heksadesimal', base: 16, digits: '0 – 9 dan A – F (A=10..F=15)', sample: 'A, 19, 1F, 3A', desc: 'Sering dipakai untuk kode warna CSS/RGB dan alamat memori ringkas.' },
];

export const AKTIVITAS_1 = [
  {
    id: 'a1-1',
    q: 'Jelaskan pengertian pemrograman visual menggunakan kata-katamu sendiri!',
    key: 'Cara membuat program komputer dengan menyusun blok-blok perintah grafis seperti puzzle tanpa mengetik kode teks secara manual.',
  },
  {
    id: 'a1-2',
    q: 'Sebutkan dua perbedaan utama antara Scratch dan Blockly!',
    key: '1) Scratch berfokus pada animasi, sprite, kostum, dan suara; Blockly fokus pada logika terstruktur. 2) Blockly mampu menampilkan terjemahan kode teks (Python/JavaScript), sedangkan Scratch tidak.',
  },
  {
    id: 'a1-3',
    q: 'Mengapa variabel sangat penting dalam program numerik?',
    key: 'Karena variabel menyimpan nilai angka (seperti skor, harga, waktu, atau suhu) agar dapat dibaca, dihitung, dan diubah nilainya saat program berjalan.',
  },
  {
    id: 'a1-4',
    q: 'Sebuah program memiliki data nilai 70, 80, dan 90. Tuliskan langkah algoritma untuk menghitung rata-ratanya!',
    key: '1) Simpan nilai1=70, nilai2=80, nilai3=90. 2) Hitung total = nilai1 + nilai2 + nilai3 = 240. 3) Hitung rataRata = total ÷ 3 = 80. 4) Tampilkan rataRata (80).',
  },
  {
    id: 'a1-5',
    q: 'Jika a = 12 dan b = 5, tentukan hasil dari a + b, a × b, dan a mod b!',
    key: 'a + b = 17, a × b = 60, dan a mod b = 2 (sisa bagi 12 ÷ 5 adalah 2).',
  },
];

export const AKTIVITAS_2 = [
  {
    id: 'a2-1',
    q: 'Apa yang dimaksud dengan modularisasi program dan sebutkan dua keuntungannya!',
    key: 'Modularisasi adalah teknik memecah program besar menjadi modul fungsi/prosedur kecil. Keuntungannya: kode lebih rapi, mudah dicari kesalahannya (debugging), dan dapat dipakai ulang.',
  },
  {
    id: 'a2-2',
    q: 'Jelaskan perbedaan antara fungsi dan prosedur dalam pemrograman!',
    key: 'Fungsi menghasilkan/mengembalikan nilai hasil (return), sedangkan prosedur menjalankan perintah/aksi tertentu tanpa harus mengembalikan nilai.',
  },
  {
    id: 'a2-3',
    q: 'Sebutkan dua contoh penggunaan pemrograman untuk literasi sains!',
    key: 'Membuat simulasi gerak benda jatuh/gravitasi dan menghitung rata-rata serta konversi data suhu percobaan dari Celsius ke Fahrenheit.',
  },
  {
    id: 'a2-4',
    q: 'Ubahlah bilangan desimal 18 menjadi bilangan biner!',
    key: '18 ÷ 2 = 9 s0, 9 ÷ 2 = 4 s1, 4 ÷ 2 = 2 s0, 2 ÷ 2 = 1 s0, 1 ÷ 2 = 0 s1 → dibaca dari bawah: 10010₂.',
  },
  {
    id: 'a2-5',
    q: 'Ubahlah bilangan biner 1100 menjadi bilangan desimal!',
    key: '1×8 + 1×4 + 0×2 + 0×1 = 8 + 4 = 12₁₀.',
  },
];

export const AKTIVITAS_3_FUNCS = [
  {
    id: 'f1',
    name: 'hitungLuasPersegi',
    expectedKind: 'Fungsi',
    expectedOut: 'Nilai luas persegi (sisi × sisi)',
    hint: 'Mengembalikan hasil perhitungan angka luas.',
  },
  {
    id: 'f2',
    name: 'hitungRataRata',
    expectedKind: 'Fungsi',
    expectedOut: 'Nilai rata-rata dari kumpulan data',
    hint: 'Mengembalikan hasil pembagian jumlah data dengan banyak data.',
  },
  {
    id: 'f3',
    name: 'tampilkanPesan',
    expectedKind: 'Prosedur',
    expectedOut: 'Teks tampil di layar tanpa return nilai',
    hint: 'Hanya menampilkan informasi ke layar.',
  },
];

export const AKTIVITAS_3_NUMBERS = [8, 10, 15, 16, 25];
