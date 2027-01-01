// Data pedagogis Mode Deep Learning (Pembelajaran Mendalam):
// Misi Uji Multi-Kasus, Prediksi Output, & Refleksi Kontekstual.

export const SANDBOX_MISSIONS = {
  'bug-a-gt75': {
    id: 'mission-bug-a',
    modId: 'A',
    goal: 'Ubah operator perbandingan blok ">" menjadi ">=" sehingga nilai 74 = "Belum Lulus", 75 = "Lulus", dan 80 = "Lulus".',
    cases: [
      { label: 'nilai = 74', overrideVars: { nilai: 74 }, expectedLog: 'Belum Lulus' },
      { label: 'nilai = 75', overrideVars: { nilai: 75 }, expectedLog: 'Lulus' },
      { label: 'nilai = 80', overrideVars: { nilai: 80 }, expectedLog: 'Lulus' },
    ],
  },
  'k2-blockly-ifelse': {
    id: 'mission-k2-ifelse',
    modId: 'A',
    goal: 'Tantangan KKM Baru (80): Ubah angka batas 75 pada blok perbandingan >= menjadi 80 agar nilai 75 = "Belum Lulus", 80 = "Lulus", dan 90 = "Lulus".',
    cases: [
      { label: 'nilai = 75 → "Belum Lulus"', overrideVars: { nilai: 75 }, expectedLog: 'Belum Lulus' },
      { label: 'nilai = 80 → "Lulus"', overrideVars: { nilai: 80 }, expectedLog: 'Lulus' },
      { label: 'nilai = 90 → "Lulus"', overrideVars: { nilai: 90 }, expectedLog: 'Lulus' },
    ],
  },
  'k3b-average-blockly': {
    id: 'mission-k3-bonus',
    modId: 'B',
    goal: 'Tantangan Bonus Keaktifan (+5): Tarik blok "+" dari kategori Math lalu tambahkan +5 pada rataRata (atau sebelum print) sehingga (80, 90, 85) → 90 dan (70, 80, 90) → 85.',
    cases: [
      { label: '80, 90, 85 (+5) → 90', overrideVars: { nilai1: 80, nilai2: 90, nilai3: 85 }, expectedNumber: 90 },
      { label: '70, 80, 90 (+5) → 85', overrideVars: { nilai1: 70, nilai2: 80, nilai3: 90 }, expectedNumber: 85 },
    ],
  },
  'k4a-func-rect': {
    id: 'mission-k4-triangle',
    modId: 'C',
    goal: 'Modifikasi Fungsi menjadi Luas Segitiga: Bungkus perkalian panjang × lebar di blok return dengan operator ÷ 2 dari kategori Math sehingga hitungLuas(10, 5) → 25 dan hitungLuas(8, 6) → 24.',
    cases: [
      { label: 'hitungLuas(10, 5) → 25', testFnCall: { name: 'hitungLuas', args: [10, 5] }, expectedNumber: 25 },
      { label: 'hitungLuas(8, 6) → 24', testFnCall: { name: 'hitungLuas', args: [8, 6] }, expectedNumber: 24 },
    ],
  },
  'k5b-temp-blockly': {
    id: 'mission-k5-reamur',
    modId: 'D',
    goal: 'Konverter Skala Reamur (R = C × 4 ÷ 5): Ubah pecahan 9 ÷ 5 menjadi 4 ÷ 5 dan ubah angka + 32 menjadi + 0 di blok F agar 0°C → 0, 50°C → 40, dan 100°C → 80.',
    cases: [
      { label: 'C = 0°C → 0°R', overrideVars: { C: 0 }, expectedNumber: 0 },
      { label: 'C = 50°C → 40°R', overrideVars: { C: 50 }, expectedNumber: 40 },
      { label: 'C = 100°C → 80°R', overrideVars: { C: 100 }, expectedNumber: 80 },
    ],
  },
  'k6a-bin-blockly': {
    id: 'mission-k6-octal',
    modId: 'E',
    goal: 'Ubah Konverter Biner menjadi Oktal (Basis 8): Ganti kedua angka pembagi 2 di dalam loop while (remainder of dan round down) menjadi 8 agar 13 → "15", 64 → "100", dan 255 → "377".',
    cases: [
      { label: 'angka = 13 → "15"', overrideVars: { angka: 13 }, expectedLog: '15' },
      { label: 'angka = 64 → "100"', overrideVars: { angka: 64 }, expectedLog: '100' },
      { label: 'angka = 255 → "377"', overrideVars: { angka: 255 }, expectedLog: '377' },
    ],
  },
  'bug-b-avg-order': {
    id: 'mission-bug-b',
    modId: 'B',
    goal: 'Seret blok siap pakai "(total ÷ 3)" di bawah kanvas ke kotak nilai "rataRata" menggantikan "nilai1 + nilai2 + nilai3 ÷ 3" sehingga 80, 90, 85 menghasilkan 85.',
    cases: [
      { label: '80, 90, 85 → 85', overrideVars: { nilai1: 80, nilai2: 90, nilai3: 85 }, expectedNumber: 85 },
      { label: '70, 80, 90 → 80', overrideVars: { nilai1: 70, nilai2: 80, nilai3: 90 }, expectedNumber: 80 },
    ],
  },
  'bug-c-func-op': {
    id: 'mission-bug-c',
    modId: 'C',
    goal: 'Perbaiki operator di dalam definisi fungsi hitungLuas dari "+" menjadi "×" sehingga semua ukuran persegi panjang tepat.',
    cases: [
      { label: 'hitungLuas(10, 5) → 50', testFnCall: { name: 'hitungLuas', args: [10, 5] }, expectedNumber: 50 },
      { label: 'hitungLuas(4, 3) → 12', testFnCall: { name: 'hitungLuas', args: [4, 3] }, expectedNumber: 12 },
    ],
  },
  'bug-d-temp-ratio': {
    id: 'mission-bug-d',
    modId: 'D',
    goal: 'Tukar angka pecahan terbalik 5 ÷ 9 di kanvas menjadi 9 ÷ 5 agar 0°C → 32°F, 30°C → 86°F, dan 100°C → 212°F.',
    cases: [
      { label: 'C = 0°C → 32°F', overrideVars: { C: 0 }, expectedNumber: 32 },
      { label: 'C = 30°C → 86°F', overrideVars: { C: 30 }, expectedNumber: 86 },
      { label: 'C = 100°C → 212°F', overrideVars: { C: 100 }, expectedNumber: 212 },
    ],
  },
  'bug-e-bin-reverse': {
    id: 'mission-bug-e',
    modId: 'E',
    goal: 'Tukar kedua variabel di dalam blok join (menjadi join sisa + biner) agar angka 5 → 101, 10 → 1010, dan 13 → 1101.',
    cases: [
      { label: 'angka = 5 → "101"', overrideVars: { angka: 5 }, expectedLog: '101' },
      { label: 'angka = 10 → "1010"', overrideVars: { angka: 10 }, expectedLog: '1010' },
      { label: 'angka = 13 → "1101"', overrideVars: { angka: 13 }, expectedLog: '1101' },
    ],
  },
};

export const PREDICT_CHALLENGES = {
  'k1-blockly-hello': {
    prompt: 'Jika blok `set pesan to "Halo!"` diganti menjadi `"Informatika"`, apa keluaran saat `print pesan` dijalankan?',
    choices: ['Halo!', 'Informatika', 'pesan'],
    correctIdx: 1,
    explain: 'Variabel `pesan` menyimpan teks terbaru ("Informatika"), sehingga blok `print` mencetak isinya.',
  },
  'k2-blockly-ifelse': {
    prompt: 'Jika blok pertama `nilai` diganti menjadi tepat `75` lalu dijalankan, apakah yang tercetak?',
    choices: ['Lulus', 'Belum Lulus', '75'],
    correctIdx: 0,
    explain: 'Syarat blok kuning memakai >=, jadi nilai 75 pas batas tetap masuk ke cabang DO dan mencetak "Lulus".',
  },
  'k3b-average-blockly': {
    prompt: 'Untuk nilai 80, 90, 85, berapakah nilai akhir `total` sebelum dibagi 3?',
    choices: ['198.33', '255', '85'],
    correctIdx: 1,
    explain: '80 + 90 + 85 dijumlahkan dulu ke `total = 255`, baru dibagi 3 menjadi `rataRata = 85`.',
  },
  'k4a-func-rect': {
    prompt: 'Jika pemanggilan fungsi `hitungLuas` diubah argumennya menjadi `(8, 5)`, angka apakah yang disimpan di `hasil`?',
    choices: ['13', '40', '26'],
    correctIdx: 1,
    explain: 'Parameter `panjang=8` dan `lebar=5` dikalikan di dalam fungsi (8 × 5) lalu dikembalikan sebagai 40.',
  },
  'k5b-temp-blockly': {
    prompt: 'Untuk input `C = 30`, berapakah hasil sementara `30 × (9 ÷ 5)` sebelum ditambah 32?',
    choices: ['54', '62', '86'],
    correctIdx: 0,
    explain: '30 × 9 ÷ 5 = 54, lalu ditambah 32 sehingga hasil akhirnya 86°F.',
  },
  'k6a-bin-blockly': {
    prompt: 'Pada putaran PERTAMA loop untuk `angka = 13`, nilai `sisa` dan `angka` sesudah dibagi 2 adalah...',
    choices: ['sisa = 1, angka = 6', 'sisa = 0, angka = 6', 'sisa = 1, angka = 13'],
    correctIdx: 0,
    explain: '13 mod 2 = 1 (sisa masuk bit satuan kanan), dan floor(13 ÷ 2) menimpa `angka` menjadi 6.',
  },
};

export const DEEP_REFLECTIONS = {
  A: 'Kapan kamu bakal pilih Scratch dan kapan pilih Google Blockly untuk proyekmu?',
  F: 'Sebutkan 1 contoh aturan syarat `Jika ... Maka ... Jika Tidak ...` di aplikasi, QRIS, atau game!',
  B: 'Pernah lihat pembagian tim/kelompok menyisakan cadangan (`mod`), atau salah hitung karena lupa kurung?',
  C: 'Di aplikasi/game favoritmu, mana fitur yang seperti Fungsi (menghasilkan angka) dan mana Prosedur (aksi pop-up/suara)?',
  D: 'Selain suhu HP/cuaca dan pantulan bola game, fenomena sains apa lagi yang seru disimulasikan di layar?',
  E: 'Pernah melihat kode warna `#...` (Heksadesimal) saat edit profil/desain, atau tahu kenapa chip HP pakai biner 0 & 1?',
};

export const QUICK_REFLECTION_CHIPS = {
  A: [
    'Scratch buat bikin animasi/game pakai Sprite & Sound; Blockly buat belajar logika yang langsung jadi kode Python.',
    'Kalau proyek perlu panggung Stage, kostum, & suara pakai Scratch; kalau mau salin kode teks pakai Blockly.',
  ],
  F: [
    'Promo gratis ongkir: jika belanja >= Rp 30.000 maka ongkir Rp 0, jika tidak bayar normal.',
    'Bayar QRIS kantin: jika saldo >= harga maka transaksi berhasil, jika tidak muncul saldo kurang.',
    'Syarat rank mabar: jika poin >= 100 maka naik tier, jika tidak tetap di tier sekarang.',
  ],
  B: [
    'Bagi squad mabar isi 5 orang dari 17 pemain: dapat 3 tim penuh dan mod sisa 2 pemain cadangan.',
    'Hitung rata-rata K/DA & nilai rapor: wajib jumlahkan total dulu sebelum dibagi banyak data.',
  ],
  C: [
    'Fungsi: hitungDiskon(harga) mengembalikan angka rupiah; Prosedur: popUpNotif() cuma tampilkan bunyi & pesan.',
    'Dalam game: hitungDamage() mengembalikan angka pengurang HP, mainkanSuaraLedakan() hanya memutar efek audio.',
  ],
  D: [
    'Cek suhu overheat HP atau info cuaca aplikasi luar negeri yang masih pakai Fahrenheit.',
    'Fisika lompatan karakter & pantulan bola game pakai perhitungan gravitasi per frame.',
  ],
  E: [
    'Kode warna Heksadesimal seperti #4F46E5 atau #FF5733 dipakai untuk pilih warna teks & desain UI.',
    'Prosesor HP bekerja memakai jutaan sakelar listrik ON (1) dan OFF (0) dalam sistem biner.',
  ],
};
