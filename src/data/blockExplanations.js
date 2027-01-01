// Kamus arti blok Blockly & Scratch serta pembedahan alur blok per program
// untuk mendukung siswa belajar mandiri dalam Bahasa Indonesia tanpa memutus standar sintaks resmi Blockly/Scratch.

export const BLOCK_GLOSSARY = {
  // === Google Blockly: Variables ===
  variables_set: {
    category: 'Variables',
    color: '#f97316',
    labelEn: 'set [variabel] to [nilai]',
    meaningId: 'Menyimpan atau mengganti isi variabel dengan nilai baru di sebelah kanan.',
    howToUse: 'Bentuk takik atas–bawah. Pilih nama variabel di dropdown, lalu sambungkan blok angka/teks/rumus ke kotak kanan.',
  },
  variables_get: {
    category: 'Variables',
    color: '#f97316',
    labelEn: '[variabel]',
    meaningId: 'Mengambil nilai terakhir yang sedang tersimpan di dalam variabel.',
    howToUse: 'Berujung puzzle kiri. Masukkan ke dalam rumus matematika, perbandingan logika, atau blok print.',
  },
  math_change: {
    category: 'Variables',
    color: '#f97316',
    labelEn: 'change [variabel] by [angka]',
    meaningId: 'Menambah (atau mengurangi jika negatif) nilai variabel sebanyak angka tertentu.',
    howToUse: 'Praktis dipakai di dalam loop untuk menghitung naik/turun seperti skor atau penghitung.',
  },

  // === Google Blockly: Logic ===
  controls_if: {
    category: 'Logic',
    color: '#eab308',
    labelEn: 'if [syarat] do [...] else [...]',
    meaningId: 'Percabangan keputusan: jika syarat benar jalankan cabang "do", jika salah jalankan "else".',
    howToUse: 'Klik ikon gerigi (⚙) untuk menambah cabang "else if" atau "else".',
  },
  logic_compare: {
    category: 'Logic',
    color: '#eab308',
    labelEn: '[nilai A] (= / ≠ / < / ≤ / > / ≥) [nilai B]',
    meaningId: 'Membandingkan dua nilai dan menghasilkan Benar (true) atau Salah (false).',
    howToUse: 'Pilih operator di dropdown tengah, lalu pasang ke mulut syarat "if" atau "repeat while".',
  },
  logic_operation: {
    category: 'Logic',
    color: '#eab308',
    labelEn: '[syarat 1] and / or [syarat 2]',
    meaningId: 'Menggabungkan dua syarat logika ("and" = keduanya harus benar; "or" = salah satu cukup benar).',
    howToUse: 'Pasang di slot syarat boolean pada "if" atau "repeat while".',
  },
  logic_negate: {
    category: 'Logic',
    color: '#eab308',
    labelEn: 'not [syarat]',
    meaningId: 'Membalik nilai logika (Benar menjadi Salah, Salah menjadi Benar).',
    howToUse: 'Tempelkan sebelum blok perbandingan saat ingin menguji kondisi kebalikan.',
  },
  logic_boolean: {
    category: 'Logic',
    color: '#eab308',
    labelEn: 'true / false',
    meaningId: 'Nilai kebenaran tetap: Benar (true) atau Salah (false).',
    howToUse: 'Contohnya dipakai pada "repeat while true" untuk perulangan terus-menerus.',
  },

  // === Google Blockly: Loops ===
  controls_whileUntil: {
    category: 'Loops',
    color: '#0d9488',
    labelEn: 'repeat while [syarat] do [...]',
    meaningId: 'Mengulang perintah di dalam blok huruf-C selama syarat di atas masih bernilai benar ("until" = sampai benar).',
    howToUse: 'Pastikan ada variabel di dalam badan loop yang berubah agar perulangan bisa berhenti.',
  },
  controls_for: {
    category: 'Loops',
    color: '#0d9488',
    labelEn: 'count with [i] from [awal] to [akhir] by [langkah]',
    meaningId: 'Perulangan pencacah otomatis dari angka awal ke akhir dengan kenaikan tertentu.',
    howToUse: 'Cocok saat jumlah putaran sudah diketahui pasti, misalnya 1 sampai 10.',
  },

  // === Google Blockly: Math ===
  math_number: {
    category: 'Math',
    color: '#4f46e5',
    labelEn: '[angka]',
    meaningId: 'Nilai bilangan tetap (bulat maupun desimal) untuk dihitung atau dibandingkan.',
    howToUse: 'Klik langsung angkanya lalu ketik nilai baru (misalnya 75, 10, atau 0.5).',
  },
  math_arithmetic: {
    category: 'Math',
    color: '#4f46e5',
    labelEn: '[A] (+ / − / × / ÷ / ^) [B]',
    meaningId: 'Operasi hitung aritmatika antara dua bilangan atau variabel.',
    howToUse: 'Klik dropdown tengah (+ − × ÷) untuk mengubah operatornya, dan perhatikan susunan kurung blok.',
  },
  math_modulo: {
    category: 'Math',
    color: '#4f46e5',
    labelEn: 'remainder of [A] ÷ [B]',
    meaningId: 'Menghitung sisa hasil pembagian (modulus), misalnya 9 ÷ 2 menyisakan 1.',
    howToUse: 'Sangat penting untuk cek ganjil/genap serta algoritma konversi Desimal ke Biner/Oktal/Heks.',
  },
  math_round: {
    category: 'Math',
    color: '#4f46e5',
    labelEn: 'round / round up / round down [angka]',
    meaningId: 'Membulatkan angka pecahan ("round down" membuang angka di belakang koma seperti fungsi floor).',
    howToUse: 'Pilih "round down" saat membagi bilangan bulat pada algoritma biner (misal 13 ÷ 2 → 6).',
  },

  // === Google Blockly: Text ===
  text: {
    category: 'Text',
    color: '#16a34a',
    labelEn: '"teks"',
    meaningId: 'Data teks/string tulisan apa adanya di dalam tanda kutip.',
    howToUse: 'Klik tulisan di dalamnya untuk mengganti pesan cetak, misalnya "Lulus" atau "Halo, ".',
  },
  text_join: {
    category: 'Text',
    color: '#16a34a',
    labelEn: 'create text with [...]',
    meaningId: 'Menyambung (menggabungkan) dua atau lebih potongan teks/angka menjadi satu kalimat.',
    howToUse: 'Perhatikan urutan atas–bawah: item atas diletakkan di sebelah kiri item bawah.',
  },
  text_print: {
    category: 'Text',
    color: '#16a34a',
    labelEn: 'print [nilai]',
    meaningId: 'Menampilkan hasil teks atau angka ke layar konsol keluaran.',
    howToUse: 'Pasang blok teks atau variabel di slot kanannya agar nilainya tercetak saat program dijalankan.',
  },

  // === Google Blockly: Lists ===
  lists_create_with: {
    category: 'Lists',
    color: '#7c3aed',
    labelEn: 'create list with [...]',
    meaningId: 'Membuat daftar (array) yang menyimpan banyak data sekaligus dalam satu wadah berurutan.',
    howToUse: 'Gunakan ikon gerigi (⚙) untuk menambah jumlah item daftar.',
  },
  lists_length: {
    category: 'Lists',
    color: '#7c3aed',
    labelEn: 'length of [list]',
    meaningId: 'Menghitung banyaknya elemen yang ada di dalam daftar atau panjang huruf teks.',
    howToUse: 'Mengembalikan angka jumlah isi list.',
  },
  lists_getIndex: {
    category: 'Lists',
    color: '#7c3aed',
    labelEn: 'in list [list] get [#]',
    meaningId: 'Mengambil satu item dari posisi urutan tertentu di dalam daftar.',
    howToUse: 'Pilih "first", "last", atau nomor indeks urutan yang ingin diambil.',
  },

  // === Google Blockly: Functions & Procedures ===
  procedures_defreturn: {
    category: 'Functions',
    color: '#9333ea',
    labelEn: 'to [namaFungsi] with: [parameter] / do / return [hasil]',
    meaningId: 'Mendefinisikan FUNGSI (Function): menerima parameter masukan, mengolahnya, lalu MENGEMBALIKAN nilai hasil lewat slot "return".',
    howToUse: 'Klik ikon gerigi (⚙) untuk menambah parameter. Setelah dibuat, blok pemanggil ber-output otomatis muncul di menu Functions!',
  },
  procedures_defnoreturn: {
    category: 'Functions',
    color: '#9333ea',
    labelEn: 'to [namaProsedur] with: [parameter] / do [...]',
    meaningId: 'Mendefinisikan PROSEDUR (Procedure): menjalankan urutan perintah di dalam slot "do" TANPA mengembalikan nilai (tidak ada return).',
    howToUse: 'Cocok untuk aksi berulang seperti mencetak sapaan. Blok pemanggilnya bertakik atas–bawah.',
  },
  procedures_callreturn: {
    category: 'Functions',
    color: '#9333ea',
    labelEn: '[namaFungsi] with: [argumen]',
    meaningId: 'Memanggil FUNGSI sambil mengirim argumen nilai, lalu menghasilkan nilai kembaliannya.',
    howToUse: 'Punya tonjolan puzzle kiri, jadi pasanglah ke dalam blok "set ... to" atau "print".',
  },
  procedures_callnoreturn: {
    category: 'Functions',
    color: '#9333ea',
    labelEn: '[namaProsedur] with: [argumen]',
    meaningId: 'Memanggil PROSEDUR agar perintah di dalam definisinya langsung dijalankan di titik ini.',
    howToUse: 'Bertakik atas–bawah sehingga disusun sejajar seperti baris perintah biasa.',
  },
  procedures_ifreturn: {
    category: 'Functions',
    color: '#9333ea',
    labelEn: 'if [syarat] return [nilai]',
    meaningId: 'Keluar lebih cepat dari fungsi jika syarat tertentu sudah terpenuhi (early return).',
    howToUse: 'Hanya dapat ditempatkan di dalam badan blok definisi fungsi/prosedur.',
  },

  // === Scratch 3.0 Blocks ===
  sc_when_flag: {
    category: 'Events',
    color: '#FFBF00',
    labelEn: 'when ⚑ clicked',
    meaningId: 'Blok topi pemicu (Events): seluruh rangkaian blok di bawahnya mulai berjalan saat Bendera Hijau diklik.',
    howToUse: 'Selalu dipasang di posisi paling atas sebuah tumpukan perintah Scratch.',
  },
  sc_when_key: {
    category: 'Events',
    color: '#FFBF00',
    labelEn: 'when [tombol] key pressed',
    meaningId: 'Memicu perintah berjalan setiap kali tombol keyboard tertentu ditekan pengguna.',
    howToUse: 'Pilih tombol panah atau spasi dari dropdown.',
  },
  sc_move_steps: {
    category: 'Motion',
    color: '#4C97FF',
    labelEn: 'move [10] steps',
    meaningId: 'Menggerakkan karakter (Sprite) maju sejauh sekian langkah pada Stage.',
    howToUse: 'Ubah angka langkah untuk mengatur jarak perpindahan tiap klik/iterasi.',
  },
  sc_goto_xy: {
    category: 'Motion',
    color: '#4C97FF',
    labelEn: 'go to x: [x] y: [y]',
    meaningId: 'Memindahkan Sprite langsung ke titik koordinat (x, y) tertentu di Stage.',
    howToUse: 'Titik tengah Stage adalah x=0, y=0; atas bernilai y positif, kanan x positif.',
  },
  sc_change_x: {
    category: 'Motion',
    color: '#4C97FF',
    labelEn: 'change x by [dx]',
    meaningId: 'Menggeser posisi mendatar (kiri–kanan) Sprite sebesar dx.',
    howToUse: 'Positif menggeser ke kanan, negatif menggeser ke kiri.',
  },
  sc_change_y: {
    category: 'Motion',
    color: '#4C97FF',
    labelEn: 'change y by [dy]',
    meaningId: 'Menggeser posisi vertikal (atas–bawah) Sprite sebesar dy.',
    howToUse: 'Pada simulasi gravitasi, perubahan tinggi y mengikuti kecepatan jatuh.',
  },
  sc_set_x: {
    category: 'Motion',
    color: '#4C97FF',
    labelEn: 'set x to [x]',
    meaningId: 'Mengatur posisi horizontal Sprite ke nilai koordinat x tertentu.',
    howToUse: 'Berguna untuk mereset posisi kiri–kanan.',
  },
  sc_set_y: {
    category: 'Motion',
    color: '#4C97FF',
    labelEn: 'set y to [y]',
    meaningId: 'Mengatur posisi vertikal Sprite ke ketinggian koordinat y tertentu.',
    howToUse: 'Dipakai saat Sprite menyentuh lantai agar tidak tembus ke bawah.',
  },
  sc_change_xy: {
    category: 'Motion',
    color: '#4C97FF',
    labelEn: 'change [x/y] by [val]',
    meaningId: 'Mengubah koordinat sumbu x atau y sesuai pilihan dropdown.',
    howToUse: 'Pilih sumbu x atau y dan isi besar perubahannya.',
  },
  sc_x_pos: {
    category: 'Motion',
    color: '#4C97FF',
    labelEn: 'x position',
    meaningId: 'Membaca koordinat mendatar Sprite saat ini sebagai nilai angka.',
    howToUse: 'Bisa dimasukkan ke blok logika perbandingan atau tampilan.',
  },
  sc_y_pos: {
    category: 'Motion',
    color: '#4C97FF',
    labelEn: 'y position',
    meaningId: 'Membaca koordinat ketinggian Sprite saat ini (misalnya cek apakah y < -120 menyentuh lantai).',
    howToUse: 'Tempelkan ke blok perbandingan "<" atau ">".',
  },
  sc_say_secs: {
    category: 'Looks',
    color: '#9966FF',
    labelEn: 'say [pesan] for [detik] seconds',
    meaningId: 'Menampilkan balon teks ucapan di atas Sprite selama durasi detik tertentu.',
    howToUse: 'Di simulator ini juga ikut mencetak pesan ke layar konsol.',
  },
  sc_say: {
    category: 'Looks',
    color: '#9966FF',
    labelEn: 'say [pesan]',
    meaningId: 'Menampilkan teks atau isi variabel hasil perhitungan dari Sprite.',
    howToUse: 'Sering dipasang di akhir program untuk menampilkan jawaban akhir.',
  },
  sc_play_sound: {
    category: 'Sound',
    color: '#CF63CF',
    labelEn: 'start sound [Pop]',
    meaningId: 'Memutar efek suara tanpa menghentikan jalannya perintah lain (bersifat Prosedur/aksi).',
    howToUse: 'Pasang di dalam "if touching" saat menangkap bintang.',
  },
  sc_wait: {
    category: 'Control',
    color: '#FFAB19',
    labelEn: 'wait [detik] seconds',
    meaningId: 'Memberi jeda waktu sejenak sebelum menjalankan blok berikutnya.',
    howToUse: 'Contohnya dipakai bersama "change waktu by -1" untuk timer hitung mundur.',
  },
  sc_repeat: {
    category: 'Control',
    color: '#FFAB19',
    labelEn: 'repeat [jumlah]',
    meaningId: 'Mengulang semua blok di dalam mulutnya persis sebanyak jumlah kali.',
    howToUse: 'Bentuk huruf-C membungkus langkah yang ingin diulang.',
  },
  sc_forever: {
    category: 'Control',
    color: '#FFAB19',
    labelEn: 'forever',
    meaningId: 'Perulangan tanpa henti selama program masih berjalan (khas game loop di Scratch).',
    howToUse: 'Dipakai untuk mengecek benturan bintang terus-menerus di gim.',
  },
  sc_if_then: {
    category: 'Control',
    color: '#FFAB19',
    labelEn: 'if [kondisi] then',
    meaningId: 'Menjalankan blok di dalamnya HANYA jika syarat segi enam bernilai benar.',
    howToUse: 'Masukkan blok Sensing (touching) atau Operators (< / = / >) ke kotak segi enam.',
  },
  sc_if_else: {
    category: 'Control',
    color: '#FFAB19',
    labelEn: 'if [kondisi] then ... else ...',
    meaningId: 'Jika syarat benar jalankan blok atas; jika salah jalankan blok "else" di bawah.',
    howToUse: 'Memastikan selalu ada salah satu jalur yang dijalankan.',
  },
  sc_repeat_until: {
    category: 'Control',
    color: '#FFAB19',
    labelEn: 'repeat until [kondisi berhenti]',
    meaningId: 'Mengulang isi blok SAMPAI syarat berhenti menjadi benar (mis. waktu = 0 atau angka = 0).',
    howToUse: 'Kebalikan dari "while" Blockly: blok ini berhenti ketika kondisinya terpenuhi.',
  },
  sc_touching: {
    category: 'Sensing',
    color: '#5CB1D6',
    labelEn: 'touching [bintang]?',
    meaningId: 'Mendeteksi apakah Sprite sedang menyentuh objek target (menghasilkan Benar/Salah).',
    howToUse: 'Masukkan ke syarat segi enam "if ... then" di dalam loop gim.',
  },
  sc_text: {
    category: 'Operators',
    color: '#59C059',
    labelEn: '[teks]',
    meaningId: 'Kapsul putih berisi teks huruf atau kata.',
    howToUse: 'Ketik kata secara langsung di dalamnya.',
  },
  sc_math_op: {
    category: 'Operators',
    color: '#59C059',
    labelEn: '[A] (+ / - / * / / / mod) [B]',
    meaningId: 'Blok operator matematika hijau berbentuk oval pada Scratch.',
    howToUse: 'Pilih operator termasuk "mod" dari dropdown tengah.',
  },
  sc_compare: {
    category: 'Operators',
    color: '#59C059',
    labelEn: '[A] (< / = / >) [B]',
    meaningId: 'Blok segi enam hijau untuk membandingkan dua nilai di Scratch.',
    howToUse: 'Pasang tepat di rongga segi enam blok "if" atau "repeat until".',
  },
  sc_and: {
    category: 'Operators',
    color: '#59C059',
    labelEn: '[syarat 1] and [syarat 2]',
    meaningId: 'Menggabungkan dua syarat logika agar keduanya harus terpenuhi bersamaan.',
    howToUse: 'Cocok untuk mengecek dua batas nilai sekaligus.',
  },
  sc_or: {
    category: 'Operators',
    color: '#59C059',
    labelEn: '[syarat 1] or [syarat 2]',
    meaningId: 'Bernilai benar jika minimal satu dari dua syarat terpenuhi.',
    howToUse: 'Pasang ke rongga syarat "if".',
  },
  sc_not: {
    category: 'Operators',
    color: '#59C059',
    labelEn: 'not [syarat]',
    meaningId: 'Membalik kondisi Benar menjadi Salah, dan sebaliknya.',
    howToUse: 'Berguna untuk mengecek kondisi "tidak menyentuh" atau "belum selesai".',
  },
  sc_round: {
    category: 'Operators',
    color: '#59C059',
    labelEn: 'round [angka]',
    meaningId: 'Membulatkan angka pecahan ke bilangan bulat terdekat.',
    howToUse: 'Masukkan variabel desimal hasil pembagian.',
  },
  sc_floor: {
    category: 'Operators',
    color: '#59C059',
    labelEn: 'floor of [angka]',
    meaningId: 'Membulatkan angka pecahan KE BAWAH (membuang koma, mis. 6.5 → 6).',
    howToUse: 'Dipakai untuk pembagian bulat berulang pada konversi Desimal → Biner.',
  },
  sc_join: {
    category: 'Operators',
    color: '#59C059',
    labelEn: 'join [teks1] [teks2]',
    meaningId: 'Menggabungkan dua potongan teks secara berurutan dari kiri ke kanan.',
    howToUse: 'Pada konverter biner, "join (sisa) (biner)" menempelkan digit baru di depan.',
  },
  sc_pick_random: {
    category: 'Operators',
    color: '#59C059',
    labelEn: 'pick random [min] to [max]',
    meaningId: 'Mengambil bilangan acak antara batas bawah dan atas (mis. posisi acak bintang).',
    howToUse: 'Tempelkan ke slot koordinat x dan y di "go to x: y:".',
  },
  sc_set_var: {
    category: 'Variables',
    color: '#FF8C1A',
    labelEn: 'set [variabel] to [nilai]',
    meaningId: 'Mengisi nilai awal atau mengganti isi variabel Scratch.',
    howToUse: 'Pilih nama variabel di dropdown oranye.',
  },
  sc_change_var: {
    category: 'Variables',
    color: '#FF8C1A',
    labelEn: 'change [variabel] by [nilai]',
    meaningId: 'Menambah nilai variabel sekarang dengan angka tambahan (mis. skor + 1).',
    howToUse: 'Berbeda dengan "set", "change" tidak menimpa dari 0 melainkan menjumlahkan dengan nilai lama.',
  },
  sc_get_var: {
    category: 'Variables',
    color: '#FF8C1A',
    labelEn: '[variabel]',
    meaningId: 'Kapsul oranye untuk membaca isi variabel Scratch saat program berjalan.',
    howToUse: 'Tarik masuk ke slot operator angka atau blok "say".',
  },
  sc_myblock_def: {
    category: 'My Blocks',
    color: '#FF6680',
    labelEn: 'define [Nama Prosedur]',
    meaningId: 'Blok topi merah muda untuk mendefinisikan isi perintah sebuah My Block (Prosedur tanpa return).',
    howToUse: 'Rangkai perintahnya tepat di bawah topi "define", lalu panggil lewat blok panggilnya.',
  },
  sc_myblock_call: {
    category: 'My Blocks',
    color: '#FF6680',
    labelEn: '[Nama Prosedur]',
    meaningId: 'Memanggil prosedur My Block yang sudah didefinisikan agar dijalankan ulang dengan 1 blok ringkas.',
    howToUse: 'Mencegah penulisan perintah berulang-ulang di banyak tempat.',
  },
};

export const TOOLBOX_GLOSSARY_GROUPS = {
  blockly: [
    {
      cat: 'Logic',
      color: '#eab308',
      desc: 'Percabangan syarat & perbandingan nilai (benar/salah).',
      types: ['controls_if', 'logic_compare', 'logic_operation', 'logic_negate', 'logic_boolean'],
    },
    {
      cat: 'Loops',
      color: '#0d9488',
      desc: 'Mengulang blok perintah secara otomatis selama syarat berlaku.',
      types: ['controls_whileUntil', 'controls_for'],
    },
    {
      cat: 'Math',
      color: '#4f46e5',
      desc: 'Angka, operasi +, −, ×, ÷, sisa bagi (mod), dan pembulatan.',
      types: ['math_number', 'math_arithmetic', 'math_modulo', 'math_round'],
    },
    {
      cat: 'Text',
      color: '#16a34a',
      desc: 'Menulis string teks, menyambung teks, dan mencetak keluaran (print).',
      types: ['text', 'text_join', 'text_print'],
    },
    {
      cat: 'Lists',
      color: '#7c3aed',
      desc: 'Daftar untuk menyimpan kumpulan beberapa item berurutan.',
      types: ['lists_create_with', 'lists_length', 'lists_getIndex'],
    },
    {
      cat: 'Variables',
      color: '#f97316',
      desc: 'Menyimpan, mengubah, dan membaca nilai variabel data.',
      types: ['variables_set', 'math_change', 'variables_get'],
    },
    {
      cat: 'Functions',
      color: '#9333ea',
      desc: 'Membuat Prosedur (to...do) dan Fungsi ber-return (to...return).',
      types: ['procedures_defnoreturn', 'procedures_defreturn', 'procedures_ifreturn'],
    },
  ],
  scratch: [
    {
      cat: 'Events',
      color: '#FFBF00',
      desc: 'Pemicu awal berjalannya skrip (bendera hijau / tombol panah).',
      types: ['sc_when_flag', 'sc_when_key'],
    },
    {
      cat: 'Motion',
      color: '#4C97FF',
      desc: 'Mengatur langkah dan posisi koordinat (x, y) Sprite di Stage.',
      types: ['sc_move_steps', 'sc_goto_xy', 'sc_change_x', 'sc_change_y', 'sc_set_y', 'sc_y_pos'],
    },
    {
      cat: 'Looks & Sound',
      color: '#9966FF',
      desc: 'Menampilkan teks ucapan Sprite dan memainkan efek suara.',
      types: ['sc_say_secs', 'sc_say', 'sc_play_sound'],
    },
    {
      cat: 'Control',
      color: '#FFAB19',
      desc: 'Mengatur perulangan (repeat, forever, repeat until) dan syarat if.',
      types: ['sc_repeat', 'sc_forever', 'sc_if_then', 'sc_if_else', 'sc_repeat_until', 'sc_wait'],
    },
    {
      cat: 'Sensing',
      color: '#5CB1D6',
      desc: 'Mendeteksi sentuhan Sprite dengan objek target di Stage.',
      types: ['sc_touching'],
    },
    {
      cat: 'Operators',
      color: '#59C059',
      desc: 'Hitung aritmatika, mod, pembulatan floor, acak, perbandingan & join.',
      types: ['sc_math_op', 'sc_compare', 'sc_floor', 'sc_join', 'sc_pick_random'],
    },
    {
      cat: 'Variables & My Blocks',
      color: '#FF8C1A',
      desc: 'Menyimpan variabel dan membungkus prosedur kustom (My Blocks).',
      types: ['sc_set_var', 'sc_change_var', 'sc_get_var', 'sc_myblock_def', 'sc_myblock_call'],
    },
  ],
};

// Penjelasan susunan blok langkah-demi-langkah untuk setiap preset CodeLabSandbox
export const PRESET_WALKTHROUGHS = {
  'k2-blockly-ifelse': {
    summary: 'Program ini menguji nilai siswa terhadap batas KKM (75) menggunakan percabangan If–Else.',
    steps: [
      { block: 'set [nilai] to [80]', role: 'Menyimpan angka awal 80 ke dalam wadah variabel "nilai". Coba ubah menjadi 74 untuk menguji cabang salah!' },
      { block: 'if [nilai ≥ 75]', role: 'Blok kuning mengecek apakah isi "nilai" lebih besar dari atau sama dengan 75.' },
      { block: 'do → print "Lulus"', role: 'Dijalankan jika syarat benar (mis. 80 ≥ 75 atau tepat 75).' },
      { block: 'else → print "Belum Lulus"', role: 'Dijalankan otomatis hanya jika syarat salah (mis. 74).' },
    ],
  },
  'k1-basic': {
    summary: 'Skrip paling dasar di Scratch: dijalankan saat Bendera Hijau diklik lalu menggerakkan Sprite dan menyapa.',
    steps: [
      { block: 'when ⚑ clicked', role: 'Pemicu awal (Events) supaya perintah di bawahnya mulai berjalan.' },
      { block: 'move [10] steps', role: 'Menggeser Sprite maju 10 langkah pada sumbu X.' },
      { block: 'say "Halo!" for [2] seconds', role: 'Menampilkan teks ucapan Sprite dan mencetaknya ke konsol.' },
    ],
  },
  'k1-blockly-hello': {
    summary: 'Program dasar Google Blockly untuk melihat terjemahan langsung dari blok visual ke sintaks Python/JavaScript.',
    steps: [
      { block: 'set [pesan] to "Halo!"', role: 'Membuat dan mengisi variabel teks "pesan" dengan kata "Halo!".' },
      { block: 'print [pesan]', role: 'Mencetak isi variabel pesan ke konsol sekaligus menjadi fungsi print(pesan) di Python.' },
    ],
  },
  'k1-minigame': {
    summary: 'Kerangka utuh Gim "Kejar Bintang" yang menggabungkan prosedur Reset Posisi, kontrol panah, loop gim, dan hitung mundur.',
    steps: [
      { block: 'define Reset Posisi → go to x:(random) y:(random)', role: 'Prosedur My Block agar penempatan acak bintang dapat dipanggil ulang tanpa menulis koordinat acak dua kali.' },
      { block: 'when ⚑ clicked → set skor=0, waktu=30', role: 'Inisialisasi data skor awal 0 dan waktu bermain 30 detik.' },
      { block: 'forever → if touching bintang then change skor by 1', role: 'Game loop yang terus memeriksa tabrakan karakter dengan bintang.' },
      { block: 'when [right arrow] key pressed', role: 'Menggerakkan Sprite saat pemain menekan tombol keyboard.' },
    ],
  },
  'bug-a-gt75': {
    summary: 'Program ini gagal meluluskan nilai tepat batas KKM (75) karena memakai perbandingan ketat ">" bukannya "≥".',
    steps: [
      { block: 'set [nilai] to [75]', role: 'Kasus uji batas: nilai tepat 75 seharusnya memenuhi KKM ("Lulus").' },
      { block: 'if [nilai > 75]  ← SUMBER BUG', role: 'Karena 75 tidak lebih besar dari 75, kondisi bernilai salah sehingga melompat ke else ("Belum Lulus").' },
      { block: 'Cara Perbaikan Mandiri', role: 'Klik dropdown ">" di blok kuning lalu ganti ke "≥". Setelah itu klik tombol "Uji Perbaikan Blok".' },
    ],
  },
  'k3b-average-blockly': {
    summary: 'Menjumlahkan 3 nilai ulangan ke variabel "total" dulu sebelum dibagi 3 agar pembagian berlaku untuk ketiga nilai.',
    steps: [
      { block: 'set nilai1, nilai2, nilai3', role: 'Menyimpan ketiga nilai (80, 90, 85) ke variabel masing-masing.' },
      { block: 'set total to [nilai1 + nilai2 + nilai3]', role: 'Mengelompokkan penjumlahan ke satu variabel supaya pembagian berikutnya merata.' },
      { block: 'set rataRata to [total ÷ 3]', role: 'Membagi jumlah utuh 255 dengan 3 sehingga hasilnya tepat 85.' },
      { block: 'print [rataRata]', role: 'Mencetak hasil akhir rata-rata ke layar.' },
    ],
  },
  'k3b-average-scratch': {
    summary: 'Versi Scratch dari perhitungan rata-rata: blok oval hijau bersarang berfungsi sebagai pengelompokan tanda kurung.',
    steps: [
      { block: 'when ⚑ clicked', role: 'Menjalankan urutan skrip ketika tombol mulai diklik.' },
      { block: 'set total to [nilai1 + (nilai2 + nilai3)]', role: 'Blok "+" yang menampung ketiga variabel menjumlahkan 255 dulu sebelum dibagi.' },
      { block: 'set rataRata to [total / 3]', role: 'Membagi isi variabel "total" oleh 3 → 85.' },
      { block: 'say [rataRata]', role: 'Menampilkan hasil akhir pada balon ucapan Sprite.' },
    ],
  },
  'k3a-mod-blockly': {
    summary: 'Menunjukkan penggunaan aritmatika tambah dan operator "remainder of" (modulus) untuk mengambil sisa hasil bagi.',
    steps: [
      { block: 'set a=15, set b=7', role: 'Mengisi dua bilangan input awal.' },
      { block: 'set jumlah to [a + b]', role: 'Menjumlahkan a + b → 22.' },
      { block: 'set sisa to [remainder of 9 ÷ 2]', role: 'Karena 9 = (4 × 2) + 1, operator remainder of mengembalikan sisa 1.' },
      { block: 'print [sisa]', role: 'Mencetak angka 1 sebagai hasil modulus.' },
    ],
  },
  'bug-b-avg-order': {
    summary: 'Contoh kesalahan prioritas operator (KABATAKU): pembagian "nilai3 ÷ 3" berjalan duluan sebelum penjumlahan!',
    steps: [
      { block: 'set total to [nilai1 + nilai2 + nilai3]', role: 'Total 255 sebenarnya sudah dihitung, tetapi belum dipakai di baris rataRata.' },
      { block: 'set rataRata to [nilai1 + nilai2 + nilai3 ÷ 3]  ← BUG', role: 'Komputer menghitung 80 + 90 + (85 ÷ 3) = 198.33, jauh di atas 100.' },
      { block: 'Cara Perbaikan Mandiri', role: 'Tarik blok siap pakai "(total ÷ 3)" atau gunakan variabel "total" ÷ 3 menggantikan rumus salah pada rataRata.' },
    ],
  },
  'k4a-func-rect': {
    summary: 'Contoh resmi Fungsi Google Blockly dengan 2 parameter masukan (panjang, lebar) dan nilai kembalian (return).',
    steps: [
      { block: 'to [hitungLuas] with: panjang, lebar', role: 'Mendefinisikan Fungsi bernama hitungLuas yang menerima 2 data masukan lokal.' },
      { block: 'return [panjang × lebar]', role: 'Mengembalikan hasil perkalian keluar fungsi agar dapat ditangkap variabel pemanggil.' },
      { block: 'set [hasil] to [hitungLuas with: 10, 5]', role: 'Blok pemanggil berujung puzzle kiri mengirim 10 dan 5, lalu menerima nilai balik 50.' },
      { block: 'print [hasil]', role: 'Mencetak nilai 50 ke layar konsol.' },
    ],
  },
  'k4b-func-square': {
    summary: 'Fungsi 1 parameter (sisi) yang dapat dipakai langsung di dalam blok "print" tanpa variabel perantara.',
    steps: [
      { block: 'to [hitungLuasPersegi] with: sisi → return [sisi × sisi]', role: 'Rumus luas persegi ditulis cukup sekali memakai parameter "sisi".' },
      { block: 'print [hitungLuasPersegi with: 4]', role: 'Memanggil fungsi dengan sisi = 4, lalu langsung mencetak kembaliannya (16).' },
    ],
  },
  'k4d-proc-blockly': {
    summary: 'Prosedur resmi Google Blockly: menggunakan "to ... do ..." TANPA slot "return" karena hanya menjalankan aksi cetak.',
    steps: [
      { block: 'to [cetakSapaan] with: nama', role: 'Membuat Prosedur berparameter "nama" (perhatikan tidak ada slot return di bawah).' },
      { block: 'do → print create text with ("Halo, ", nama)', role: 'Isi prosedur menggabungkan kata sapaan dengan nama lalu langsung mencetaknya.' },
      { block: 'cetakSapaan with: "Andi" / "Budi"', role: 'Dua blok panggil bertakik atas–bawah menjalankan prosedur berturut-turut untuk Andi dan Budi.' },
    ],
  },
  'k4c-proc-scratch': {
    summary: 'Prosedur di Scratch memakai kategori "My Blocks" (berwarna merah muda) tanpa nilai kembalian.',
    steps: [
      { block: 'define [gerakkanSprite] → move 10 + start sound Pop', role: 'Membungkus dua aksi (gerak dan bunyi) ke satu definisi modul My Block.' },
      { block: 'repeat [5] → gerakkanSprite', role: 'Memanggil My Block di dalam loop 5 kali sehingga kode utama tetap ringkas.' },
    ],
  },
  'bug-c-func-op': {
    summary: 'Bug tersembunyi di dalam 1 blok definisi Fungsi membuat semua pemanggilan menghitung rumus yang salah.',
    steps: [
      { block: 'to hitungLuas → return [panjang + lebar]  ← BUG', role: 'Operator di dalam fungsi keliru memakai "+" (penjumlahan), sehingga (10, 5) jadi 15 bukan 50.' },
      { block: 'set hasil to [hitungLuas with: 10, 5]', role: 'Pemanggil sudah benar mengirim (10, 5); masalahnya murni ada di rumus dalam definisi fungsi.' },
      { block: 'Cara Perbaikan Mandiri', role: 'Cukup ubah simbol "+" di blok "return" menjadi "×" — satu perubahan ini memperbaiki seluruh pemanggil sekaligus.' },
    ],
  },
  'k5b-temp-blockly': {
    summary: 'Model komputasi IPA untuk mengonversi suhu Celsius (C) ke Fahrenheit (F) sesuai rumus F = (C × 9 ÷ 5) + 32.',
    steps: [
      { block: 'set [C] to [30]', role: 'Input suhu dalam derajat Celsius.' },
      { block: 'set [F] to [(C × (9 ÷ 5)) + 32]', role: 'Menghitung skala suhu (30 × 1.8 = 54) dulu baru menambah titik beku air (+ 32 = 86°F).' },
      { block: 'print [F]', role: 'Menampilkan hasil konversi suhu Fahrenheit.' },
    ],
  },
  'k5a-gravity-scratch': {
    summary: 'Simulasi fisika gerak jatuh bebas: tiap langkah kecepatan bertambah oleh gravitasi dan berbalik ketika menyentuh lantai.',
    steps: [
      { block: 'set gravitasi=-0.55, kecepatanY=0, go to y:120', role: 'Menetapkan konstanta percepatan jatuh dan menjatuhkan bola dari ketinggian y = 120.' },
      { block: 'repeat 100 → change kecepatanY by gravitasi, change y', role: 'Tiap frame iterasi, kecepatan jatuh bertambah lalu menggeser posisi Y bola.' },
      { block: 'if y position < -120 → set y to -120 & pantulkan', role: 'Mendeteksi tumbukan dengan lantai (-120) dan membalik kecepatan dikali elastisitas pantul.' },
    ],
  },
  'bug-d-temp-ratio': {
    summary: 'Bug pecahan skala terbalik (5 ÷ 9 milik F→C dipakai untuk C→F): benar saat 0°C tetapi meleset jauh pada 30°C dan 100°C.',
    steps: [
      { block: 'C × (5 ÷ 9) + 32  ← BUG', role: 'Untuk 100°C (air mendidih), rumus ini hanya menghasilkan 87.56°F bukan 212°F.' },
      { block: 'Cara Perbaikan Mandiri', role: 'Tukar angka pecahan "5 ÷ 9" menjadi "9 ÷ 5" lalu klik Uji Perbaikan Blok.' },
    ],
  },
  'k6a-bin-blockly': {
    summary: 'Algoritma pembagian berulang dengan 2 untuk mengubah angka Desimal menjadi deretan digit Biner (basis 2).',
    steps: [
      { block: 'set angka=13, biner=""', role: 'Menyiapkan bilangan desimal 13 dan wadah string biner kosong.' },
      { block: 'repeat while [angka > 0]', role: 'Loop terus berputar selama bilangan masih lebih besar dari nol.' },
      { block: 'sisa = remainder of (angka ÷ 2)', role: 'Mengambil bit sisa pembagian (hanya mungkin 0 atau 1).' },
      { block: 'biner = create text with (sisa, biner)', role: 'Menempelkan bit sisa di DEPAN string lama agar urutan bit otomatis benar dari bawah ke atas.' },
      { block: 'angka = round down (angka ÷ 2)', role: 'Membagi bulat angka dengan 2 untuk melanjutkan putaran berikutnya (13 → 6 → 3 → 1 → 0).' },
    ],
  },
  'k6a-bin-scratch': {
    summary: 'Versi Scratch dari algoritma pembagian berulang memakai "repeat until (angka = 0)", "mod 2", dan "floor".',
    steps: [
      { block: 'repeat until [angka = 0]', role: 'Mengulang hingga seluruh digit habis dibagi 2.' },
      { block: 'set sisa to [angka mod 2]', role: 'Mendapatkan bit satuan 0 atau 1 dari pembagian 2.' },
      { block: 'set biner to join [sisa] [biner]', role: 'Menempel sisa terbaru di sisi kiri agar urutan biner tidak terbalik.' },
      { block: 'set angka to floor of [angka / 2]', role: 'Membulatkan hasil bagi ke bawah (membuang koma).' },
    ],
  },
  'bug-e-bin-reverse': {
    summary: 'Bug urutan penggabungan teks (join biner + sisa) membuat hasil konversi 13 terbaca terbalik "1011" bukannya "1101".',
    steps: [
      { block: 'create text with (biner, sisa)  ← BUG', role: 'Menempel sisa baru di belakang memaksa digit satuan berada di kiri sehingga 13 jadi terbalik "1011".' },
      { block: 'Cara Perbaikan Mandiri', role: 'Tukar urutan kedua variabel di dalam blok "create text with" menjadi "sisa" di atas dan "biner" di bawah.' },
    ],
  },
};

// Penjelasan blok ringkas per lab simulator (untuk LabCodePanel)
export const LAB_BLOCK_NOTES = {
  'k1-minigame': [
    'when green flag clicked (Kuning): Menyiapkan skor = 0 dan timer hitung mundur.',
    'when key pressed (Kuning): Mengubah koordinat x / y Sprite Kucing ke 4 arah saat panah ditekan.',
    'forever + touching bintang? (Oranye & Biru Muda): Jika menyentuh bintang, skor bertambah (+5) dan bintang berpindah acak.',
  ],
  'k2-blockly-ifelse': [
    'Oranye (set nilai): Mengubah variabel input nilai sesuai slider/tombol uji.',
    'Kuning (if nilai ≥ 75): Menguji apakah nilai memenuhi syarat KKM; cabang yang aktif disorot menyala di blok!',
    'Hijau (print): Mencetak "Lulus" bila cabang atas terpilih, atau "Belum Lulus" bila cabang bawah terpilih.',
  ],
  'k3b-average-blockly': [
    'Oranye (nilai1, nilai2, nilai3): Menyimpan tiga data nilai sebelum dijumlahkan.',
    'set total to ...: Mengumpulkan seluruh jumlah nilai agar operator pembagian ÷ 3 berlaku adil.',
    'set rataRata to (total ÷ 3): Membagi jumlah total dengan 3 (bukan hanya membagi nilai3 saja).',
  ],
  'k3a-mod-blockly': [
    'Oranye (set pemain & ukuranTim): Menyiapkan bilangan pembagi dan yang dibagi.',
    'Biru (remainder of ... ÷ ...): Mengambil sisa pembagian bulat (operator mod).',
    'Hijau (print sisa): Mencetak jumlah pemain cadangan yang tersisa.',
  ],
  'k4a-func-rect': [
    'Ungu to hitungLuas with (panjang, lebar): Definisi FUNGSI dengan slot return untuk mengembalikan angka hasil.',
    'Biru (panjang × lebar): Rumus modular yang cukup diubah di 1 tempat untuk semua pemanggil.',
    'Oranye (set hasil to hitungLuas ...): Pemanggil fungsi berbentuk tonjolan puzzle agar nilainya dapat disimpan & diolah lagi.',
  ],
  'k4d-proc-blockly': [
    'Ungu to cetakSapaan with (nama): Definisi PROSEDUR hanya memiliki slot do (tanpa return).',
    'Hijau (print create text with "Halo, " + nama): Aksi yang langsung dijalankan saat prosedur dipanggil.',
    'Ungu bertakik (cetakSapaan "Andi", "Budi"): Pemanggil prosedur tidak menghasilkan angka kembalian.',
  ],
  'k5a-gravity-scratch': [
    'Topi Events & Variabel Oranye: Menetapkan percepatan gravitasi dan kecepatan awal jatuh.',
    'Control repeat (C-block oranye): Tiap frame menambahkan gravitasi ke kecepatanY lalu mengubah ketinggian Y bola.',
    'Sensing & If pantul: Saat bola mencapai lantai, arah kecepatanY dibalik ke atas sambil dikurangi elastisitas pantul.',
  ],
  'k5b-temp-blockly': [
    'Variabel C (Oranye): Mengambil suhu Celsius yang kamu geser di slider.',
    'Aritmatika bersarang (Biru): Menghitung C × (9 ÷ 5) lebih dulu sebelum ditambah titik beku + 32.',
    'Output print (Hijau): Menampilkan suhu Fahrenheit yang langsung tergambar di grafik perbandingan.',
  ],
  'k6a-bin-blockly': [
    'Loop repeat while [angka > 0]: Berputar berulang kali selama angka masih > 0.',
    'remainder of [angka ÷ 2]: Mengambil sisa pembagian sebagai digit kanan–ke–kiri bilangan tujuan.',
    'create text with [sisa, biner]: Menempel sisa di depan agar susunan akhir terbaca benar, lalu round down membagi bulat.',
  ],
  'k6a-bin-scratch': [
    'repeat until [angka = 0]: Mengulang proses hingga hasil bagi bulat mencapai 0.',
    'mod & floor (Hijau Operators): Menghitung sisa bagi dan membuang angka koma setiap putaran.',
    'join [sisa] [biner]: Menempel digit baru di sebelah kiri hasil sebelumnya.',
  ],
};
