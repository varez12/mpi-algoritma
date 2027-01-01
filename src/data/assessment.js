export const KKTP_THRESHOLD = 75;

export const QUIZ_10_QUESTIONS = [
  {
    id: 1,
    topic: 'Materi 1 · Scratch',
    q: 'Elemen karakter visual pada Scratch yang dapat digerakkan, diubah kostumnya, dan diberi blok perintah disebut...',
    opts: ['Backdrop', 'Sprite', 'Stage', 'Blocks Palette'],
    ans: 1,
    trapAlert: 'Awas Jebakan Istilah Layar Scratch!',
    trapReasons: {
      0: 'Backdrop adalah gambar latar belakang (wallpaper) di panggung, bukan objek karakter yang bisa bergerak.',
      2: 'Stage adalah panggung/area layar tempat karakter beraksi, bukan karakternya itu sendiri.',
      3: 'Blocks Palette adalah gudang pilihan blok perintah di sisi kiri, bukan karakter visual.',
    },
    explain: 'Sprite adalah objek/karakter yang diprogram di Scratch, sedangkan Stage adalah panggungnya dan Backdrop adalah gambar latarnya.',
  },
  {
    id: 2,
    topic: 'Materi 1 · Blockly',
    q: 'Keunggulan utama Google Blockly dibandingkan Scratch dalam menjembatani pembelajaran menuju pemrograman profesional adalah...',
    opts: [
      'Menyediakan editor karakter animasi 3D otomatis',
      'Dapat menerjemahkan susunan blok menjadi kode teks Python atau JavaScript secara langsung',
      'Menghilangkan kebutuhan variabel dan operator logika',
      'Hanya berjalan dengan mengetik baris kode secara manual',
    ],
    ans: 1,
    trapAlert: 'Awas Tertukar Fokus Scratch vs Blockly!',
    trapReasons: {
      0: 'Pengolahan sprite/kostum grafis justru kekuatan utama Scratch (2D), sedangkan Blockly tidak memiliki editor animasi bawaan.',
      2: 'Blockly tetap penuh menggunakan variabel (Variables) dan logika (Logic), tidak menghilangkannya.',
      3: 'Blockly tetap berbasis blok puzzle visual agar bebas salah ketik sintaks, hanya saja bisa menampilkan versi kode teksnya.',
    },
    explain: 'Blockly menyediakan Code View untuk melihat terjemahan kode teks (Python, JavaScript) dari susunan blok visual.',
  },
  {
    id: 3,
    topic: 'Materi 2 · Percabangan',
    q: 'Perhatikan blok Blockly di bawah ini yang memakai syarat nilai >= 75. Jika nilai diubah menjadi tepat 75, teks apakah yang dicetak?',
    blockSnapId: 'k2-blockly-ifelse',
    opts: ['Lulus', 'Belum Lulus', '75', 'Tidak mencetak apa pun'],
    ans: 0,
    trapAlert: 'Awas Jebakan ">" vs ">=" di Angka Batas!',
    trapReasons: {
      1: 'Angka 75 hanya gagal bila syaratnya ">" (harus lebih besar dari 75). Karena di blok tertulis ">=" (lebih besar ATAU sama dengan), angka tepat 75 bernilai benar!',
      2: 'Blok print mencetak string teks di cabang IF ("Lulus"), bukan isi angka variabel nilai.',
      3: 'Struktur If–Else selalu mengeksekusi salah satu blok print pada DO atau ELSE.',
    },
    explain: 'Operator perbandingan memakai >= (lebih besar atau sama dengan). Karena 75 >= 75 bernilai benar (true), cabang IF mencetak "Lulus".',
  },
  {
    id: 4,
    topic: 'Materi 3 · Literasi Numerik',
    q: 'Jika program mengeksekusi operasi modulus (17 mod 5), berapakah nilai sisa bagi yang dihasilkan?',
    opts: ['3', '2', '5', '12'],
    ans: 1,
    trapAlert: 'Awas Tertukar Hasil Bagi Bulat dengan Sisa Bagi!',
    trapReasons: {
      0: 'Angka 3 adalah HASIL BAGI bulat (berapa kelompok utuh dari 5 yang muat di 17: 5 × 3 = 15), bukan sisanya!',
      2: '5 adalah angka pembagi (divisor), sedangkan mod menanyakan sisa di luar kelipatan 5.',
      3: '12 berasal dari pengurangan biasa 17 − 5, padahal pembagian berulang mengurangi kelipatan 5 sampai maksimal (17 − 15 = 2).',
    },
    explain: 'Operator mod mengambil sisa pembagian bilangan bulat: 17 dibagi 5 sama dengan 3 dengan sisa 2.',
  },
  {
    id: 5,
    topic: 'Materi 3 · Rata-Rata',
    q: 'Diketahui nilai1 = 80, nilai2 = 90, nilai3 = 85. Manakah langkah paling tepat untuk menghitung rata-rata nilai dalam program?',
    opts: [
      'rataRata = nilai1 + nilai2 + nilai3 ÷ 3',
      'total = nilai1 + nilai2 + nilai3, lalu rataRata = total ÷ 3',
      'total = nilai1 × nilai2 × nilai3 ÷ 3',
      'rataRata = (nilai1 + nilai2) ÷ 3',
    ],
    ans: 1,
    trapAlert: 'Awas Jebakan Prioritas Operator (KABATAKU)!',
    trapReasons: {
      0: 'Tanpa tanda kurung atau variabel total, pembagian ÷ 3 hanya mengenai nilai3 (85 ÷ 3), menghasilkan angka aneh 198,33!',
      2: 'Rata-rata harus MENJUMLAHKAN seluruh data, bukan mengalikannya.',
      3: 'nilai3 tertinggal di luar perhitungan padahal pembaginya 3.',
    },
    explain: 'Menjumlahkan seluruh nilai ke dalam variabel total lebih dulu mencegah pembagian hanya mengenai suku terakhir.',
  },
  {
    id: 6,
    topic: 'Materi 4 · Modularisasi',
    q: 'Perbedaan utama antara Fungsi (Function) dan Prosedur (Procedure) dalam pemrograman modular adalah...',
    opts: [
      'Fungsi mengembalikan nilai hasil (return), sedangkan Prosedur menjalankan tugas tanpa mengembalikan nilai',
      'Fungsi tidak boleh memiliki parameter, sedangkan Prosedur wajib punya parameter',
      'Prosedur hanya dipakai di Python, sedangkan Fungsi hanya di Scratch',
      'Fungsi membuat program tidak bisa dipakai ulang',
    ],
    ans: 0,
    trapAlert: 'Awas Tertukar Pengertian Return vs Aksi!',
    trapReasons: {
      1: 'Baik Fungsi maupun Prosedur sama-sama boleh memiliki atau tidak memiliki parameter; pembeda utamanya adalah nilai kembali (return).',
      2: 'Konsep Fungsi dan Prosedur berlaku lintas bahasa, termasuk di Blockly (Functions) dan Scratch (My Blocks).',
      3: 'Justru fungsi dibuat agar rumus atau logika yang sama dapat dipakai berulang (reusable).',
    },
    explain: 'Fungsi menghasilkan nilai kembali (return value) untuk dipakai dalam perhitungan, sedangkan prosedur hanya menjalankan instruksi.',
  },
  {
    id: 7,
    topic: 'Materi 4 · Fungsi Luas',
    q: 'Amati blok fungsi hitungLuas(panjang, lebar) di bawah ini. Berapakah keluaran yang dicetak jika dipanggil dengan argumen (10, 5)?',
    blockSnapId: 'k4a-func-rect',
    opts: ['15', '2', '50', '5'],
    ans: 2,
    trapAlert: 'Periksa Operator di Dalam Definisi Fungsi!',
    trapReasons: {
      0: '15 terjadi jika argumen dijumlahkan (10 + 5), padahal di dalam blok fungsi tertulis operasi perkalian (×).',
      1: '2 adalah hasil pembagian 10 ÷ 5, bukan perkalian luas.',
      3: '5 adalah hasil pengurangan 10 − 5 (atau nilai argumen kedua saja).',
    },
    explain: 'Fungsi mengalikan panjang × lebar (10 × 5 = 50), menyimpannya ke hasil, lalu mencetak 50.',
  },
  {
    id: 8,
    topic: 'Materi 5 · Literasi Sains',
    q: 'Dalam simulasi konversi suhu memakai rumus F = (C × 9 ÷ 5) + 32, berapakah nilai F untuk suhu C = 30°C?',
    opts: ['62°F', '54°F', '86°F', '90°F'],
    ans: 2,
    trapAlert: 'Awas Lupa + 32 atau Salah Mengalikan 9/5!',
    trapReasons: {
      0: 'Kamu hanya menjumlahkan 30 + 32 = 62 tanpa mengalikan dengan pecahan skala 9 ÷ 5 terlebih dulu.',
      1: '54 baru hasil dari (30 × 9 ÷ 5) sebelum ditambah konstanta + 32!',
      3: 'Cek ulang hitungan 30 × 9 = 270; 270 ÷ 5 = 54, sehingga 54 + 32 = 86 (bukan 90).',
    },
    explain: '(30 × 9 ÷ 5) + 32 = 54 + 32 = 86°F.',
  },
  {
    id: 9,
    topic: 'Materi 4 · Fungsi Persegi',
    q: 'Perhatikan definisi fungsi hitungLuasPersegi(sisi) di bawah ini. Jika argumen pada blok panggil diganti menjadi 6, nilai berapakah yang dicetak?',
    blockSnapId: 'k4b-func-square',
    opts: ['12', '16', '24', '36'],
    ans: 3,
    trapAlert: 'Awas Tertukar Luas (sisi × sisi) vs Keliling (4 × sisi)!',
    trapReasons: {
      0: '12 adalah hasil 6 × 2 (penjumlahan sisi + sisi), bukan sisi × sisi.',
      1: '16 adalah hasil saat argumen lama masih bernilai 4 (4 × 4), belum diperbarui menjadi 6.',
      2: '24 adalah KELILING persegi (4 × 6), padahal isi blok fungsi menghitung sisi × sisi.',
    },
    explain: 'Fungsi menghitung sisi × sisi. Jika argumen diganti menjadi 6, hasilnya adalah 6 × 6 = 36.',
  },
  {
    id: 10,
    topic: 'Materi 6 · Sistem Bilangan',
    q: 'Mengapa komputer bekerja dengan sistem bilangan biner (basis 2: 0 dan 1), dan berapakah bentuk biner dari desimal 22?',
    opts: [
      'Karena transistor bekerja dalam 2 kondisi (ON/OFF); 22₁₀ = 10110₂',
      'Karena manusia lebih mudah menghafal 0 dan 1; 22₁₀ = 11010₂',
      'Karena biner memakai huruf A–F; 22₁₀ = 10101₂',
      'Karena basis 2 hanya untuk angka genap; 22₁₀ = 10011₂',
    ],
    ans: 0,
    trapAlert: 'Awas Salah Menjumlahkan Bobot 16·8·4·2·1!',
    trapReasons: {
      1: 'Cek bobot 11010₂ = 16 + 8 + 0 + 2 + 0 = 26 (kelebihan 4 dari 22). Selain itu, manusia justru lebih akrab dengan desimal, bukan biner.',
      2: 'Huruf A–F dipakai oleh Heksadesimal (basis 16), dan 10101₂ = 16 + 4 + 1 = 21 (ganjil).',
      3: 'Biner mewakili semua bilangan (termasuk ganjil dengan bit satuan 1 di paling kanan). 10011₂ = 16 + 2 + 1 = 19.',
    },
    explain: 'Transistor memiliki dua kondisi listrik (ON = 1, OFF = 0). 22 = 16 + 4 + 2 = 10110₂.',
  },
];

export const PG_QUESTIONS = [
  {
    id: 1,
    q: 'Platform pemrograman visual yang dikembangkan oleh MIT dan berfokus pada pembuatan game/animasi interaktif adalah...',
    opts: ['Python', 'Blockly', 'Scratch', 'C++'],
    ans: 2,
    explain: 'Scratch dikembangkan oleh MIT Media Lab dan dirancang untuk animasi, cerita interaktif, dan gim visual.',
  },
  {
    id: 2,
    q: 'Elemen karakter visual pada Scratch yang dapat digerakkan dan diberi perintah disebut...',
    opts: ['Backdrop', 'Sprite', 'Stage', 'Script'],
    ans: 1,
    explain: 'Sprite adalah objek/karakter visual yang menerima blok instruksi di Scratch.',
  },
  {
    id: 3,
    q: 'Basis pada sistem bilangan biner adalah...',
    opts: ['2', '8', '10', '16'],
    ans: 0,
    explain: 'Biner menggunakan 2 simbol digit saja (0 dan 1), sehingga disebut sistem basis 2.',
  },
  {
    id: 4,
    q: "Huruf 'C' dalam sistem bilangan heksadesimal mewakili angka desimal...",
    opts: ['10', '11', '12', '13'],
    ans: 2,
    explain: 'Pada heksadesimal, A = 10, B = 11, C = 12, D = 13, E = 14, dan F = 15.',
  },
  {
    id: 5,
    q: 'Keunggulan utama dari Google Blockly dibandingkan Scratch adalah...',
    opts: [
      'Memiliki banyak pilihan karakter animasi lucu',
      'Dapat menampilkan terjemahan kode ke bahasa pemrograman teks',
      'Tidak memerlukan logika pemrograman',
      'Khusus dibuat untuk merancang desain grafis 3D',
    ],
    ans: 1,
    explain: 'Blockly menyediakan fitur Code View untuk melihat padanan teks Python, JavaScript, dan bahasa teks lainnya.',
  },
  {
    id: 6,
    q: 'Apa fungsi dari teknik modularisasi dalam pemrograman?',
    opts: [
      'Memperbesar ukuran file program',
      'Memecah program menjadi sub-program yang lebih kecil dan fokus',
      'Menghapus semua bug secara otomatis',
      'Mengubah tampilan program menjadi warna-warni',
    ],
    ans: 1,
    explain: 'Modularisasi membagi kode besar ke modul/fungsi kecil sehingga mudah dirawat dan dipakai ulang.',
  },
  {
    id: 7,
    q: 'Jika sebuah program memerlukan perintah "bergerak 10 langkah" sebanyak 5 kali di tempat berbeda, cara paling efisien sesuai konsep modularisasi adalah...',
    opts: [
      'Menulis perintah bergerak 10 langkah sebanyak 50 kali',
      'Membuat fungsi khusus lalu memanggil fungsi tersebut saat dibutuhkan',
      'Duplikasi seluruh kode program berulang kali',
      'Mengubah sprite menjadi lebih banyak',
    ],
    ans: 1,
    explain: 'Membungkus perintah ke dalam fungsi (My Block/Procedure) memungkinkan pemanggilan ulang tanpa duplikasi kode.',
  },
  {
    id: 8,
    q: 'Mengapa komputer menggunakan sistem bilangan biner untuk memproses data?',
    opts: [
      'Karena angka biner lebih mudah dihafal manusia',
      'Karena komponen fisik transistor komputer hanya memiliki 2 kondisi (ON/OFF)',
      'Karena angka desimal terlalu sedikit',
      'Karena angka biner diciptakan oleh penemu komputer pertama',
    ],
    ans: 1,
    explain: 'Transistor bekerja dalam dua keadaan listrik (ON = 1 dan OFF = 0), tepat sesuai sistem biner.',
  },
  {
    id: 9,
    q: 'Hasil konversi bilangan desimal 22 ke dalam bilangan biner adalah...',
    opts: ['10101', '10110', '11001', '11100'],
    ans: 1,
    explain: '22 = 16 + 4 + 2 = 10110₂ (22÷2=11 s0, 11÷2=5 s1, 5÷2=2 s1, 2÷2=1 s0, 1÷2=0 s1).',
  },
  {
    id: 10,
    q: 'Dalam simulasi sains visual, pemrograman sering dimanfaatkan untuk memodelkan fenomena alam. Contoh penerapan literasi sains yang memanfaatkan pengolahan data numerik dalam program adalah...',
    opts: [
      'Mengubah warna background secara acak tanpa aturan perhitungan',
      'Menghitung rata-rata suhu harian dan mengonversinya dari skala Celsius ke Fahrenheit secara otomatis',
      'Mengubah nama sprite dari kucing menjadi anjing',
      'Menghapus blok perintah yang tidak terpakai di trash bin',
    ],
    ans: 1,
    explain: 'Pengolahan data suhu rata-rata dan konversi Celsius ke Fahrenheit menggabungkan literasi sains dan numerik.',
  },
  {
    id: 11,
    q: 'Hasil konversi bilangan biner 11011 ke bilangan desimal adalah...',
    opts: ['27', '25', '23', '19'],
    ans: 0,
    explain: '1×16 + 1×8 + 0×4 + 1×2 + 1×1 = 27.',
  },
  {
    id: 12,
    q: 'Nilai heksadesimal 1F jika diubah ke bilangan desimal bernilai...',
    opts: ['30', '31', '32', '15'],
    ans: 1,
    explain: '1F₁₆ = (1 × 16) + (15 × 1) = 16 + 15 = 31.',
  },
  {
    id: 13,
    q: 'Diberikan blok algoritma di bawah ini. Jika siswa mendapat nilai 75, maka keluaran program adalah...',
    blockSnapId: 'k7-pg13',
    opts: ['Lulus', 'Remidi', 'Error', 'Tidak ada keluaran'],
    ans: 1,
    explain: 'Syaratnya memakai operator ">" (lebih besar dari, bukan ">="). Karena 75 > 75 bernilai salah, cabang Else ("Remidi") yang dijalankan.',
  },
  {
    id: 14,
    q: 'Perhatikan blok algoritma perulangan berikut. Berapakah nilai Total yang dicetak di akhir program?',
    blockSnapId: 'k7-pg14',
    opts: ['3', '5', '6', '9'],
    ans: 2,
    explain: 'Iterasi i = 1, 2, 3 menghasilkan Total = 0 + 1 + 2 + 3 = 6.',
  },
  {
    id: 15,
    q: 'Mengapa pembuatan simulasi sains (seperti menguji kecepatan kendaraan) lebih efektif menggunakan pemrograman modular?',
    opts: [
      'Karena simulasi tidak memerlukan logika matematika',
      'Karena variabel rumus sains (seperti kecepatan & jarak) dapat diisolasi ke dalam fungsi tersendiri tanpa mengganggu tampilan UI',
      'Karena modularisasi membuat simulasi berjalan tanpa membutuhkan listrik',
      'Karena grafik visual simulasi otomatis terbentuk tanpa dibuat',
    ],
    ans: 1,
    explain: 'Isolasi rumus ke modul fungsi membuat perhitungan fisika rapi, akurat, dan terpisah dari kontrol tampilan.',
  },
  {
    id: 16,
    q: 'Sebuah pesan terenkripsi dikirim dalam kode biner 1010 dan 0101. Jika kedua kode diubah ke desimal lalu dijumlahkan, hasil akhirnya adalah...',
    opts: ['10', '12', '15', '20'],
    ans: 2,
    explain: '1010₂ = 10 dan 0101₂ = 5. Maka 10 + 5 = 15.',
  },
  {
    id: 17,
    q: 'Andi mengetikkan kode yang sama berulang kali sepanjang 100 baris. Budi menggunakan Custom Block (Function) sehingga kodenya hanya 30 baris. Dampak metode Budi dibanding Andi adalah...',
    opts: [
      'Program Budi lebih lambat dijalankan',
      'Program Budi lebih mudah diperbaiki dan dirawat (maintainable)',
      'Program Budi membutuhkan memori komputer yang jauh lebih besar',
      'Program Andi lebih disukai programmer profesional',
    ],
    ans: 1,
    explain: 'Modularisasi mengurangi duplikasi kode sehingga program jauh lebih ringkas dan mudah dirawat.',
  },
  {
    id: 18,
    q: 'Simbol heksadesimal yang menyatakan nilai desimal 14 adalah...',
    opts: ['C', 'D', 'E', 'F'],
    ans: 2,
    explain: 'A=10, B=11, C=12, D=13, E=14, F=15.',
  },
  {
    id: 19,
    q: 'Konsep literasi sains yang dapat diimplementasikan dalam Scratch adalah...',
    opts: [
      'Menghitung luas persegi panjang',
      'Memperagakan efek gravitasi bumi pada benda jatuh',
      'Mengonversi angka desimal ke heksadesimal',
      'Membuat fungsi perhitungan diskon belanja',
    ],
    ans: 1,
    explain: 'Simulasi benda jatuh karena gravitasi memodelkan fenomena fisika secara visual.',
  },
  {
    id: 20,
    q: 'Angka berbasis 8 disebut juga dengan sistem bilangan...',
    opts: ['Biner', 'Desimal', 'Oktal', 'Heksadesimal'],
    ans: 2,
    explain: 'Oktal adalah sistem bilangan basis 8 (digit 0 sampai 7).',
  },
];

export const PGK_QUESTIONS = [
  {
    id: 1,
    q: 'Sebuah tim pengembang ingin membuat media pembelajaran interaktif siswa SD yang berfokus pada animasi cerita interaktif, efek suara, dan karakter visual (sprite) menarik. Pilih dua (2) pernyataan paling tepat tentang platform yang dipilih:',
    opts: [
      'Scratch lebih tepat digunakan karena memiliki fitur Stage, Sprite, Costume, dan Sound yang kaya.',
      'Blockly lebih unggul untuk proyek ini karena antarmukanya berbasis teks murni.',
      'Scratch sangat cocok untuk mengembangkan kreativitas visual dan animasi interaktif.',
      'Blockly dipilih karena otomatis mematikan semua fungsi multimedia visual.',
    ],
    ans: [0, 2],
    explain: 'Scratch unggul pada animasi cerita, sprite, kostum, dan suara untuk media interaktif anak.',
  },
  {
    id: 2,
    q: 'Analisislah alur logika blok Scratch berikut! Pilih dua (2) dampak yang paling tepat saat sprite menyentuh bintang:',
    blockSnapId: 'k7-pgk2',
    opts: [
      'Nilai variabel skor akan bertambah 5 poin setiap kali terjadi sentuhan.',
      'Sprite bintang akan secara otomatis terhapus dari panggung (stage).',
      'Sprite akan berpindah ke lokasi koordinat (x, y) baru secara acak setelah tersentuh.',
      'Variabel skor akan kembali diatur ke nilai 0 setiap kali menyentuh bintang.',
    ],
    ans: [0, 2],
    explain: 'Di dalam if touching bintang: blok "change skor by 5" menambah 5 poin, lalu "go to x: pick random..." memindahkannya secara acak.',
  },
  {
    id: 3,
    q: 'Seorang pemrogram pemula ingin memahami transisi dari blok visual ke bahasa teks (Python/JavaScript) memakai Blockly. Pilih dua (2) alasan mengapa Blockly sangat efektif:',
    opts: [
      'Blockly menyediakan fitur Code View untuk melihat ekivalensi kode teks secara langsung.',
      'Struktur blok pada Blockly dirancang lebih dekat dengan struktur logika bahasa pemrograman teks.',
      'Blockly tidak memerlukan logika pengondisian atau perulangan.',
      'Blockly hanya bisa memproses gambar tanpa variabel.',
    ],
    ans: [0, 1],
    explain: 'Blockly menjembatani blok puzzle ke sintaks Python/JS lewat panel Code View dan struktur kontrol formal.',
  },
  {
    id: 4,
    q: 'Dalam gim kasir, pembeli mendapat diskon 20% jika belanja > Rp150.000. Pilih dua (2) ekspresi yang benar untuk menghitung totalBayar saat diskon berlaku:',
    opts: [
      'totalBayar = totalAwal - (totalAwal * 0.20)',
      'totalBayar = totalAwal * 0.80',
      'totalBayar = totalAwal - 20',
      'totalBayar = totalAwal / 0.20',
    ],
    ans: [0, 1],
    explain: 'Diskon 20% berarti membayar 80% (0.80 × totalAwal) atau dikurangi 0.20 × totalAwal.',
  },
  {
    id: 5,
    q: 'Diketahui nilai1 = 70, nilai2 = 80, nilai3 = 90 dengan variabel total dan rataRata. Pilih dua (2) langkah algoritma yang presisi:',
    opts: [
      'Menghitung rataRata dengan rumus: rataRata = nilai1 + nilai2 + nilai3 / 3',
      'Menghitung rataRata dengan rumus: rataRata = total / 3',
      'Menghitung total dengan rumus: total = nilai1 + nilai2 + nilai3',
      'Menghitung total dengan rumus: total = (nilai1 * nilai2 * nilai3) / 3',
    ],
    ans: [1, 2],
    explain: 'Tanpa tanda kurung, nilai1 + nilai2 + nilai3 / 3 hanya membagi nilai3 saja; hitung total lebih dulu lalu total / 3.',
  },
  {
    id: 6,
    q: 'Tim pengembang menerapkan Modularisasi Program. Pilih dua (2) keuntungan utama yang langsung diperoleh:',
    opts: [
      'Memudahkan pencarian dan perbaikan kesalahan (debugging) pada bagian kode tertentu.',
      'Memungkinkan modul/fungsi digunakan kembali (reusable) di bagian lain.',
      'Menghilangkan kebutuhan variabel numerik dan operasi aritmatika.',
      'Mengubah program blok secara otomatis menjadi perangkat keras fisik.',
    ],
    ans: [0, 1],
    explain: 'Modularisasi meningkatkan keterbacaan, memudahkan debugging, serta membuat modul dapat dipakai ulang.',
  },
  {
    id: 7,
    q: 'Modul 1: hitungLuasSintetis(panjang, lebar) mengembalikan hasil perkalian. Modul 2: tampilkanMenuUtama() mencetak menu tanpa mengembalikan nilai. Pilih dua (2) pernyataan benar:',
    opts: [
      'Kedua modul dikategorikan sebagai Variabel Numerik.',
      'Modul 2 dikategorikan sebagai Prosedur karena menjalankan instruksi tanpa mengembalikan nilai.',
      'Modul 1 adalah Prosedur dan Modul 2 adalah Fungsi.',
      'Modul 1 dikategorikan sebagai Fungsi karena menghasilkan/mengembalikan suatu nilai.',
    ],
    ans: [1, 3],
    explain: 'Fungsi mengembalikan nilai (return), sedangkan Prosedur menjalankan aksi tanpa return value.',
  },
  {
    id: 8,
    q: 'Simulasi termometer menggunakan rumus F = (C × 9/5) + 32. Untuk input C = 30°C, pilih dua (2) pernyataan analisis yang tepat:',
    opts: [
      'Hasil perhitungan perkalian awal (30 × 9 / 5) adalah 54.',
      'Nilai akhir F yang ditampilkan adalah 86°F.',
      'Nilai akhir F yang ditampilkan adalah 62°F.',
      'Konversi ini merupakan pengolahan data biner murni.',
    ],
    ans: [0, 1],
    explain: '(30 × 9 / 5) = 54, lalu 54 + 32 = 86°F.',
  },
  {
    id: 9,
    q: 'Analisis konversi desimal 25₁₀ ke biner dan heksadesimal. Pilih dua (2) hasil yang benar:',
    opts: [
      'Bentuk biner dari 25₁₀ adalah 11001₂.',
      'Bentuk heksadesimal dari 25₁₀ adalah 19₁₆.',
      'Bentuk biner dari 25₁₀ adalah 10101₂.',
      'Bentuk heksadesimal dari 25₁₀ adalah 1F₁₆.',
    ],
    ans: [0, 1],
    explain: '25 = 16 + 8 + 1 = 11001₂, dan 25 = (1 × 16) + 9 = 19₁₆.',
  },
  {
    id: 10,
    q: 'Komputer menerima data biner 1010₂ dan 0110₂ dari dua sensor. Pilih dua (2) pernyataan analisis yang tepat:',
    opts: [
      'Nilai desimal dari data biner 1010₂ adalah 12.',
      'Nilai desimal dari data biner 0110₂ adalah 6.',
      'Nilai desimal dari data biner 1010₂ adalah 10.',
      'Jumlah total kedua data biner dalam desimal adalah 20.',
    ],
    ans: [1, 2],
    explain: '1010₂ = 8 + 2 = 10, dan 0110₂ = 4 + 2 = 6 (jumlah keduanya 16).',
  },
];

export const MATCHING_ITEMS = [
  { id: 1, prompt: 'Platform blok visual yang dikembangkan Google', ansKey: 'E' },
  { id: 2, prompt: 'Objek karakter dalam Scratch yang dapat diberi instruksi', ansKey: 'D' },
  { id: 3, prompt: 'Memecah program rumit menjadi bagian fungsi yang kecil', ansKey: 'A' },
  { id: 4, prompt: 'Sistem bilangan yang berbasis 2', ansKey: 'F' },
  { id: 5, prompt: 'Nilai biner dari bilangan desimal 15', ansKey: 'C' },
  { id: 6, prompt: 'Huruf heksadesimal yang merepresentasikan angka 10', ansKey: 'G' },
  { id: 7, prompt: 'Sistem bilangan berbasis 10 yang kita gunakan sehari-hari', ansKey: 'B' },
  { id: 8, prompt: 'Penggunaan koding untuk simulasi hukum fisika/biologi', ansKey: 'I' },
  { id: 9, prompt: 'Operasi matematika untuk mendapatkan sisa hasil bagi', ansKey: 'H' },
  { id: 10, prompt: 'Arena/latar tempat sprite beraksi pada Scratch', ansKey: 'J' },
];

export const MATCHING_OPTIONS = [
  { key: 'A', label: 'Modularisasi' },
  { key: 'B', label: 'Desimal' },
  { key: 'C', label: '1111' },
  { key: 'D', label: 'Sprite' },
  { key: 'E', label: 'Blockly' },
  { key: 'F', label: 'Biner' },
  { key: 'G', label: 'A' },
  { key: 'H', label: 'Modulus' },
  { key: 'I', label: 'Literasi Sains' },
  { key: 'J', label: 'Stage' },
];

export const ISIAN_QUESTIONS = [
  {
    id: 1,
    q: 'Bahasa pemrograman visual berbasis blok puzzle diciptakan agar pemula terhindar dari kesalahan penulisan yang disebut...',
    accept: ['syntax error', 'kesalahan sintaks', 'error sintaks', 'sintaks'],
    displayAns: 'syntax error',
  },
  {
    id: 2,
    q: 'Karakter utama berupa kucing oranye yang menjadi maskot bawaan Scratch disebut...',
    accept: ['scratch cat', 'kucing scratch', 'sprite cat', 'cat', 'sprite kucing'],
    displayAns: 'Scratch Cat (Sprite bawaan)',
  },
  {
    id: 3,
    q: 'Hasil konversi bilangan desimal 10 ke sistem biner adalah...',
    accept: ['1010'],
    displayAns: '1010',
  },
  {
    id: 4,
    q: 'Pada sistem heksadesimal, angka 15 disimbolkan dengan huruf...',
    accept: ['f'],
    displayAns: 'F',
  },
  {
    id: 5,
    q: 'Sub-program khusus di Scratch yang kita buat sendiri menggunakan menu "Make a Block" adalah bentuk penerapan dari...',
    accept: ['modularisasi', 'fungsi', 'prosedur', 'my blocks', 'sub-program', 'subprogram'],
    displayAns: 'Modularisasi (Fungsi / Prosedur)',
  },
  {
    id: 6,
    q: 'Nilai desimal dari bilangan biner 100 adalah...',
    accept: ['4'],
    displayAns: '4',
  },
  {
    id: 7,
    q: 'Platform pemrograman visual yang paling cocok digunakan jika kita ingin melihat bentuk kode Python secara langsung adalah...',
    accept: ['blockly', 'google blockly'],
    displayAns: 'Blockly',
  },
  {
    id: 8,
    q: 'Proses mencari dan membenarkan kesalahan/error pada kode program disebut...',
    accept: ['debugging', 'debug'],
    displayAns: 'Debugging',
  },
  {
    id: 9,
    q: 'Sistem bilangan yang menggunakan angka 0 sampai 7 disebut sistem bilangan...',
    accept: ['oktal', 'octal', 'basis 8'],
    displayAns: 'Oktal',
  },
  {
    id: 10,
    q: 'Pembuatan simulasi perhitungan nilai rata-rata ujian siswa dalam program merupakan contoh penerapan literasi...',
    accept: ['numerik', 'literasi numerik'],
    displayAns: 'Numerik',
  },
];

export const URAIAN_QUESTIONS = [
  {
    id: 1,
    q: 'Jelaskan perbedaan mendasar antara Scratch dan Blockly, serta berikan rekomendasi kapan memilih Scratch dan kapan memilih Blockly!',
    rubric:
      'Scratch berfokus pada kreativitas visual, sprite, kostum, suara, dan gim/cerita interaktif untuk pemula. Blockly berfokus pada logika terstruktur dan dapat mengekspor blok ke kode teks Python/JavaScript sehingga cocok untuk transisi ke pemrograman teks dan simulasi komputasi.',
  },
  {
    id: 2,
    q: 'Buatlah algoritma singkat dalam bentuk teks untuk menghitung luas lingkaran jika jari-jarinya (r) dimasukkan oleh pengguna!',
    rubric:
      '1. Mulai.\n2. Masukkan nilai jari-jari (r).\n3. Tetapkan pi = 3.14.\n4. Hitung luas = pi × r × r.\n5. Tampilkan hasil luas.\n6. Selesai.',
  },
  {
    id: 3,
    q: 'Mengapa teknik Modularisasi Program sangat dianjurkan saat membuat aplikasi kompleks? Berikan analoginya dalam kehidupan sehari-hari!',
    rubric:
      'Modularisasi memecah program menjadi fungsi/prosedur kecil agar rapi, mudah dicari bug-nya, bisa dipakai ulang, dan memudahkan kerja tim. Analogi: merakit mainan Lego atau membuat mobil dari komponen siap pakai (roda, mesin, pintu).',
  },
  {
    id: 4,
    q: 'Ubahlah bilangan desimal 45 menjadi: a. Bilangan Biner, dan b. Bilangan Heksadesimal (tunjukkan langkah perhitungannya!).',
    rubric:
      'a. Biner: 45÷2=22 s1, 22÷2=11 s0, 11÷2=5 s1, 5÷2=2 s1, 2÷2=1 s0, 1÷2=0 s1 → dibaca dari bawah: 101101₂.\nb. Heksadesimal: 45÷16=2 sisa 13 (D), 2÷16=0 sisa 2 → dibaca dari bawah: 2D₁₆.',
  },
  {
    id: 5,
    q: 'Jelaskan bagaimana pemrograman visual dapat membantu siswa memahami konsep ilmu sains (seperti Fisika atau Biologi) dengan lebih mudah!',
    rubric:
      'Siswa dapat membuat simulasi interaktif (mis. gerak gravitasi, konversi suhu, rantai makanan), mengubah variabel parameter langsung, mengolah data eksperimen (rata-rata, min/maks), dan melihat visualisasi grafik maupun animasi.',
  },
];

// Generator soal acak untuk Tantangan Cepat (Kilat 60 Detik & Sprint 10 Soal)
export function generateChallengeQuestion() {
  const mode = Math.floor(Math.random() * 7);

  if (mode === 0) {
    // Desimal ke Biner (6..63)
    const dec = 6 + Math.floor(Math.random() * 58);
    const ans = dec.toString(2);
    const distractors = new Set([ans]);
    while (distractors.size < 4) {
      const delta = (Math.floor(Math.random() * 7) - 3) || 4;
      const cand = Math.max(2, dec + delta).toString(2);
      distractors.add(cand);
    }
    const opts = Array.from(distractors).sort(() => Math.random() - 0.5);
    return {
      tag: 'Konversi Biner',
      q: `Konversikan bilangan desimal ${dec}₁₀ menjadi bilangan biner (basis 2):`,
      opts,
      ansIdx: opts.indexOf(ans),
      explain: `${dec}₁₀ = ${ans}₂ (hasil pembagian berulang dengan 2 dan membaca sisa dari bawah ke atas).`,
    };
  }

  if (mode === 1) {
    // Biner ke Desimal
    const dec = 5 + Math.floor(Math.random() * 27);
    const bin = dec.toString(2);
    const distractors = new Set([String(dec)]);
    while (distractors.size < 4) {
      const cand = String(Math.max(1, dec + (Math.floor(Math.random() * 9) - 4)));
      distractors.add(cand);
    }
    const opts = Array.from(distractors).sort(() => Math.random() - 0.5);
    return {
      tag: 'Biner ke Desimal',
      q: `Berapakah nilai desimal dari bilangan biner ${bin}₂?`,
      opts,
      ansIdx: opts.indexOf(String(dec)),
      explain: `${bin}₂ dihitung dari jumlah bobot pangkat dua tiap digit bernilai 1, hasilnya ${dec}₁₀.`,
    };
  }

  if (mode === 2) {
    // Desimal ke Heksadesimal (16..95)
    const dec = 16 + Math.floor(Math.random() * 80);
    const hex = dec.toString(16).toUpperCase();
    const distractors = new Set([hex]);
    while (distractors.size < 4) {
      const cand = Math.max(10, dec + (Math.floor(Math.random() * 11) - 5))
        .toString(16)
        .toUpperCase();
      distractors.add(cand);
    }
    const opts = Array.from(distractors).sort(() => Math.random() - 0.5);
    return {
      tag: 'Heksadesimal',
      q: `Bentuk heksadesimal (basis 16) dari desimal ${dec}₁₀ adalah...`,
      opts,
      ansIdx: opts.indexOf(hex),
      explain: `${dec} ÷ 16 = ${Math.floor(dec / 16)} sisa ${dec % 16} (${(dec % 16).toString(16).toUpperCase()}), sehingga hasilnya ${hex}₁₆.`,
    };
  }

  if (mode === 3) {
    // Desimal ke Oktal (10..79)
    const dec = 10 + Math.floor(Math.random() * 70);
    const oct = dec.toString(8);
    const distractors = new Set([oct]);
    while (distractors.size < 4) {
      const delta = (Math.floor(Math.random() * 9) - 4) || 5;
      distractors.add(Math.max(8, dec + delta).toString(8));
    }
    const opts = Array.from(distractors).sort(() => Math.random() - 0.5);
    return {
      tag: 'Konversi Oktal',
      q: `Hasil konversi bilangan desimal ${dec}₁₀ ke sistem Oktal (basis 8) adalah...`,
      opts,
      ansIdx: opts.indexOf(oct),
      explain: `${dec} dibagi 8 berulang dan dibaca sisanya dari bawah ke atas menghasilkan ${oct}₈.`,
    };
  }

  if (mode === 4) {
    // Operator mod & Logika If/Else
    const a = 11 + Math.floor(Math.random() * 29);
    const b = 2 + Math.floor(Math.random() * 6);
    const rem = a % b;
    const distractors = new Set([String(rem)]);
    while (distractors.size < 4) {
      distractors.add(String(Math.floor(Math.random() * (b + 3))));
    }
    const opts = Array.from(distractors).sort(() => Math.random() - 0.5);
    return {
      tag: 'Operator Modulus',
      q: `Berapakah keluaran blok operasi (${a} mod ${b}) dalam program numerik?`,
      opts,
      ansIdx: opts.indexOf(String(rem)),
      explain: `${a} dibagi ${b} menghasilkan ${Math.floor(a / b)} dengan sisa pembagian ${rem}.`,
    };
  }

  if (mode === 5) {
    // Jebakan prioritas operasi rata-rata vs total
    const triplets = [
      [80, 90, 90, 200],
      [70, 80, 90, 180],
      [60, 70, 60, 150],
      [90, 60, 90, 180],
    ];
    const [x, y, z, buggy] = triplets[Math.floor(Math.random() * triplets.length)];
    const realAvg = Math.round((x + y + z) / 3);
    const opts = [String(realAvg), String(buggy), String(x + y + z), String(z / 3)].sort(() => Math.random() - 0.5);
    return {
      tag: 'Trace Kode Numerik',
      q: `Apa keluaran kode TANPA tanda kurung: print(${x} + ${y} + ${z} / 3)?`,
      opts,
      ansIdx: opts.indexOf(String(buggy)),
      explain: `Komputer membagi ${z} / 3 = ${z / 3} terlebih dahulu sebelum ditambah ${x} + ${y}, sehingga hasilnya ${buggy} (bukan ${realAvg}).`,
    };
  }

  // Prediksi If-Else / Loop / Suhu / Modular
  const scenarios = [
    {
      tag: 'Logika Blockly',
      q: 'Jika blok memakai syarat "if nilai > 75" (lulus) dan "else" (remidi), keluaran untuk nilai = 75 adalah...',
      opts: ['Lulus', 'Remidi', '75', 'Error'],
      ansIdx: 1,
      explain: '75 > 75 bernilai salah (harus >= 75 agar 75 lulus), sehingga cabang else ("Remidi") yang aktif.',
    },
    {
      tag: 'Konversi Suhu',
      q: 'Menggunakan rumus F = (C × 9/5) + 32, nilai Fahrenheit untuk C = 25°C adalah...',
      opts: ['67°F', '77°F', '86°F', '57°F'],
      ansIdx: 1,
      explain: '(25 × 9 / 5) + 32 = 45 + 32 = 77°F.',
    },
    {
      tag: 'Kategori Scratch',
      q: 'Kategori blok di Scratch yang berisi "when green flag clicked" untuk memulai program adalah...',
      opts: ['Motion', 'Events', 'Control', 'Sensing'],
      ansIdx: 1,
      explain: 'Blok pemicu awal seperti "when green flag clicked" berada di kategori Events.',
    },
    {
      tag: 'Modularisasi',
      q: 'Fungsi "hitungLuas(panjang, lebar)" dipanggil dengan argumen (12, 4). Nilai kembaliannya adalah...',
      opts: ['16', '3', '48', '8'],
      ansIdx: 2,
      explain: 'Fungsi menghitung panjang × lebar = 12 × 4 = 48.',
    },
    {
      tag: 'Fungsi vs Prosedur',
      q: 'Manakah modul yang hasil kembaliannya dapat langsung dimasukkan ke variabel `total = 100 + ...`?',
      opts: ['Prosedur tampilkanPesan()', 'Fungsi hitungDiskon(100)', 'Blok Sound play Pop', 'Blok Print teks'],
      ansIdx: 1,
      explain: 'Hanya Fungsi yang mengembalikan nilai (return) agar bisa diolah kembali ke dalam rumus aritmatika.',
    },
  ];
  return scenarios[Math.floor(Math.random() * scenarios.length)];
}
