export const GLOSSARY_TERMS = [
  {
    term: 'Algoritma',
    category: 'Dasar',
    def: 'Urutan langkah-langkah logis dan terstruktur untuk menyelesaikan suatu masalah atau tugas.',
  },
  {
    term: 'Pemrograman Visual',
    category: 'Platform',
    def: 'Cara membuat program dengan menyusun blok-blok perintah grafis menyerupai potongan puzzle tanpa mengetik sintaks yang rentan salah ketik.',
  },
  {
    term: 'Scratch',
    category: 'Platform',
    def: 'Platform pemrograman visual buatan MIT untuk membuat animasi, cerita interaktif, dan gim edukasi dengan Sprite dan Stage.',
  },
  {
    term: 'Google Blockly',
    category: 'Platform',
    def: 'Library pemrograman visual berbasis web dari Google yang mampu menerjemahkan susunan blok ke kode teks seperti Python atau JavaScript.',
  },
  {
    term: 'Stage & Backdrop',
    category: 'Scratch',
    def: 'Stage adalah panggung tempat sprite beraksi, sedangkan Backdrop adalah gambar latar belakang yang menghiasi Stage.',
  },
  {
    term: 'Sprite & Costume',
    category: 'Scratch',
    def: 'Sprite adalah objek karakter yang dapat diprogram, dan Costume adalah variasi tampilan/pose milik sebuah sprite.',
  },
  {
    term: 'Percabangan (If–Else)',
    category: 'Logika',
    def: 'Struktur keputusan bersyarat yang menjalankan cabang perintah DO saat syarat benar dan cabang ELSE saat syarat salah.',
  },
  {
    term: 'Variabel Numerik',
    category: 'Numerik',
    def: 'Wadah penyimpanan bernama di memori program untuk menampung angka yang nilainya dapat berubah (contoh: skor, waktu, suhu).',
  },
  {
    term: 'Operator Modulus (mod)',
    category: 'Numerik',
    def: 'Operator matematika untuk mengambil sisa hasil pembagian bilangan bulat, misalnya 9 mod 2 = 1.',
  },
  {
    term: 'Modularisasi Program',
    category: 'Modularisasi',
    def: 'Teknik memecah program besar menjadi bagian-bagian kecil (sub-program) agar rapi, mudah diuji, dan bisa dipakai ulang.',
  },
  {
    term: 'Fungsi vs Prosedur',
    category: 'Modularisasi',
    def: 'Fungsi mengembalikan nilai hasil (return), sedangkan Prosedur menjalankan serangkaian tugas tanpa harus mengembalikan nilai.',
  },
  {
    term: 'My Blocks',
    category: 'Scratch',
    def: 'Kategori blok di Scratch untuk mendefinisikan blok perintah buatan sendiri sebagai penerapan modularisasi.',
  },
  {
    term: 'Literasi Sains',
    category: 'Sains',
    def: 'Penerapan pemrograman untuk memodelkan simulasi hukum alam, mengolah data eksperimen, dan memvisualisasikan grafik ilmiah.',
  },
  {
    term: 'Sistem Biner (Basis 2)',
    category: 'Bilangan',
    def: 'Sistem bilangan komputer yang hanya memakai dua simbol angka: 0 (OFF) dan 1 (ON).',
  },
  {
    term: 'Sistem Oktal (Basis 8)',
    category: 'Bilangan',
    def: 'Sistem bilangan berbasis 8 yang menggunakan delapan digit angka dari 0 hingga 7.',
  },
  {
    term: 'Sistem Heksadesimal (Basis 16)',
    category: 'Bilangan',
    def: 'Sistem bilangan berbasis 16 menggunakan angka 0–9 serta huruf A (10), B (11), C (12), D (13), E (14), dan F (15).',
  },
  {
    term: 'Debugging',
    category: 'Dasar',
    def: 'Proses mencari, melacak, dan memperbaiki kesalahan atau bug pada alur maupun blok kode program.',
  },
];

export const CONCEPT_MAP_BRANCHES = [
  {
    id: 'A',
    title: '1. Scratch vs Blockly',
    color: '#4f46e5',
    items: ['Antarmuka & Blok Puzzle', 'Stage, Sprite, Backdrop', 'Blockly Code View (Python/JS)'],
  },
  {
    id: 'F',
    title: '2. Logika Percabangan',
    color: '#2563eb',
    items: ['If–Do–Else Keputusan', 'Syarat Batas (> vs >=)', 'Uji Kasus KKM & Saldo'],
  },
  {
    id: 'B',
    title: '3. Literasi Numerik',
    color: '#0891b2',
    items: ['Variabel Numerik', 'Operator (+, -, ×, ÷, mod)', 'Rata-rata & Kasir'],
  },
  {
    id: 'C',
    title: '4. Modularisasi Program',
    color: '#7c3aed',
    items: ['Modul Input, Proses, Output', 'Fungsi (Return) vs Prosedur', 'My Blocks & Functions'],
  },
  {
    id: 'D',
    title: '5. Literasi Sains',
    color: '#059669',
    items: ['Simulasi Gravitasi & Gerak', 'Konversi Suhu C → F', 'Grafik & Statistik Data'],
  },
  {
    id: 'E',
    title: '6. Konverter Bilangan',
    color: '#d97706',
    items: ['Desimal (10) & Biner (2)', 'Oktal (8) & Heksadesimal (16)', 'Algoritma Sisa Bagi (mod)'],
  },
];

export const REFLECTION_PROMPTS = [
  'Apa bagian materi yang paling mudah kamu pahami?',
  'Apa bagian yang masih terasa sulit dan perlu latihan tambahan?',
  'Menurutmu, mana yang lebih menarik antara Scratch dan Blockly? Mengapa?',
  'Apa manfaat memahami variabel dan operator aritmatika dalam pemrograman?',
  'Mengapa program perlu dibuat secara modular (dipecah menjadi fungsi/prosedur)?',
  'Bagaimana pemrograman dapat membantu memahami pelajaran IPA/Sains?',
  'Mengapa sistem bilangan biner penting bagi cara kerja komputer?',
  'Kesalahan apa yang sempat kamu buat saat menyusun blok kode atau menghitung konversi?',
  'Bagaimana cara kamu menguji dan memastikan program sudah berjalan dengan benar?',
  'Proyek sederhana apa yang ingin kamu buat selanjutnya menggunakan blok visual?',
];
