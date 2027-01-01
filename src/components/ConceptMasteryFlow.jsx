import React, { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  Code2,
  Eye,
  FlaskConical,
  Gamepad2,
  Layers,
  Lightbulb,
  Lock,
  Play,
  ShieldAlert,
  Sliders,
  Sparkles,
  Trash2,
  Unlock,
  Volume2,
  VolumeX,
  Wrench,
  XCircle,
} from 'lucide-react';
import BlocklySnap from './BlocklySnap';
import ScratchCatSprite from './ScratchCatSprite';
import {
  BLOCKLY_CATEGORIES,
  SCRATCH_CATEGORIES,
  SCRATCH_INTERFACE_PARTS,
  SCRATCH_VS_BLOCKLY,
} from '../data/curriculum';
import {
  buildAverageBlocklyState,
  buildConverterBlocklyState,
  buildFuncLuasState,
  buildIfElseState,
  buildTempBlocklyState,
} from '../lib/blocklyCustom';
import { sfx } from '../lib/sound';
import { isTtsSupported, speakId, stopSpeech } from '../lib/tts';

const SCRATCH_STUDIO_LOOKUP = Object.fromEntries(
  SCRATCH_INTERFACE_PARTS.map((p) => [p.name, p])
);

const BLOCKLY_INTERFACE_PARTS = {
  Toolbox: {
    name: 'Toolbox (7 Kategori Blok)',
    tag: 'Gudang Blok Blockly',
    func: 'Menyimpan 7 kategori inti logika & algoritma: Logic, Loops, Math, Text, Lists, Variables, dan Functions. Tidak ada kategori animasi/suara.',
  },
  Workspace: {
    name: 'Workspace Area Blockly',
    tag: 'Kanvas Logika',
    func: 'Tempat menempelkan puzzle blok sudut siku (renderer Thrasos) dari atas ke bawah untuk menyusun algoritma.',
  },
  Trashcan: {
    name: 'Trashcan (Tempat Sampah)',
    tag: 'Hapus Blok',
    func: 'Ikon tong sampah di sudut bawah kanvas untuk membuang atau mengambil kembali blok yang tidak terpakai.',
  },
  CodePanel: {
    name: 'Panel Kode Teks (Python / JS)',
    tag: 'Keunggulan Blockly',
    func: 'Menerjemahkan langsung susunan blok visual ke sintaks kode teks asli seperti Python dan JavaScript secara real-time.',
  },
};

const TOPIC_A_PROVE_ITEMS = [
  {
    id: 'q1',
    kind: 'Layar Scratch',
    prompt: 'Di bagian layar mana karakter Sprite bergerak dan animasi ditampilkan saat Bendera Hijau diklik?',
    options: [
      { id: 'Stage', label: 'Stage' },
      { id: 'Palette', label: 'Blocks Palette' },
      { id: 'Costume', label: 'Tab Costume' },
    ],
    rightId: 'Stage',
    okMsg: 'Benar! Stage adalah panggung utama tempat Sprite tampil dan bergerak.',
    errMsg: 'Belum tepat. Blocks Palette tempat memilih blok, tab Costume tempat mengganti pose — panggung aksinya adalah Stage.',
  },
  {
    id: 'q2',
    kind: 'Menu Scratch',
    prompt: 'Jika ingin mengubah ekspresi wajah Sprite dan menambahkan efek suara tepuk tangan, menu apa yang dibuka?',
    options: [
      { id: 'List', label: 'Sprite List' },
      { id: 'CostumeSound', label: 'Tab Costumes & Sounds' },
      { id: 'CodeArea', label: 'Code Area' },
    ],
    rightId: 'CostumeSound',
    okMsg: 'Tepat! Costumes mengatur tampilan/ekspresi Sprite, sedangkan Sounds mengelola efek audio.',
    errMsg: 'Kurang tepat. Untuk mengubah visual ekspresi dipakai Costumes dan untuk audio dipakai Sounds.',
  },
  {
    id: 'q3',
    kind: 'Pilih Platform',
    prompt: 'Proyek: Membuat gim karakter melompat antar-rintangan dengan musik latar & Backdrop malam. Pilih:',
    options: [
      { id: 'Scratch', label: 'Scratch' },
      { id: 'Blockly', label: 'Google Blockly' },
    ],
    rightId: 'Scratch',
    okMsg: 'Cocok! Gim animasi kaya Sprite, Backdrop, dan musik latar adalah kekuatan utama Scratch.',
    errMsg: 'Google Blockly tidak punya editor Sprite/Stage maupun audio bawaan — proyek gim visual lebih cocok di Scratch.',
  },
  {
    id: 'q4',
    kind: 'Pilih Platform',
    prompt: 'Proyek: Guru meminta melihat kode Python (print / if) hasil susunan blok visual secara otomatis. Pilih:',
    options: [
      { id: 'Scratch', label: 'Scratch' },
      { id: 'Blockly', label: 'Google Blockly' },
    ],
    rightId: 'Blockly',
    okMsg: 'Benar! Google Blockly memang dirancang untuk menjembatani blok logika ke kode teks Python/JS.',
    errMsg: 'Scratch tidak menampilkan terjemahan kode teks Python atau JavaScript secara langsung — gunakan Google Blockly.',
  },
];

// ==================== KONFIGURASI LANGKAH 2: LIHAT CARANYA (GUIDED CPA) ====================
const GUIDED_BONGKAR = {
  F: [
    {
      title: '1. Isi Memori Variabel',
      visualTitle: 'Kartu E-Money Dibaca: Saldo = Rp 5.000',
      visualNote: 'Komputer menyimpan angka terbaru ke variabel nilai = 75 (atau saldo = 5.000).',
      blockNote: 'Blok oranye "set nilai to 75" mengisi nilai awal ke dalam memori.',
      pyLines: ['nilai = 75'],
      state: buildIfElseState(75, 75, 'GTE'),
      rules: ['variables_set'],
    },
    {
      title: '2. Evaluasi Syarat Batas (>=)',
      visualTitle: 'Mesin Gerbang Menguji: 5.000 >= 5.000 → BENAR!',
      visualNote: 'Karena operatornya ">=" (lebih besar ATAU sama dengan), angka pas di batas ikut bernilai BENAR.',
      blockNote: 'Blok perbandingan "nilai >= 75" mengecek apakah kondisi bernilai true atau false.',
      pyLines: ['if nilai >= 75:'],
      state: buildIfElseState(75, 75, 'GTE'),
      rules: ['logic_compare'],
    },
    {
      title: '3. Eksekusi Jalur yang Cocok',
      visualTitle: 'Palang Terbuka Hijau ("Lulus" / Lolos Masuk)',
      visualNote: 'Cabang DO dijalankan jika syarat benar; cabang ELSE ("Belum Lulus") baru dijalankan jika nilai < 75.',
      blockNote: 'Hanya blok print "Lulus" di cabang DO yang menyala dan mencetak teks keluaran.',
      pyLines: ['  print("Lulus")'],
      state: buildIfElseState(75, 75, 'GTE'),
      rules: [{ type: 'text_print', includes: 'Lulus', notIncludes: 'Belum' }],
    },
  ],
  B: [
    {
      title: '1. Simpan 3 Nilai Ulangan',
      visualTitle: 'Tiga Kotak Memori: 80, 90, 85',
      visualNote: 'Setiap variabel menyimpan 1 angka tersendiri; mengisi ulang variabel menimpa nilai lamanya.',
      blockNote: 'Tiga blok oranye menyiapkan nilai1, nilai2, dan nilai3 sebelum dijumlahkan.',
      pyLines: ['nilai1 = 80', 'nilai2 = 90', 'nilai3 = 85'],
      state: buildAverageBlocklyState(80, 90, 85, true),
      rules: [
        { type: 'variables_set', includes: 'nilai1', notIncludes: 'total' },
        { type: 'variables_set', includes: 'nilai2', notIncludes: 'total' },
        { type: 'variables_set', includes: 'nilai3', notIncludes: 'total' },
      ],
    },
    {
      title: '2. Kelompokkan ke Variabel total',
      visualTitle: 'Jumlah Utuh Dikumpulkan: 80 + 90 + 85 = 255',
      visualNote: 'Dengan ditampung ke variabel total terlebih dahulu, semua nilai dijamin ikut dibagi 3 nanti.',
      blockNote: 'Blok "set total to" menjumlahkan ketiganya menjadi total = 255.',
      pyLines: ['total = nilai1 + nilai2 + nilai3'],
      state: buildAverageBlocklyState(80, 90, 85, true),
      rules: [{ type: 'variables_set', includes: 'total', notIncludes: 'rataRata' }],
    },
    {
      title: '3. Bagi Utuh & Cetak Hasil',
      visualTitle: 'Rata-Rata Adil: 255 ÷ 3 = 85 (Bukan 198,33!)',
      visualNote: 'Untuk pembagian sisa kelompok (mis. 17 siswa dibagi 5/kelompok), dipakai remainder of (mod) = 2 sisa.',
      blockNote: 'Blok rataRata = total ÷ 3 dan blok print mencetak hasil 85 ke konsol.',
      pyLines: ['rataRata = total / 3', 'print(rataRata)'],
      state: buildAverageBlocklyState(80, 90, 85, true),
      rules: [{ type: 'variables_set', includes: 'rataRata' }, 'text_print'],
    },
  ],
  C: [
    {
      title: '1. Terima Parameter Masukan',
      visualTitle: 'Mesin Luas Menerima Input: panjang = 10, lebar = 5',
      visualNote: 'Parameter bekerja seperti lubang bahan baku pada modul agar rumus bisa dipakai untuk ukuran apa saja.',
      blockNote: 'Blok ungu "to hitungLuas with: panjang, lebar" mendefinisikan nama dan 2 parameter masukan.',
      pyLines: ['def hitungLuas(panjang, lebar):'],
      state: buildFuncLuasState(10, 5, 'MULTIPLY'),
      rules: ['procedures_defreturn'],
    },
    {
      title: '2. Kembalikan Nilai (return)',
      visualTitle: 'Fungsi Mengembalikan Hasil: 10 × 5 = 50',
      visualNote: 'Slot "return" mengirim angka 50 kembali keluar fungsi (berbeda dengan Prosedur yang tidak mengembalikan nilai).',
      blockNote: 'Blok perkalian "panjang × lebar" menghitung nilai return di dalam definisi fungsi.',
      pyLines: ['  return panjang * lebar'],
      state: buildFuncLuasState(10, 5, 'MULTIPLY'),
      rules: ['math_arithmetic'],
    },
    {
      title: '3. Panggil Fungsi, Simpan & Cetak',
      visualTitle: 'Variabel hasil = 50 → Siap Diolah Lagi atau Dicetak',
      visualNote: 'Berbeda dengan Prosedur yang bertakik atas–bawah, pemanggil Fungsi punya tonjolan kiri sehingga nilainya bisa ditampung ke variabel.',
      blockNote: 'Blok "set hasil to hitungLuas(10, 5)" menangkap kembalian 50, lalu blok "print hasil" mencetaknya.',
      pyLines: ['hasil = hitungLuas(10, 5)', 'print(hasil)'],
      state: buildFuncLuasState(10, 5, 'MULTIPLY'),
      rules: [{ type: 'variables_set', includes: 'hasil' }, 'text_print'],
    },
  ],
  D: [
    {
      title: '1. Ambil Input Suhu Celsius',
      visualTitle: 'Termometer Input: C = 30°C',
      visualNote: 'Program memulai proses konversi dengan menyimpan nilai suhu awal C = 30.',
      blockNote: 'Blok oranye "set C to 30" mengisi nilai suhu Celsius awal.',
      pyLines: ['C = 30'],
      state: buildTempBlocklyState(30, 9, 5, 'ADD'),
      rules: [{ type: 'variables_set', includes: 'C', notIncludes: '32' }],
    },
    {
      title: '2. Kalikan Skala 9 ÷ 5 Lebih Dulu',
      visualTitle: 'Rentang 100 skala °C setara 180 skala °F → 30 × (9 ÷ 5) = 54',
      visualNote: 'Pecahan (9 ÷ 5) dikalikan ke C lebih dulu di dalam kurung bersarang sebelum menambah titik beku.',
      blockNote: 'Blok perkalian terkurung menghitung C × (9 ÷ 5) = 54.',
      pyLines: ['skala = C * (9 / 5)  # = 54'],
      state: buildTempBlocklyState(30, 9, 5, 'ADD'),
      rules: [{ type: 'math_arithmetic', notIncludes: '32' }],
    },
    {
      title: '3. Tambah Titik Beku (+ 32) & Cetak',
      visualTitle: 'Hasil Akurat: 54 + 32 = 86°F',
      visualNote: 'Karena 0°C sama dengan 32°F (bukan 0°F), hasil perkalian selalu ditambah + 32 lalu dicetak.',
      blockNote: 'Blok "set F to ... + 32" menyimpan suhu 86 dan blok "print F" menampilkannya.',
      pyLines: ['F = skala + 32', 'print(F)'],
      state: buildTempBlocklyState(30, 9, 5, 'ADD'),
      rules: [{ type: 'variables_set', includes: '32' }, 'text_print'],
    },
  ],
  E: [
    {
      title: '1. Syarat Perulangan While (angka > 0)',
      visualTitle: 'Selama angka > 0 → Loop Terus Mengulang',
      visualNote: 'Blok perulangan mengecek apakah angka masih lebih dari 0 (awalnya 13 > 0 = BENAR). Jika sudah 0, loop berhenti.',
      blockNote: 'Blok hijau-toska "repeat while [angka > 0]" menjaga proses konversi berulang selama syarat benar.',
      pyLines: ['while angka > 0:  # 13 > 0 → masuk loop'],
      state: buildConverterBlocklyState(13, 2, false),
      rules: ['controls_whileUntil'],
    },
    {
      title: '2. Ambil Sisa Bagi 2 (Modulus)',
      visualTitle: '13 ÷ 2 = 6 sisa 1 → Bit Paling Kanan "1"',
      visualNote: 'Di dalam loop, komputer mencari sisa pembagian bulat dengan 2 (13 mod 2 = 1) sebagai bit satuan (2⁰).',
      blockNote: 'Blok ungu "remainder of [angka ÷ 2]" menghitung sisa bagi = 1 untuk disimpan ke variabel sisa.',
      pyLines: ['  sisa = angka % 2   # 13 % 2 = 1'],
      state: buildConverterBlocklyState(13, 2, false),
      rules: ['math_modulo'],
    },
    {
      title: '3. Tempel Sisa di Depan Biner',
      visualTitle: '6÷2 sisa 0 → "01" · 3÷2 sisa 1 → "101" · 1÷2 sisa 1 → "1101"',
      visualNote: 'Menempel sisa baru di DEPAN variabel biner otomatis membalik urutan bit dari bawah ke atas.',
      blockNote: 'Blok hijau "create text with" menempatkan sisa di slot atas dan biner lama di slot bawah.',
      pyLines: ['  biner = str(sisa) + biner'],
      state: buildConverterBlocklyState(13, 2, false),
      rules: ['text_join'],
    },
    {
      title: '4. Bagi Bulat 2 agar Loop Bisa Berhenti',
      visualTitle: 'Angka Mengecil: 13 → 6 → 3 → 1 → 0',
      visualNote: 'Tanpa mengubah nilai angka ke bawah, syarat "angka > 0" bakal benar selamanya (infinite loop)!',
      blockNote: 'Blok "set angka to round down [angka ÷ 2]" membuang koma hasil bagi (mis. 6.5 → 6) hingga akhirnya 0.',
      pyLines: ['  angka = angka // 2  # 13 // 2 = 6'],
      state: buildConverterBlocklyState(13, 2, false),
      rules: [{ type: 'variables_set', includes: 'round' }],
    },
    {
      title: '5. Loop Berhenti & Cetak Biner',
      visualTitle: 'Saat angka = 0 → Hasil Utuh "1101₂"',
      visualNote: 'Begitu angka menjadi 0, syarat "angka > 0" bernilai SALAH → program keluar dari loop dan mencetak hasil.',
      blockNote: 'Blok hijau "print [biner]" di luar loop menampilkan hasil akhir "1101".',
      pyLines: ['print(biner)  # Output: 1101'],
      state: buildConverterBlocklyState(13, 2, false),
      rules: ['text_print'],
    },
  ],
};

// ==================== LANGKAH 1: RASAKAN ANOMALINYA ====================
export function StepRasakan({ modId, discovered, onDiscover }) {
  // State lokal per topik agar tiap adegan interaktif berjalan instan
  const [spriteX, setSpriteX] = useState(0);
  const [blocklyRan, setBlocklyRan] = useState(false);
  const [gateOp, setGateOp] = useState('>');
  const [useTotalCalc, setUseTotalCalc] = useState(false);
  const [slotPicked, setSlotPicked] = useState(null); // null | 'proc' | 'func'
  const [tempDenFixed, setTempDenFixed] = useState(false);
  const [bits, setBits] = useState([0, 0, 0, 0]);

  const markSolved = () => {
    sfx.ok();
    onDiscover?.();
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
      <div className="card tone-indigo tone-accent-left" style={{ borderLeftColor: 'var(--accent)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.5rem' }}>
          <span className="badge">
            {modId === 'A'
              ? 'Coba Kedua Platform Secara Langsung'
              : 'Coba Masalahnya'}
          </span>
          {discovered && (
            <span className="badge ok">
              <CheckCircle2 size={13} />
              <span>{modId === 'A' ? 'Perbedaan Terlihat!' : 'Berhasil Terpecahkan!'}</span>
            </span>
          )}
        </div>

        {/* --- TOPIK A: COBA LANGSUNG SCRATCH VS BLOCKLY BERDAMPINGAN --- */}
        {modId === 'A' && (
          <>
            <h3 style={{ margin: '0.2rem 0 0.25rem' }}>
              Klik &amp; Rasakan: Apa Hasil Mengklik Jalankan di Scratch vs Blockly?
            </h3>
            <p style={{ margin: '0 0 0.85rem', fontSize: '0.88rem', color: 'var(--muted)' }}>
              Coba tekan tombol <strong>Bendera Hijau</strong> di kiri (Scratch) dan <strong>Jalankan Blok</strong> di kanan (Blockly), lalu amati perbedaannya secara langsung!
            </p>
            <div className="two-col">
              {/* KARTU KIRI: SCRATCH */}
              <div className="tone-indigo" style={{ padding: '0.9rem', borderRadius: '14px', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
                  <span className="badge">
                    <Gamepad2 size={13} />
                    <span>Scratch (Animasi &amp; Panggung)</span>
                  </span>
                  {spriteX > 0 && <span className="badge ok">✓ Dijalankan</span>}
                </div>

                <div className="studio-stage-canvas" style={{ minHeight: '96px', cursor: 'default' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: '#1e3a8a', fontWeight: 700 }}>
                    <span>Stage + Backdrop</span>
                    <span>x = {spriteX}</span>
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                      transform: `translateX(${Math.min(112, spriteX * 1.6)}px)`,
                      transition: 'transform 0.25s ease',
                    }}
                  >
                    <ScratchCatSprite size={46} />
                    {spriteX > 0 && (
                      <span style={{ padding: '0.24rem 0.58rem', borderRadius: '999px', background: '#fff', border: '1px solid #93c5fd', fontSize: '0.76rem', fontWeight: 700, boxShadow: '0 2px 6px rgba(15,23,42,0.08)' }}>
                        &quot;Halo!&quot;
                      </span>
                    )}
                  </div>
                  <div style={{ fontSize: '0.72rem', color: '#166534', fontWeight: 600 }}>
                    Setiap diklik selalu maju +10 langkah (x = {spriteX}) · Tanpa kode teks
                  </div>
                </div>

                <BlocklySnap
                  presetId="k1-basic"
                  highlightRules={spriteX > 0 ? ['sc_move_steps', 'sc_say_secs'] : []}
                  scale={0.9}
                />

                <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    className="btn ok"
                    style={{ flex: '1 1 auto' }}
                    onClick={() => {
                      setSpriteX((prev) => (prev >= 70 ? 70 : prev + 10));
                      if (blocklyRan) markSolved();
                      else sfx.ok();
                    }}
                  >
                    <Play size={15} />
                    <span>{spriteX >= 70 ? 'Di Ujung Panggung (x=70)' : 'Klik Bendera Hijau (+10)'}</span>
                  </button>
                  {spriteX > 0 && (
                    <button
                      type="button"
                      className="btn"
                      onClick={() => {
                        sfx.click();
                        setSpriteX(0);
                      }}
                    >
                      Reset x=0
                    </button>
                  )}
                </div>
              </div>

              {/* KARTU KANAN: GOOGLE BLOCKLY */}
              <div className="tone-cyan" style={{ padding: '0.9rem', borderRadius: '14px', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
                  <span className="badge cyan">
                    <Code2 size={13} />
                    <span>Google Blockly (Logika &amp; Kode Teks)</span>
                  </span>
                  {blocklyRan && <span className="badge ok">✓ Dijalankan</span>}
                </div>

                <div style={{ padding: '0.65rem 0.78rem', borderRadius: '10px', background: '#0f172a', color: '#e2e8f0', minHeight: '96px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '0.35rem' }}>
                  <div style={{ fontSize: '0.7rem', color: '#67e8f9', fontWeight: 700 }}>
                    Terjemahan Otomatis Python &amp; Output Konsol
                  </div>
                  <pre className="mono" style={{ margin: 0, fontSize: '0.88rem', lineHeight: 1.55, color: blocklyRan ? '#a7f3d0' : '#94a3b8', whiteSpace: 'pre-wrap' }}>
                    {blocklyRan
                      ? 'pesan = "Halo!"\nprint(pesan)\n>>> Output: Halo!'
                      : '# Klik Jalankan untuk menerjemahkan blok ke kode Python'}
                  </pre>
                  <div style={{ fontSize: '0.72rem', color: '#94a3b8' }}>
                    Tanpa Stage/Sprite animasi
                  </div>
                </div>

                <BlocklySnap
                  presetId="k1-blockly-hello"
                  highlightRules={blocklyRan ? ['variables_set', 'text_print'] : []}
                  scale={0.9}
                />

                <button
                  type="button"
                  className="btn primary"
                  onClick={() => {
                    setBlocklyRan(true);
                    markSolved();
                  }}
                >
                  <Play size={15} />
                  <span>Jalankan Blok (Blockly)</span>
                </button>
              </div>
            </div>
          </>
        )}

        {/* --- TOPIK F: TAP E-WALLET / QRIS PAS Rp 5.000 (IF-ELSE) --- */}
        {modId === 'F' && (
          <>
            <h3 style={{ margin: '0.2rem 0 0.3rem' }}>Saldo E-Wallet / QRIS PAS Rp 5.000 — Kok Transaksi Gagal?!</h3>
            <p style={{ margin: '0 0 0.85rem', fontSize: '0.88rem', color: 'var(--muted)' }}>
              Total bayar parkir/jajan tepat <strong>Rp 5.000</strong> dan saldomu juga pas <strong>Rp 5.000</strong>. Ganti syarat sistemnya agar lolos:
            </p>
            <div className="two-col">
              <div style={{ padding: '0.95rem', borderRadius: '14px', border: '1px solid var(--border)', background: 'var(--surface-muted)' }}>
                <div className="mono" style={{ fontSize: '0.85rem', fontWeight: 700, marginBottom: '0.6rem' }}>
                  if saldo {gateOp} 5000:
                </div>
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    className={`btn ${gateOp === '>' ? 'primary' : ''}`}
                    onClick={() => {
                      sfx.err();
                      setGateOp('>');
                    }}
                  >
                    Pakai {'>'} (Lebih dari)
                  </button>
                  <button
                    type="button"
                    className={`btn ${gateOp === '>=' ? 'primary' : ''}`}
                    onClick={() => {
                      setGateOp('>=');
                      markSolved();
                    }}
                  >
                    Ubah ke {'≥'} (Lebih atau sama dengan)
                  </button>
                </div>
              </div>

              <div
                style={{
                  padding: '1rem',
                  borderRadius: '14px',
                  background: gateOp === '>=' ? 'var(--ok-soft)' : 'var(--err-soft)',
                  border: `1.5px solid ${gateOp === '>=' ? 'var(--ok)' : 'var(--err)'}`,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                }}
              >
                {gateOp === '>=' ? <Unlock size={28} color="#059669" /> : <Lock size={28} color="#dc2626" />}
                <div>
                  <strong style={{ color: gateOp === '>=' ? '#065f46' : '#991b1b', fontSize: '0.96rem' }}>
                    {gateOp === '>=' ? 'PALANG TERBUKA!' : 'PALANG GAGAL TERBUKA!'}
                  </strong>
                  <div style={{ fontSize: '0.83rem', color: 'var(--text)', marginTop: '0.2rem' }}>
                    {gateOp === '>='
                      ? 'Aha! 5000 >= 5000 bernilai BENAR — angka pas batas tetap diloloskan.'
                      : 'Mesin menguji 5000 > 5000 dan hasilnya SALAH karena 5.000 tidak lebih besar dari 5.000.'}
                  </div>
                </div>
              </div>
            </div>
          </>
        )}

        {/* --- TOPIK B: KALKULATOR RATA-RATA SKOR 198,33 --- */}
        {modId === 'B' && (
          <>
            <h3 style={{ margin: '0.2rem 0 0.3rem' }}>Skor 3 Ronde (80, 90, 85) Kok Rata-Ratanya Jadi 198,33?!</h3>
            <p style={{ margin: '0 0 0.85rem', fontSize: '0.88rem', color: 'var(--muted)' }}>
              Cek apa yang bikin skor rata-rata tembus 100! Klik kedua versi rumus di bawah untuk melihat perbedaannya:
            </p>
            <div className="two-col">
              <div style={{ padding: '0.95rem', borderRadius: '14px', border: '1px solid var(--border)', background: 'var(--surface-muted)', display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                <button
                  type="button"
                  className={`lkpd-chip ${!useTotalCalc ? 'selected' : ''}`}
                  onClick={() => {
                    sfx.err();
                    setUseTotalCalc(false);
                  }}
                >
                  <span className="mono">80 + 90 + 85 ÷ 3</span>
                </button>
                <button
                  type="button"
                  className={`lkpd-chip ${useTotalCalc ? 'selected' : ''}`}
                  onClick={() => {
                    setUseTotalCalc(true);
                    markSolved();
                  }}
                >
                  <span className="mono">total = 80 + 90 + 85 → total ÷ 3</span>
                </button>
              </div>
              <div
                style={{
                  padding: '1rem',
                  borderRadius: '14px',
                  background: useTotalCalc ? 'var(--ok-soft)' : 'var(--err-soft)',
                  border: `1.5px solid ${useTotalCalc ? 'var(--ok)' : 'var(--err)'}`,
                }}
              >
                <div className="mono" style={{ fontSize: '1.65rem', fontWeight: 800, color: useTotalCalc ? '#065f46' : '#991b1b' }}>
                  {useTotalCalc ? '85' : '198,33'}
                </div>
                <div style={{ fontSize: '0.84rem', marginTop: '0.3rem', lineHeight: 1.48 }}>
                  {useTotalCalc
                    ? 'Aha! Setelah dijumlahkan dulu ke variabel total (255), baru dibagi 3 sehingga hasilnya tepat 85!'
                    : 'Tanpa wadah total/kurung, pembagian (85 ÷ 3 = 28,33) dikerjakan lebih dulu daripada tambah (+), sesuai aturan KABATAKU!'}
                </div>
              </div>
            </div>
          </>
        )}

        {/* --- TOPIK C: PASANG BLOK FUNGSI VS PROSEDUR KE + ONGKIR --- */}
        {modId === 'C' && (
          <>
            <h3 style={{ margin: '0.2rem 0 0.3rem' }}>Mengapa Hanya Salah Satu Blok yang Bisa Masuk ke `+ Ongkir Rp 8.000`?</h3>
            <p style={{ margin: '0 0 0.85rem', fontSize: '0.88rem', color: 'var(--muted)' }}>
              Target kita: menghitung <code className="mono">total = [ ___ ] + 8.000</code>. Coba klik kedua modul berikut untuk memasangnya:
            </p>
            <div className="two-col">
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                <button
                  type="button"
                  className="btn"
                  style={{
                    justifyContent: 'space-between',
                    borderRadius: '8px',
                    background: slotPicked === 'proc' ? 'var(--err-soft)' : '#fdf2f8',
                    borderColor: '#f472b6',
                    color: '#831843',
                  }}
                  onClick={() => {
                    sfx.err();
                    setSlotPicked('proc');
                  }}
                >
                  <span className="mono">bunyikanNotifikasi()</span>
                  <span className="badge warn">Takik Datar (Prosedur)</span>
                </button>
                <button
                  type="button"
                  className="btn"
                  style={{
                    justifyContent: 'space-between',
                    borderRadius: '999px 8px 8px 999px',
                    background: slotPicked === 'func' ? 'var(--ok-soft)' : '#f5f3ff',
                    borderColor: '#9333ea',
                    color: '#4c1d95',
                  }}
                  onClick={() => {
                    setSlotPicked('func');
                    markSolved();
                  }}
                >
                  <span className="mono">◂ hitungDiskon(50rb, 10rb)</span>
                  <span className="badge" style={{ background: '#ede9fe', color: '#6d28d9' }}>Tonjolan Output (Fungsi)</span>
                </button>
              </div>

              <div
                style={{
                  padding: '1rem',
                  borderRadius: '14px',
                  background: slotPicked === 'func' ? 'var(--ok-soft)' : slotPicked === 'proc' ? 'var(--err-soft)' : '#faf5ff',
                  border: `1.5px solid ${slotPicked === 'func' ? 'var(--ok)' : slotPicked === 'proc' ? 'var(--err)' : '#c4b5fd'}`,
                }}
              >
                <div className="mono" style={{ fontSize: '0.9rem', fontWeight: 700, marginBottom: '0.35rem' }}>
                  {slotPicked === 'func'
                    ? 'total = 40.000 + 8.000 = Rp 48.000 ✓'
                    : slotPicked === 'proc'
                    ? '✗ Ditolak: Prosedur tidak mengembalikan angka!'
                    : 'total = [ Pilih blok di kiri ] + 8.000'}
                </div>
                <div style={{ fontSize: '0.84rem', lineHeight: 1.5 }}>
                  {slotPicked === 'func'
                    ? 'Aha! Fungsi punya tonjolan output karena menghasilkan nilai kembali (return = 40.000) yang bisa dijumlahkan lagi!'
                    : slotPicked === 'proc'
                    ? 'Blok Prosedur hanya menjalankan bunyi/cetak ke layar tanpa nilai kembalian (None/void), sehingga tidak bisa masuk ke penjumlahan.'
                    : 'Coba klik kedua blok di sebelah kiri untuk merasakan perbedaan bentuk sambungannya.'}
                </div>
              </div>
            </div>
          </>
        )}

        {/* --- TOPIK D: TERMOMETER SENSOR SUHU 87.56°F --- */}
        {modId === 'D' && (
          <>
            <h3 style={{ margin: '0.2rem 0 0.3rem' }}>Sensor Suhu Air Mendidih 100°C Kok Kebaca Cuma 87,56°F?!</h3>
            <p style={{ margin: '0 0 0.85rem', fontSize: '0.88rem', color: 'var(--muted)' }}>
              Di aplikasi luar negeri, 100°C mestinya terbaca <strong>212°F</strong>. Pecahan pengali di rumus tertukar — klik versi yang benar:
            </p>
            <div className="two-col">
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                <button
                  type="button"
                  className={`lkpd-chip ${!tempDenFixed ? 'selected' : ''}`}
                  onClick={() => {
                    sfx.err();
                    setTempDenFixed(false);
                  }}
                >
                  <span className="mono">100 × (5 ÷ 9) + 32  ← Rasio Terbalik</span>
                </button>
                <button
                  type="button"
                  className={`lkpd-chip ${tempDenFixed ? 'selected' : ''}`}
                  onClick={() => {
                    setTempDenFixed(true);
                    markSolved();
                  }}
                >
                  <span className="mono">100 × (9 ÷ 5) + 32  ← Tukar ke 9 ÷ 5</span>
                </button>
              </div>
              <div
                style={{
                  padding: '1rem',
                  borderRadius: '14px',
                  background: tempDenFixed ? 'var(--ok-soft)' : 'var(--err-soft)',
                  border: `1.5px solid ${tempDenFixed ? 'var(--ok)' : 'var(--err)'}`,
                }}
              >
                <div className="mono" style={{ fontSize: '1.55rem', fontWeight: 800, color: tempDenFixed ? '#065f46' : '#991b1b' }}>
                  {tempDenFixed ? '212°F ✓' : '87,56°F ✗'}
                </div>
                <div style={{ fontSize: '0.84rem', marginTop: '0.3rem', lineHeight: 1.48 }}>
                  {tempDenFixed
                    ? 'Aha! Rentang 0–100°C (100 skala) sebanding 32–212°F (180 skala), sehingga rasio skala yang benar adalah 180/100 = 9 ÷ 5.'
                    : 'Pecahan 5 ÷ 9 adalah kebalikannya (untuk F → C), sehingga suhu air mendidih terbaca keliru!'}
                </div>
              </div>
            </div>
          </>
        )}

        {/* --- TOPIK E: NYALAKAN SAKLAR 8-4-2-1 MEMBENTUK 13 --- */}
        {modId === 'E' && (() => {
          const weights = [8, 4, 2, 1];
          const sum = bits.reduce((acc, b, idx) => acc + (b ? weights[idx] : 0), 0);
          const is13 = sum === 13;
          return (
            <>
              <h3 style={{ margin: '0.2rem 0 0.3rem' }}>Komputer Hanya Mengenal 0 dan 1 — Bagaimana Ia Menyimpan Angka 13?</h3>
              <p style={{ margin: '0 0 0.85rem', fontSize: '0.88rem', color: 'var(--muted)' }}>
                Klik saklar lampu di bawah hingga jumlah bobot yang menyala tepat <strong>13</strong>:
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: '0.5rem', marginBottom: '0.75rem' }}>
                {weights.map((w, idx) => {
                  const on = bits[idx] === 1;
                  return (
                    <button
                      key={w}
                      type="button"
                      onClick={() => {
                        const next = [...bits];
                        next[idx] = on ? 0 : 1;
                        setBits(next);
                        const nextSum = next.reduce((acc, b, i) => acc + (b ? weights[i] : 0), 0);
                        if (nextSum === 13) markSolved();
                        else sfx.click();
                      }}
                      style={{
                        padding: '0.68rem 0.45rem',
                        borderRadius: '13px',
                        border: `1.5px solid ${on ? '#d97706' : '#c5d2f6'}`,
                        background: on
                          ? 'linear-gradient(155deg, #fef0c0 0%, #fde08d 100%)'
                          : 'linear-gradient(155deg, #ffffff 0%, #f4f7ff 100%)',
                        boxShadow: on
                          ? '0 8px 18px -8px rgba(217, 119, 6, 0.38)'
                          : '0 3px 8px -6px rgba(79, 70, 229, 0.14)',
                        cursor: 'pointer',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: '0.22rem',
                        transition: 'all 0.15s ease',
                      }}
                    >
                      <span style={{ fontSize: '0.72rem', fontWeight: 700, color: on ? '#78350f' : 'var(--muted)' }}>
                        Bobot {w}
                      </span>
                      <span className="mono" style={{ fontSize: '1.35rem', fontWeight: 800, color: on ? '#92400e' : '#64748b' }}>
                        {on ? 1 : 0}
                      </span>
                      <span
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.26rem',
                          padding: '0.12rem 0.48rem',
                          borderRadius: '999px',
                          fontSize: '0.66rem',
                          fontWeight: 800,
                          background: on ? '#b45309' : '#e2e8f0',
                          color: on ? '#ffffff' : '#475569',
                        }}
                      >
                        <span
                          style={{
                            width: '6px',
                            height: '6px',
                            borderRadius: '999px',
                            background: on ? '#fde047' : '#94a3b8',
                          }}
                        />
                        {on ? 'ON' : 'OFF'}
                      </span>
                    </button>
                  );
                })}
              </div>
              <div
                style={{
                  padding: '0.75rem 0.9rem',
                  borderRadius: '12px',
                  background: is13 ? 'var(--ok-soft)' : 'var(--surface-muted)',
                  border: `1.5px solid ${is13 ? 'var(--ok)' : 'var(--border)'}`,
                  fontSize: '0.85rem',
                }}
              >
                <strong className="mono">
                  {bits.join('')}₂ = {sum}₁₀
                </strong>{' '}
                —{' '}
                {is13
                  ? 'Aha! 8 + 4 + 0 + 1 = 13 (1101₂). Sekarang mari kita lihat bagaimana blok loop membongkarnya!'
                  : `Target saat ini 13 (baru terkumpul ${sum}). Coba nyalakan kombinasi saklar 8, 4, dan 1.`}
              </div>
            </>
          );
        })()}
      </div>
    </div>
  );
}

// ==================== PETA LAYAR & KATEGORI KHUSUS MATERI 1 (A) ====================
function StudioExplorerA({ onExplored }) {
  const [studioTab, setStudioTab] = useState('scratch'); // 'scratch' | 'blockly' | 'compare'
  const [selScratch, setSelScratch] = useState({ kind: 'part', key: 'Stage' });
  const [selBlockly, setSelBlockly] = useState({ kind: 'part', key: 'Toolbox' });

  const pickScratch = (kind, key) => {
    sfx.click();
    setSelScratch({ kind, key });
    onExplored?.();
  };

  const pickBlockly = (kind, key) => {
    sfx.click();
    setSelBlockly({ kind, key });
    onExplored?.();
  };

  const activeScratchInfo =
    selScratch.kind === 'cat'
      ? (() => {
          const catObj = SCRATCH_CATEGORIES.find((c) => c.cat === selScratch.key) || SCRATCH_CATEGORIES[0];
          return { title: `Kategori Blok: ${catObj.cat}`, tag: '1 dari 9 Kategori Scratch', desc: catObj.func, color: catObj.color };
        })()
      : (() => {
          const p = SCRATCH_STUDIO_LOOKUP[selScratch.key] || SCRATCH_INTERFACE_PARTS[0];
          return { title: `Bagian Layar: ${p.name}`, tag: p.tag, desc: p.func, color: '#4f46e5' };
        })();

  const activeBlocklyInfo =
    selBlockly.kind === 'cat'
      ? (() => {
          const catObj = BLOCKLY_CATEGORIES.find((c) => c.cat === selBlockly.key) || BLOCKLY_CATEGORIES[0];
          return { title: `Kategori Blok: ${catObj.cat}`, tag: '1 dari 7 Kategori Blockly', desc: catObj.func, color: catObj.color };
        })()
      : (() => {
          const p = BLOCKLY_INTERFACE_PARTS[selBlockly.key] || BLOCKLY_INTERFACE_PARTS.Toolbox;
          return { title: p.name, tag: p.tag, desc: p.func, color: '#0891b2' };
        })();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
        <span className="badge cyan">Peta Layar &amp; Kategori Blok</span>
        <div style={{ display: 'flex', gap: '0.38rem', flexWrap: 'wrap' }}>
          {[
            { id: 'scratch', label: '1. Layar Scratch (8 Bagian + 9 Blok)' },
            { id: 'blockly', label: '2. Layar Blockly (4 Bagian + 7 Blok)' },
            { id: 'compare', label: '3. Tabel Perbedaan' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              className={`btn btn-compact ${studioTab === t.id ? 'primary' : ''}`}
              onClick={() => {
                sfx.click();
                setStudioTab(t.id);
                onExplored?.();
              }}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* TAB 1: MINI STUDIO SCRATCH YANG BISA DIKLIK LANGSUNG */}
      {studioTab === 'scratch' && (
        <div className="studio-shell">
          <div className="studio-top-bar">
            <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
              <button
                type="button"
                className={`studio-zone-pill ${selScratch.key === 'Code Area / Workspace' ? 'is-selected' : ''}`}
                onClick={() => pickScratch('part', 'Code Area / Workspace')}
              >
                <Code2 size={13} />
                <span>Code</span>
              </button>
              <button
                type="button"
                className={`studio-zone-pill ${selScratch.key === 'Costume' ? 'is-selected' : ''}`}
                onClick={() => pickScratch('part', 'Costume')}
              >
                <Layers size={13} />
                <span>Costumes</span>
              </button>
              <button
                type="button"
                className={`studio-zone-pill ${selScratch.key === 'Sound' ? 'is-selected' : ''}`}
                onClick={() => pickScratch('part', 'Sound')}
              >
                <Volume2 size={13} />
                <span>Sounds</span>
              </button>
            </div>
            <span style={{ fontSize: '0.76rem', color: 'var(--muted)' }}>
              Klik langsung bagian layar atau warna kategori di bawah untuk melihat fungsinya
            </span>
          </div>

          <div className="studio-grid-scratch">
            {/* PANE 1: BLOCKS PALETTE + 9 KATEGORI */}
            <div className={`studio-pane ${selScratch.key === 'Blocks Palette' || selScratch.kind === 'cat' ? 'is-selected' : ''}`}>
              <button type="button" className="studio-pane-head" onClick={() => pickScratch('part', 'Blocks Palette')}>
                <span>Blocks Palette</span>
                <span className="badge">9 Blok</span>
              </button>
              <div className="studio-cat-pills">
                {SCRATCH_CATEGORIES.map((c) => {
                  const active = selScratch.kind === 'cat' && selScratch.key === c.cat;
                  return (
                    <button
                      key={c.cat}
                      type="button"
                      className={`studio-cat-chip ${active ? 'is-selected' : ''}`}
                      onClick={() => pickScratch('cat', c.cat)}
                    >
                      <span style={{ width: '9px', height: '9px', borderRadius: '999px', background: c.color }} />
                      <span>{c.cat}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* PANE 2: CODE AREA / WORKSPACE */}
            <div
              className={`studio-pane ${selScratch.key === 'Code Area / Workspace' ? 'is-selected' : ''}`}
              onClick={() => pickScratch('part', 'Code Area / Workspace')}
              style={{ cursor: 'pointer' }}
            >
              <div className="studio-pane-head">
                <span>Code Area / Workspace</span>
                <span className="badge ok">Kanvas Puzzle</span>
              </div>
              <BlocklySnap presetId="k1-basic" scale={0.9} />
            </div>

            {/* PANE 3: STAGE, SPRITE, BACKDROP & SPRITE LIST */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <div
                className={`studio-stage-canvas ${['Stage', 'Sprite', 'Backdrop'].includes(selScratch.key) ? 'is-selected' : ''}`}
                onClick={() => pickScratch('part', 'Stage')}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.3rem', flexWrap: 'wrap' }}>
                  <span style={{ fontSize: '0.73rem', fontWeight: 800, color: '#1e3a8a' }}>Stage</span>
                  <button
                    type="button"
                    className={`studio-zone-pill ${selScratch.key === 'Backdrop' ? 'is-selected' : ''}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      pickScratch('part', 'Backdrop');
                    }}
                  >
                    Backdrop (Latar)
                  </button>
                </div>
                <div style={{ display: 'flex', justifyContent: 'center', padding: '0.2rem 0' }}>
                  <button
                    type="button"
                    className={`studio-zone-pill ${selScratch.key === 'Sprite' ? 'is-selected' : ''}`}
                    style={{ padding: '0.25rem 0.55rem', gap: '0.35rem', alignItems: 'center' }}
                    onClick={(e) => {
                      e.stopPropagation();
                      pickScratch('part', 'Sprite');
                    }}
                  >
                    <ScratchCatSprite size={34} />
                    <span>Sprite (Kucing)</span>
                  </button>
                </div>
              </div>

              <div
                className={`studio-pane ${selScratch.key === 'Sprite List' ? 'is-selected' : ''}`}
                onClick={() => pickScratch('part', 'Sprite List')}
                style={{ cursor: 'pointer', padding: '0.48rem 0.6rem' }}
              >
                <div className="studio-pane-head">
                  <span>Sprite List</span>
                  <span className="badge">Daftar Objek</span>
                </div>
                <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap', fontSize: '0.75rem' }}>
                  <span className="badge" style={{ gap: '0.28rem' }}>
                    <ScratchCatSprite size={16} />
                    <span>Kucing</span>
                  </span>
                  <span className="badge">⭐ Bintang</span>
                </div>
              </div>
            </div>
          </div>

          <div className="studio-spotlight">
            <div>
              <span className="badge" style={{ background: `${activeScratchInfo.color}18`, color: activeScratchInfo.color }}>
                {activeScratchInfo.tag}
              </span>
              <h4 style={{ margin: '0.25rem 0 0.15rem', fontSize: '0.96rem' }}>{activeScratchInfo.title}</h4>
              <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text)' }}>{activeScratchInfo.desc}</p>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: MINI STUDIO GOOGLE BLOCKLY YANG BISA DIKLIK LANGSUNG */}
      {studioTab === 'blockly' && (
        <div className="studio-shell">
          <div className="studio-top-bar">
            <strong style={{ fontSize: '0.84rem' }}>Antarmuka Google Blockly (Fokus Logika &amp; Kode Teks)</strong>
            <span style={{ fontSize: '0.76rem', color: 'var(--muted)' }}>
              Klik Toolbox, 7 kategori blok, Workspace, Trashcan, atau Panel Kode Python
            </span>
          </div>

          <div className="studio-grid-blockly">
            {/* PANE 1: TOOLBOX 7 KATEGORI */}
            <div className={`studio-pane ${selBlockly.key === 'Toolbox' || selBlockly.kind === 'cat' ? 'is-selected' : ''}`}>
              <button type="button" className="studio-pane-head" onClick={() => pickBlockly('part', 'Toolbox')}>
                <span>Toolbox Blockly</span>
                <span className="badge cyan">7 Blok</span>
              </button>
              <div className="studio-cat-pills">
                {BLOCKLY_CATEGORIES.map((c) => {
                  const active = selBlockly.kind === 'cat' && selBlockly.key === c.cat;
                  return (
                    <button
                      key={c.cat}
                      type="button"
                      className={`studio-cat-chip ${active ? 'is-selected' : ''}`}
                      onClick={() => pickBlockly('cat', c.cat)}
                    >
                      <span style={{ width: '9px', height: '9px', borderRadius: '3px', background: c.color }} />
                      <span>{c.cat}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* PANE 2: WORKSPACE + TRASHCAN */}
            <div
              className={`studio-pane ${['Workspace', 'Trashcan'].includes(selBlockly.key) ? 'is-selected' : ''}`}
              onClick={() => pickBlockly('part', 'Workspace')}
              style={{ cursor: 'pointer', justifyContent: 'space-between' }}
            >
              <div className="studio-pane-head">
                <span>Workspace Area</span>
                <span className="badge">Sudut Siku (Thrasos)</span>
              </div>
              <BlocklySnap presetId="k1-blockly-hello" scale={0.9} />
              <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                <button
                  type="button"
                  className={`studio-zone-pill ${selBlockly.key === 'Trashcan' ? 'is-selected' : ''}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    pickBlockly('part', 'Trashcan');
                  }}
                >
                  <Trash2 size={13} />
                  <span>Trashcan</span>
                </button>
              </div>
            </div>

            {/* PANE 3: PANEL KODE PYTHON / JS */}
            <div
              className={`studio-pane ${selBlockly.key === 'CodePanel' ? 'is-selected' : ''}`}
              onClick={() => pickBlockly('part', 'CodePanel')}
              style={{ cursor: 'pointer', background: '#0f172a', color: '#e2e8f0' }}
            >
              <div className="studio-pane-head" style={{ color: '#67e8f9' }}>
                <span>Panel Kode Teks</span>
                <span className="badge">Python / JS</span>
              </div>
              <pre className="mono" style={{ margin: 0, fontSize: '0.88rem', lineHeight: 1.55, color: '#a7f3d0', whiteSpace: 'pre-wrap' }}>
                {'pesan = "Halo!"\nprint(pesan)'}
              </pre>
              <span style={{ fontSize: '0.73rem', color: '#94a3b8' }}>
                Blok otomatis menjadi kode teks asli (tanpa Stage/Sprite)
              </span>
            </div>
          </div>

          <div className="studio-spotlight">
            <div>
              <span className="badge" style={{ background: `${activeBlocklyInfo.color}18`, color: activeBlocklyInfo.color }}>
                {activeBlocklyInfo.tag}
              </span>
              <h4 style={{ margin: '0.25rem 0 0.15rem', fontSize: '0.96rem' }}>{activeBlocklyInfo.title}</h4>
              <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text)' }}>{activeBlocklyInfo.desc}</p>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: RINGKASAN PERBEDAAN CEPAT */}
      {studioTab === 'compare' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <div className="tbl-wrap">
            <table className="mpi-tbl">
              <thead>
                <tr>
                  <th>Aspek Perbandingan</th>
                  <th>Scratch</th>
                  <th>Google Blockly</th>
                </tr>
              </thead>
              <tbody>
                {SCRATCH_VS_BLOCKLY.map((row) => (
                  <tr key={row.aspek}>
                    <td><strong>{row.aspek}</strong></td>
                    <td>{row.scratch}</td>
                    <td>{row.blockly}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="two-col">
            <div style={{ padding: '0.72rem 0.85rem', borderRadius: '12px', background: '#eef2ff', border: '1px solid #c7d2fe', fontSize: '0.83rem' }}>
              <strong style={{ color: '#3730a3' }}>Kapan Pilih Scratch?</strong>
              <div>Saat membuat animasi cerita, gim karakter bergerak, musik/suara, atau proyek multimedia di Stage.</div>
            </div>
            <div style={{ padding: '0.72rem 0.85rem', borderRadius: '12px', background: '#ecfeff', border: '1px solid #a5f3fc', fontSize: '0.83rem' }}>
              <strong style={{ color: '#155e75' }}>Kapan Pilih Blockly?</strong>
              <div>Saat berlatih algoritma murni (logika, perhitungan, loop, fungsi) dan belajar transisi menuju Python/JavaScript.</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ==================== LANGKAH 2: BONGKAR KONSEP <-> BLOK TERSINKRON ====================
function BongkarTopicA({ onExplored }) {
  return (
    <div className="card" style={{ borderLeft: '4px solid var(--cyan)' }}>
      <StudioExplorerA onExplored={onExplored} />
    </div>
  );
}

function BongkarGuided({ modId, onExplored, onOpenSimulation }) {
  const [mode, setMode] = useState('guided'); // 'guided' (Lihat caranya) | 'explore' (Coba sendiri)
  const [stepIdx, setStepIdx] = useState(0);
  const [speakingStep, setSpeakingStep] = useState(false);

  useEffect(() => {
    stopSpeech();
    setSpeakingStep(false);
    return () => stopSpeech();
  }, [modId, stepIdx, mode]);

  // State eksplorasi interaktif Coba Sendiri per topik
  const [valF, setValF] = useState(75);
  const [opF, setOpF] = useState('GTE');

  const [bN1, setBN1] = useState(80);
  const [bN2, setBN2] = useState(90);
  const [bN3, setBN3] = useState(85);
  const [bUseTotal, setBUseTotal] = useState(true);
  const [students, setStudents] = useState(17);

  const [cKind, setCKind] = useState('func'); // 'func' | 'proc'
  const [cP, setCP] = useState(10);
  const [cL, setCL] = useState(5);

  const [dTemp, setDTemp] = useState(30);
  const [eNum, setENum] = useState(13);
  const [eBase, setEBase] = useState(2);

  const steps = GUIDED_BONGKAR[modId] || GUIDED_BONGKAR.F;
  const activeStep = steps[Math.min(stepIdx, steps.length - 1)];

  const liveBlockState = useMemo(() => {
    if (mode === 'guided') return activeStep.state;
    if (modId === 'F') return buildIfElseState(valF, 75, opF);
    if (modId === 'B') return buildAverageBlocklyState(bN1, bN2, bN3, bUseTotal);
    if (modId === 'C') {
      return cKind === 'func'
        ? buildFuncLuasState(cP, cL, 'MULTIPLY')
        : undefined;
    }
    if (modId === 'D') return buildTempBlocklyState(dTemp, 9, 5, 'ADD');
    if (modId === 'E') return buildConverterBlocklyState(eNum, eBase, false);
    return undefined;
  }, [mode, activeStep, modId, valF, opF, bN1, bN2, bN3, bUseTotal, cKind, cP, cL, dTemp, eNum, eBase]);

  const livePresetId =
    modId === 'F'
      ? 'k2-blockly-ifelse'
      : modId === 'B'
      ? 'k3b-average-blockly'
      : modId === 'C'
      ? cKind === 'proc' && mode === 'explore'
        ? 'k4d-proc-blockly'
        : 'k4a-func-rect'
      : modId === 'D'
      ? 'k5b-temp-blockly'
      : 'k6a-bin-blockly';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
      <div className="card tone-cyan tone-accent-left" style={{ borderLeftColor: 'var(--cyan)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.7rem' }}>
          <span className="badge cyan">Cara Kerja Blok &amp; Kode</span>
          <div className="seg-bar" role="tablist" aria-label="Pilih cara belajar blok">
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'guided'}
              className={`seg-btn ${mode === 'guided' ? 'active' : ''}`}
              onClick={() => {
                sfx.click();
                setMode('guided');
              }}
            >
              <Eye size={14} />
              <span>Lihat Caranya (Langkah 1–{steps.length})</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'explore'}
              className={`seg-btn ${mode === 'explore' ? 'active' : ''}`}
              onClick={() => {
                sfx.click();
                setMode('explore');
                onExplored?.();
              }}
            >
              <Sliders size={14} />
              <span>Coba Ubah Sendiri</span>
            </button>
          </div>
        </div>

        {/* MODE 1: LIHAT CARANYA (VISUAL + BLOK MENYALA BERSAMAAN) */}
        {mode === 'guided' && (
          <div className="bongkar-split">
            <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '0.7rem', padding: '0.9rem', borderRadius: '14px', background: '#ffffff', border: '1.5px solid #7ee3f5' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap', marginBottom: '0.4rem' }}>
                  <span className="badge">{activeStep.title}</span>
                  {isTtsSupported() && (
                    <button
                      type="button"
                      className="btn btn-compact"
                      style={{ minHeight: '2rem', padding: '0.2rem 0.55rem', fontSize: '0.74rem' }}
                      aria-label={speakingStep ? 'Hentikan suara penjelasan' : 'Dengarkan penjelasan langkah ini'}
                      onClick={() => {
                        sfx.click();
                        if (speakingStep) {
                          stopSpeech();
                          setSpeakingStep(false);
                        } else {
                          setSpeakingStep(true);
                          speakId(
                            `${activeStep.visualTitle}. ${activeStep.visualNote} ${activeStep.blockNote}`,
                            () => setSpeakingStep(false)
                          );
                        }
                      }}
                    >
                      {speakingStep ? <VolumeX size={13} /> : <Volume2 size={13} />}
                      <span>{speakingStep ? 'Stop Suara' : 'Dengarkan'}</span>
                    </button>
                  )}
                </div>
                <h4 style={{ margin: '0.2rem 0 0.35rem', fontSize: '1rem' }}>{activeStep.visualTitle}</h4>
                <p style={{ margin: '0 0 0.55rem', fontSize: '0.84rem', color: 'var(--muted)', lineHeight: 1.5 }}>
                  {activeStep.visualNote}
                </p>
                <div style={{ padding: '0.58rem 0.75rem', borderRadius: '10px', background: '#fff1f2', border: '1.5px solid #fda4af', fontSize: '0.82rem', color: '#9f1239', fontWeight: 600 }}>
                  Sorotan Blok: {activeStep.blockNote}
                </div>
                <pre className="code-pre" style={{ marginTop: '0.6rem', padding: '0.55rem 0.75rem' }}>
                  <code>{activeStep.pyLines.join('\n')}</code>
                </pre>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className="btn btn-compact"
                  disabled={stepIdx === 0}
                  onClick={() => {
                    sfx.click();
                    setStepIdx((s) => Math.max(0, s - 1));
                  }}
                >
                  ← Sebelumnya
                </button>
                <span className="mono" style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--muted)' }}>
                  {stepIdx + 1} / {steps.length}
                </span>
                <button
                  type="button"
                  className="btn btn-compact primary"
                  onClick={() => {
                    sfx.ok();
                    onExplored?.();
                    setStepIdx((s) => (s + 1) % steps.length);
                  }}
                >
                  {stepIdx + 1 < steps.length ? 'Berikutnya →' : 'Ulang Langkah 1'}
                </button>
              </div>
            </div>

            <div style={{ minWidth: 0 }}>
              <div style={{ fontSize: '0.79rem', fontWeight: 700, color: 'var(--muted)', marginBottom: '0.35rem' }}>
                Blok yang Aktif Menyala:
              </div>
              <BlocklySnap
                presetId={livePresetId}
                stateOverride={liveBlockState}
                highlightRules={activeStep.rules}
                scale={0.9}
              />
            </div>
          </div>
        )}

        {/* MODE 2: COBA SENDIRI (KONTROL KONKRET <-> BLOK UPDATE LIVE) */}
        {mode === 'explore' && (
          <div className="bongkar-split">
            <div style={{ padding: '0.9rem', borderRadius: '14px', background: '#ffffff', border: '1.5px solid #7ee3f5', display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              {modId === 'A' && (
                <>
                  <strong style={{ fontSize: '0.92rem' }}>Bandingkan Langsung Wujud Scratch vs Blockly:</strong>
                  <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                    <button
                      type="button"
                      className={`sim-preset-chip ${platA === 'scratch' ? 'active' : ''}`}
                      onClick={() => {
                        sfx.click();
                        setPlatA('scratch');
                        onExplored?.();
                      }}
                    >
                      Wujud Scratch (Stage &amp; Sprite)
                    </button>
                    <button
                      type="button"
                      className={`sim-preset-chip ${platA === 'blockly' ? 'active' : ''}`}
                      onClick={() => {
                        sfx.click();
                        setPlatA('blockly');
                        onExplored?.();
                      }}
                    >
                      Wujud Google Blockly (Logika &amp; Python)
                    </button>
                  </div>
                  {platA === 'scratch' && (
                    <label style={{ fontSize: '0.83rem', fontWeight: 600 }}>
                      Langkah Sprite (<span className="mono">move {stepsA} steps</span>):
                      <input
                        type="range"
                        min={10}
                        max={80}
                        step={5}
                        value={stepsA}
                        onChange={(e) => {
                          setStepsA(Number(e.target.value));
                          onExplored?.();
                        }}
                        style={{ width: '100%' }}
                      />
                    </label>
                  )}
                  <label style={{ fontSize: '0.83rem', fontWeight: 600 }}>
                    Teks Sapaan:
                    <input
                      type="text"
                      className="field-input"
                      value={msgA}
                      onChange={(e) => {
                        setMsgA(e.target.value);
                        onExplored?.();
                      }}
                    />
                  </label>
                  {platA === 'blockly' ? (
                    <pre className="code-pre" style={{ margin: 0, padding: '0.55rem 0.75rem' }}>
                      <code>{`# Terjemahan Python Otomatis:\npesan = ${JSON.stringify(msgA)}\nprint(pesan)`}</code>
                    </pre>
                  ) : (
                    <div className="badge ok" style={{ alignSelf: 'flex-start' }}>
                      Sprite maju {stepsA} langkah sambil menyapa &quot;{msgA}&quot; (tanpa kode teks)
                    </div>
                  )}
                </>
              )}

              {modId === 'F' && (
                <>
                  <strong style={{ fontSize: '0.92rem' }}>Uji Angka Batas KKM (75) &amp; Bandingkan Operator:</strong>
                  <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                    {[
                      { v: 74, label: '74 (Di bawah batas)' },
                      { v: 75, label: '75 (Tepat batas!)' },
                      { v: 80, label: '80 (Di atas batas)' },
                    ].map((it) => (
                      <button
                        key={it.v}
                        type="button"
                        className={`sim-preset-chip ${valF === it.v ? 'active' : ''}`}
                        onClick={() => {
                          sfx.click();
                          setValF(it.v);
                          onExplored?.();
                        }}
                      >
                        {it.label}
                      </button>
                    ))}
                  </div>
                  <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                    {['GTE', 'GT'].map((o) => (
                      <button
                        key={o}
                        type="button"
                        className={`sim-preset-chip ${opF === o ? 'active' : ''}`}
                        onClick={() => {
                          sfx.click();
                          setOpF(o);
                          onExplored?.();
                        }}
                      >
                        Operator: {o === 'GTE' ? '>=' : '>'}
                      </button>
                    ))}
                  </div>
                  <div className="badge ok" style={{ alignSelf: 'flex-start' }}>
                    Keluaran: {(opF === 'GTE' ? valF >= 75 : valF > 75) ? 'Lulus' : 'Belum Lulus'}
                  </div>
                  {onOpenSimulation && (
                    <button
                      type="button"
                      className="btn btn-compact"
                      onClick={() => {
                        sfx.click();
                        onOpenSimulation('ifelse', 'k2-blockly-ifelse');
                      }}
                    >
                      <FlaskConical size={14} />
                      <span>Eksperimen Bebas di Simulasi If–Else</span>
                    </button>
                  )}
                </>
              )}

              {modId === 'B' && (
                <>
                  <strong style={{ fontSize: '0.92rem' }}>
                    Ubah 3 Nilai &amp; Cek Efek Wadah <code className="mono">total</code>:
                  </strong>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '0.4rem' }}>
                    {[
                      { label: 'Nilai 1', v: bN1, set: setBN1 },
                      { label: 'Nilai 2', v: bN2, set: setBN2 },
                      { label: 'Nilai 3', v: bN3, set: setBN3 },
                    ].map((it) => (
                      <label key={it.label} style={{ fontSize: '0.76rem', fontWeight: 600 }}>
                        {it.label}
                        <input
                          type="number"
                          className="field-input"
                          value={it.v}
                          onChange={(e) => {
                            it.set(Number(e.target.value) || 0);
                            onExplored?.();
                          }}
                        />
                      </label>
                    ))}
                  </div>
                  <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                    <button
                      type="button"
                      className={`sim-preset-chip ${bUseTotal ? 'active' : ''}`}
                      onClick={() => {
                        sfx.ok();
                        setBUseTotal(true);
                      }}
                    >
                      Pakai `total ÷ 3` ({((bN1 + bN2 + bN3) / 3).toFixed(2)})
                    </button>
                    <button
                      type="button"
                      className={`sim-preset-chip ${!bUseTotal ? 'active' : ''}`}
                      onClick={() => {
                        sfx.err();
                        setBUseTotal(false);
                      }}
                    >
                      Tanpa Kurung ({(bN1 + bN2 + bN3 / 3).toFixed(2)})
                    </button>
                  </div>
                  <div style={{ borderTop: '1px dashed var(--border)', paddingTop: '0.5rem', fontSize: '0.8rem' }}>
                    <div style={{ fontWeight: 700, marginBottom: '0.25rem' }}>
                      Coba Modulus (Bagi Squad Mabar 5 orang): {students} pemain → {Math.floor(students / 5)} tim penuh, sisa <span className="mono">{students % 5}</span> cadangan ({students} mod 5 = {students % 5})
                    </div>
                    <input type="range" min={5} max={24} value={students} onChange={(e) => setStudents(Number(e.target.value))} style={{ width: '100%' }} />
                  </div>
                  {onOpenSimulation && (
                    <button
                      type="button"
                      className="btn btn-compact"
                      onClick={() => {
                        sfx.click();
                        onOpenSimulation('sandbox', 'k3b-average-blockly');
                      }}
                    >
                      <FlaskConical size={14} />
                      <span>Eksperimen Bebas di Simulasi Numerik</span>
                    </button>
                  )}
                </>
              )}

              {modId === 'C' && (
                <>
                  <strong style={{ fontSize: '0.92rem' }}>Bandingkan Bentuk Blok Fungsi vs Prosedur:</strong>
                  <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                    <button
                      type="button"
                      className={`sim-preset-chip ${cKind === 'func' ? 'active' : ''}`}
                      onClick={() => {
                        sfx.click();
                        setCKind('func');
                        onExplored?.();
                      }}
                    >
                      Fungsi (Punya Return)
                    </button>
                    <button
                      type="button"
                      className={`sim-preset-chip ${cKind === 'proc' ? 'active' : ''}`}
                      onClick={() => {
                        sfx.click();
                        setCKind('proc');
                        onExplored?.();
                      }}
                    >
                      Prosedur (Tanpa Return)
                    </button>
                  </div>
                  {cKind === 'func' ? (
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.45rem' }}>
                      <label style={{ fontSize: '0.78rem', fontWeight: 600 }}>
                        panjang
                        <input type="number" className="field-input" value={cP} onChange={(e) => setCP(Number(e.target.value) || 0)} />
                      </label>
                      <label style={{ fontSize: '0.78rem', fontWeight: 600 }}>
                        lebar
                        <input type="number" className="field-input" value={cL} onChange={(e) => setCL(Number(e.target.value) || 0)} />
                      </label>
                      <div className="badge ok" style={{ gridColumn: '1 / -1' }}>
                        return {cP} × {cL} = {cP * cL}
                      </div>
                    </div>
                  ) : (
                    <div style={{ fontSize: '0.82rem', color: 'var(--muted)', lineHeight: 1.5 }}>
                      Perhatikan gambar blok di kanan: definisi prosedur hanya memiliki slot <strong>do</strong> (tanpa <strong>return</strong>) dan blok pemanggilnya bertakik atas–bawah (mencetak <em>Halo, Andi</em> &amp; <em>Halo, Budi</em>).
                    </div>
                  )}
                  {onOpenSimulation && (
                    <button
                      type="button"
                      className="btn btn-compact"
                      onClick={() => {
                        sfx.click();
                        onOpenSimulation('sandbox', 'k4a-func-rect');
                      }}
                    >
                      <FlaskConical size={14} />
                      <span>Eksperimen Bebas di Simulasi Fungsi</span>
                    </button>
                  )}
                </>
              )}

              {modId === 'D' && (
                <>
                  <strong style={{ fontSize: '0.92rem' }}>Uji Titik Patokan Suhu Input (°C): <span className="mono">{dTemp}°C</span></strong>
                  <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                    {[
                      { c: 0, label: '0°C (Titik Beku)' },
                      { c: 30, label: '30°C (Suhu Ruang)' },
                      { c: 100, label: '100°C (Air Mendidih)' },
                    ].map((it) => (
                      <button
                        key={it.c}
                        type="button"
                        className={`sim-preset-chip ${dTemp === it.c ? 'active' : ''}`}
                        onClick={() => {
                          sfx.click();
                          setDTemp(it.c);
                          onExplored?.();
                        }}
                      >
                        {it.label}
                      </button>
                    ))}
                  </div>
                  <div className="badge ok">
                    Hasil Blok: ({dTemp} × 9 ÷ 5) + 32 = {Number(((dTemp * 9) / 5 + 32).toFixed(1))}°F
                  </div>
                  {onOpenSimulation && (
                    <button
                      type="button"
                      className="btn btn-compact"
                      onClick={() => {
                        sfx.click();
                        onOpenSimulation('gravity', 'k5b-temp-blockly');
                      }}
                    >
                      <FlaskConical size={14} />
                      <span>Eksperimen Bebas di Simulasi Gravitasi &amp; Suhu</span>
                    </button>
                  )}
                </>
              )}

              {modId === 'E' && (
                <>
                  <strong style={{ fontSize: '0.92rem' }}>Bandingkan Angka Kunci (<span className="mono">{eNum}₁₀</span>) di Tiga Basis:</strong>
                  <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                    {[
                      { n: 5, label: '5 (Palindrom 101₂)' },
                      { n: 10, label: '10 (1010₂)' },
                      { n: 13, label: '13 (1101₂)' },
                      { n: 25, label: '25 (11001₂)' },
                    ].map((it) => (
                      <button
                        key={it.n}
                        type="button"
                        className={`sim-preset-chip ${eNum === it.n ? 'active' : ''}`}
                        onClick={() => {
                          sfx.click();
                          setENum(it.n);
                          onExplored?.();
                        }}
                      >
                        {it.label}
                      </button>
                    ))}
                  </div>
                  <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                    {[
                      { b: 2, label: 'Biner (Basis 2)' },
                      { b: 8, label: 'Oktal (Basis 8)' },
                      { b: 16, label: 'Heksa (Basis 16)' },
                    ].map((opt) => (
                      <button
                        key={opt.b}
                        type="button"
                        className={`sim-preset-chip ${eBase === opt.b ? 'active' : ''}`}
                        onClick={() => {
                          sfx.click();
                          setEBase(opt.b);
                          onExplored?.();
                        }}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                  <div className="badge ok">
                    Hasil Loop: {eNum.toString(eBase).toUpperCase()} (Basis {eBase})
                  </div>
                  {eBase === 16 && (
                    <div style={{ fontSize: '0.78rem', color: 'var(--muted)', lineHeight: 1.45 }}>
                      Info Sering Dipakai: Heksadesimal (0–9, A–F) dipakai untuk menyingkat kode warna avatar &amp; UI seperti <span className="mono">#4F46E5</span> atau <span className="mono">#FF5733</span>.
                    </div>
                  )}
                  {onOpenSimulation && (
                    <button
                      type="button"
                      className="btn btn-compact"
                      onClick={() => {
                        sfx.click();
                        onOpenSimulation('converter', 'k6a-bin-blockly');
                      }}
                    >
                      <FlaskConical size={14} />
                      <span>Eksperimen Bebas di Simulasi Konverter</span>
                    </button>
                  )}
                </>
              )}
            </div>

            <div style={{ minWidth: 0 }}>
              <div style={{ fontSize: '0.79rem', fontWeight: 700, color: 'var(--muted)', marginBottom: '0.35rem' }}>
                Wujud Blok Mengikuti Eksperimenmu:
              </div>
              <BlocklySnap presetId={livePresetId} stateOverride={liveBlockState} scale={0.9} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export function StepBongkar(props) {
  if (props.modId === 'A') {
    return <BongkarTopicA onExplored={props.onExplored} />;
  }
  return <BongkarGuided {...props} />;
}

// ==================== LANGKAH 3: BUKTIKAN PEMAHAMAN ====================
function ProveTopicA({ solved, onSolve }) {
  const [answersA, setAnswersA] = useState({});
  const [checkedA, setCheckedA] = useState(false);

  const correctTotal = TOPIC_A_PROVE_ITEMS.filter((it) => answersA[it.id] === it.rightId).length;
  const allRightA = correctTotal === TOPIC_A_PROVE_ITEMS.length;

  const handleCheckA = () => {
    setCheckedA(true);
    if (allRightA) {
      sfx.ok();
      onSolve?.();
    } else {
      sfx.err();
    }
  };

  return (
    <div className={`card ${solved ? 'tone-emerald' : 'tone-violet'} tone-accent-left`} style={{ borderLeftColor: solved ? 'var(--ok)' : '#7c3aed' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.45rem' }}>
        <span className="badge violet">
          <Wrench size={13} />
          <span>Uji Pemahaman Layar &amp; Platform</span>
        </span>
        {solved && (
          <span className="badge ok">
            <CheckCircle2 size={13} />
            <span>4/4 Terbukti Benar!</span>
          </span>
        )}
      </div>

      <h3 style={{ margin: '0.2rem 0 0.25rem' }}>Uji Cepat: Kenali Bagian Layar &amp; Pilih Platform yang Tepat</h3>
      <p style={{ margin: '0 0 0.85rem', fontSize: '0.86rem', color: 'var(--muted)' }}>
        Klik langsung pilihan paling tepat pada 4 kasus singkat berikut, lalu tekan <strong>Periksa 4 Jawaban</strong>:
      </p>

      <div className="prove-a-grid" style={{ marginBottom: '0.85rem' }}>
        {TOPIC_A_PROVE_ITEMS.map((item, idx) => {
          const pickedId = answersA[item.id];
          const isOk = pickedId === item.rightId;
          return (
            <div
              key={item.id}
              style={{
                padding: '0.85rem',
                borderRadius: '14px',
                border: `1.5px solid ${checkedA ? (isOk ? 'var(--ok)' : 'var(--warn)') : 'var(--border)'}`,
                background: checkedA ? (isOk ? 'var(--ok-soft)' : '#fffbeb') : 'var(--surface-muted)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '0.55rem',
              }}
            >
              <div>
                <span className="badge" style={{ marginBottom: '0.35rem' }}>{idx + 1}. {item.kind}</span>
                <div style={{ fontSize: '0.86rem', fontWeight: 700, color: 'var(--text)', lineHeight: 1.4 }}>
                  {item.prompt}
                </div>
              </div>
              <div style={{ display: 'flex', gap: '0.38rem', flexWrap: 'wrap' }}>
                {item.options.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    className={`sim-preset-chip ${pickedId === opt.id ? 'active' : ''}`}
                    onClick={() => {
                      sfx.click();
                      setAnswersA((prev) => ({ ...prev, [item.id]: opt.id }));
                      setCheckedA(false);
                    }}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
              {checkedA && (
                <div style={{ fontSize: '0.79rem', lineHeight: 1.4, color: isOk ? '#065f46' : '#92400e', fontWeight: 600 }}>
                  {isOk ? `✓ ${item.okMsg}` : `✕ ${item.errMsg}`}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div style={{ display: 'flex', gap: '0.65rem', alignItems: 'center', flexWrap: 'wrap' }}>
        <button type="button" className="btn primary" onClick={handleCheckA}>
          <Sparkles size={15} />
          <span>Periksa 4 Jawaban</span>
        </button>
        {checkedA && (
          <span className={`badge ${allRightA ? 'ok' : 'warn'}`}>
            {allRightA
              ? 'Skor 4/4 — Kamu menguasai layar Scratch, kategori blok, dan kapan memakai Scratch vs Blockly!'
              : `Tepat ${correctTotal}/4 — Cek diagnosis pada kartu yang ditandai di atas.`}
          </span>
        )}
      </div>
    </div>
  );
}

function ProveBlockFix({ modId, solved, onSolve }) {
  // Pilihan perbaikan per topik yang langsung mengubah blok live & menguji 3 test case!
  const [pickF, setPickF] = useState('gt'); // 'gt' (bug) | 'swap' (trap) | 'gte' (fix)
  const [pickB, setPickB] = useState('noparen'); // 'noparen' | 'mod' | 'total'
  const [pickC, setPickC] = useState('add'); // 'add' | 'minus' | 'mul'
  const [pickD, setPickD] = useState('fiveNine'); // 'fiveNine' | 'minus32' | 'nineFive'
  const [pickE, setPickE] = useState('binFirst'); // 'binFirst' | 'loop0' | 'remFirst'
  const [checked, setChecked] = useState(false);
  const [attempts, setAttempts] = useState(0);

  const spec = useMemo(() => {

    if (modId === 'F') {
      const state =
        pickF === 'swap'
          ? buildIfElseState(75, 75, 'GT', 'Belum Lulus', 'Lulus')
          : pickF === 'gte'
          ? buildIfElseState(75, 75, 'GTE', 'Lulus', 'Belum Lulus')
          : buildIfElseState(75, 75, 'GT', 'Lulus', 'Belum Lulus');
      const evalOut = (n) => {
        if (pickF === 'swap') return n > 75 ? 'Belum Lulus' : 'Lulus';
        if (pickF === 'gte') return n >= 75 ? 'Lulus' : 'Belum Lulus';
        return n > 75 ? 'Lulus' : 'Belum Lulus';
      };
      return {
        title: 'Perbaiki Program Kelulusan KKM 75 (Nilai 75 Harusnya Lulus)',
        story: 'Untuk nilai 74 dan 80 terlihat normal, tetapi saat nilai tepat 75 malah gagal. Klik bagian blok yang ingin kamu perbaiki:',
        controls: [
          { id: 'gt', label: 'Biarkan operator ">"' },
          { id: 'swap', label: 'Tukar teks "Lulus" & "Belum Lulus"' },
          { id: 'gte', label: 'Ubah operator syarat ">" menjadi "≥"' },
        ],
        cur: pickF,
        set: setPickF,
        presetId: 'bug-a-gt75',
        state,
        rules: ['logic_compare'],
        cases: [
          { input: 'nilai = 74', expected: 'Belum Lulus', actual: evalOut(74) },
          { input: 'nilai = 75 (batas)', expected: 'Lulus', actual: evalOut(75) },
          { input: 'nilai = 80', expected: 'Lulus', actual: evalOut(80) },
        ],
        trapMsg:
          pickF === 'swap'
            ? 'Hati-hati! Menukar teks DO/ELSE memang membuat 75 → "Lulus", TETAPI nilai 80 jadi "Belum Lulus" dan 74 malah "Lulus"!'
            : 'Operator ">" menganggap 75 > 75 bernilai SALAH. Ubah operator perbandingan menjadi "≥" (>=).',
        okMsg: 'Tepat! Operator ">=" meluluskan tepat batas KKM (75) sekaligus menjaga 74 dan 80 tetap akurat.',
      };
    }

    if (modId === 'B') {
      const evalOut = (a, b, c) => {
        if (pickB === 'total') return String(Number(((a + b + c) / 3).toFixed(2)));
        if (pickB === 'mod') return String((a + b + c) % 3);
        return String(Number((a + b + c / 3).toFixed(2)));
      };
      return {
        title: 'Perbaiki Urutan Operasi Rata-Rata 3 Nilai',
        story: 'Program menghitung 80 + 90 + (85 ÷ 3) = 198,33! Ganti isi rumus "rataRata" agar ketiga kasus uji benar:',
        controls: [
          { id: 'noparen', label: 'nilai1 + nilai2 + nilai3 ÷ 3' },
          { id: 'mod', label: '(nilai1 + nilai2 + nilai3) mod 3' },
          { id: 'total', label: 'total ÷ 3  (setelah total dijumlahkan)' },
        ],
        cur: pickB,
        set: setPickB,
        presetId: 'k3b-average-blockly',
        state: buildAverageBlocklyState(80, 90, 85, pickB === 'total'),
        rules: [{ type: 'variables_set', includes: 'rataRata' }, 'math_arithmetic'],
        cases: [
          { input: '80, 90, 85', expected: '85', actual: evalOut(80, 90, 85) },
          { input: '70, 80, 90', expected: '80', actual: evalOut(70, 80, 90) },
          { input: '100, 100, 90', expected: '96.67', actual: evalOut(100, 100, 90) },
        ],
        trapMsg:
          pickB === 'mod'
            ? 'Operator mod hanya mencari sisa pembagian bulat (0), bukan nilai rata-rata!'
            : 'Tanpa menjumlahkan ke variabel "total" dulu, pembagian ÷ 3 hanya mengenai nilai3.',
        okMsg: 'Mantap! Menjumlahkan seluruh nilai ke variabel total dulu memastikan pembagian ÷ 3 berlaku adil untuk ketiga nilai.',
      };
    }

    if (modId === 'C') {
      const evalOut = (p, l) => {
        if (pickC === 'mul') return String(p * l);
        if (pickC === 'minus') return String(p - l);
        return String(p + l);
      };
      return {
        title: 'Perbaiki Rumus Fungsi hitungLuas(panjang, lebar)',
        story: 'Perhatikan Kasus 3: untuk (2, 2) hasilnya kebetulan sama (4)! Ubah operator di dalam blok "return" fungsi:',
        controls: [
          { id: 'add', label: 'return panjang + lebar' },
          { id: 'minus', label: 'return panjang − lebar' },
          { id: 'mul', label: 'return panjang × lebar' },
        ],
        cur: pickC,
        set: setPickC,
        presetId: 'bug-c-func-op',
        state: buildFuncLuasState(10, 5, pickC === 'mul' ? 'MULTIPLY' : pickC === 'minus' ? 'MINUS' : 'ADD'),
        rules: ['procedures_defreturn', 'math_arithmetic'],
        cases: [
          { input: '(10, 5)', expected: '50', actual: evalOut(10, 5) },
          { input: '(4, 3)', expected: '12', actual: evalOut(4, 3) },
          { input: '(2, 2)', expected: '4', actual: evalOut(2, 2) },
        ],
        trapMsg: 'Menguji 1 kasus (2×2 = 2+2 = 4) bisa menipu! Rumus luas persegi panjang harus mengalikan panjang × lebar.',
        okMsg: 'Sempurna! Memperbaiki 1 definisi fungsi otomatis membenahi semua ukuran yang memanggilnya.',
      };
    }

    if (modId === 'D') {
      const evalOut = (c) => {
        if (pickD === 'nineFive') return `${Number(((c * 9) / 5 + 32).toFixed(2))}°F`;
        if (pickD === 'minus32') return `${Number(((c * 9) / 5 - 32).toFixed(2))}°F`;
        return `${Number(((c * 5) / 9 + 32).toFixed(2))}°F`;
      };
      return {
        title: 'Perbaiki Rumus Konversi Suhu Celsius → Fahrenheit',
        story: 'Pada C = 0°C hasilnya terlihat normal (32°F), tapi 100°C gagal! Pilih bagian rumus yang tepat:',
        controls: [
          { id: 'fiveNine', label: '(C × 5 ÷ 9) + 32' },
          { id: 'minus32', label: '(C × 9 ÷ 5) − 32' },
          { id: 'nineFive', label: '(C × 9 ÷ 5) + 32' },
        ],
        cur: pickD,
        set: setPickD,
        presetId: 'bug-d-temp-ratio',
        state:
          pickD === 'nineFive'
            ? buildTempBlocklyState(30, 9, 5, 'ADD')
            : pickD === 'minus32'
            ? buildTempBlocklyState(30, 9, 5, 'MINUS')
            : buildTempBlocklyState(30, 5, 9, 'ADD'),
        rules: ['math_arithmetic'],
        cases: [
          { input: 'C = 0°C (es)', expected: '32°F', actual: evalOut(0) },
          { input: 'C = 30°C (ruang)', expected: '86°F', actual: evalOut(30) },
          { input: 'C = 100°C (didih)', expected: '212°F', actual: evalOut(100) },
        ],
        trapMsg:
          pickD === 'minus32'
            ? 'Mengganti tanda menjadi − 32 membuat 0°C berubah keliru menjadi −32°F!'
            : 'Saat C = 0, perkalian apa pun tetap 0 sehingga rasio terbalik 5 ÷ 9 baru terlihat salah pada 30°C dan 100°C.',
        okMsg: 'Akurat! Titik beku 0°C = 32°F dan didih 100°C = 212°F terpenuhi semuanya.',
      };
    }

    // Topic E
    const evalBin = (n) => {
      const bin = n.toString(2);
      if (pickE === 'remFirst') return bin;
      if (pickE === 'loop0') return '0';
      return bin.split('').reverse().join('');
    };
    return {
      title: 'Perbaiki Susunan Digit Biner yang Tercetak Terbalik',
      story: 'Untuk input 5 (101) kebetulan simetris, tetapi input 13 malah tercetak "1011" bukan "1101"! Pilih urutan blok join yang benar:',
      controls: [
        { id: 'binFirst', label: 'create text with [ biner , sisa ]' },
        { id: 'loop0', label: 'Hapus blok join (biarkan kosong)' },
        { id: 'remFirst', label: 'create text with [ sisa , biner ]' },
      ],
      cur: pickE,
      set: setPickE,
      presetId: 'bug-e-bin-reverse',
      state: buildConverterBlocklyState(13, 2, pickE !== 'remFirst'),
      rules: ['text_join'],
      cases: [
        { input: 'angka = 5', expected: '101', actual: evalBin(5) },
        { input: 'angka = 13', expected: '1101', actual: evalBin(13) },
        { input: 'angka = 10', expected: '1010', actual: evalBin(10) },
      ],
      trapMsg: 'Angka 5 (101) simetris jika dibolak-balik sehingga bug hanya kelihatan pada 13 ("1011") dan 10 ("0101"). Tempel "sisa" di DEPAN "biner"!',
      okMsg: 'Tepat sekali! Menempelkan sisa baru di depan variabel biner otomatis membalik urutan bit dari bawah ke atas.',
    };
  }, [modId, pickF, pickB, pickC, pickD, pickE]);

  const allPass = spec.cases.every((c) => c.actual === c.expected);

  const handleCheckCases = () => {
    setChecked(true);
    setAttempts((n) => n + 1);
    if (allPass) {
      sfx.ok();
      onSolve?.();
    } else {
      sfx.err();
    }
  };

  return (
    <div className={`card ${solved ? 'tone-emerald' : 'tone-violet'} tone-accent-left`} style={{ borderLeftColor: solved ? 'var(--ok)' : '#7c3aed' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.45rem' }}>
        <span className="badge violet">
          <Wrench size={13} />
          <span>Perbaiki Blok &amp; Uji 3 Kasus</span>
        </span>
        {solved && (
          <span className="badge ok">
            <CheckCircle2 size={13} />
            <span>Terbukti Benar!</span>
          </span>
        )}
      </div>

      <h3 style={{ margin: '0.25rem 0 0.2rem' }}>{spec.title}</h3>
      <p style={{ margin: '0 0 0.85rem', fontSize: '0.86rem', color: 'var(--muted)' }}>{spec.story}</p>

      <div className="two-col" style={{ marginBottom: '0.85rem' }}>
        <div style={{ minWidth: 0 }}>
          <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--muted)', marginBottom: '0.35rem' }}>
            Pratinjau Blok Mengikuti Perubahanmu:
          </div>
          <BlocklySnap presetId={spec.presetId} stateOverride={spec.state} highlightRules={spec.rules} scale={0.9} />
          {modId === 'A' && pickA === 'matchBoth' && (
            <div style={{ marginTop: '0.65rem' }}>
              <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--muted)', marginBottom: '0.25rem' }}>
                + Pasangan Google Blockly (Logika &amp; Python):
              </div>
              <BlocklySnap presetId="k1-blockly-hello" highlightRules={['variables_set', 'text_print']} scale={0.9} />
            </div>
          )}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
          <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text)' }}>
            1. Klik Perubahan pada Blok:
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
            {spec.controls.map((c) => (
              <button
                key={c.id}
                type="button"
                className={`lkpd-chip ${spec.cur === c.id ? 'selected' : ''}`}
                onClick={() => {
                  sfx.click();
                  spec.set(c.id);
                  setChecked(false);
                }}
              >
                <span className="mono">{c.label}</span>
              </button>
            ))}
          </div>

          <button type="button" className="btn primary" onClick={handleCheckCases}>
            <Sparkles size={15} />
            <span>2. Uji 3 Kasus Nyata</span>
          </button>

          <div className="tbl-wrap">
            <table className="mpi-tbl mpi-tbl-compact">
              <thead>
                <tr>
                  <th>Kasus</th>
                  <th>Hasil Blokmu</th>
                  <th>Target</th>
                  <th>OK</th>
                </tr>
              </thead>
              <tbody>
                {spec.cases.map((tc) => {
                  const ok = tc.actual === tc.expected;
                  return (
                    <tr key={tc.input}>
                      <td className="mono">{tc.input}</td>
                      <td className="mono" style={{ color: ok ? '#065f46' : '#991b1b', fontWeight: 700 }}>
                        {tc.actual}
                      </td>
                      <td className="mono" style={{ color: '#065f46' }}>{tc.expected}</td>
                      <td>
                        {ok ? (
                          <CheckCircle2 size={15} color="#059669" />
                        ) : (
                          <XCircle size={15} color="#dc2626" />
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {checked && (
        <div
          style={{
            padding: '0.75rem 0.9rem',
            borderRadius: '12px',
            background: allPass ? 'var(--ok-soft)' : 'var(--warn-soft)',
            border: `1px solid ${allPass ? '#86efac' : '#fde68a'}`,
            fontSize: '0.84rem',
            lineHeight: 1.5,
          }}
        >
          <strong style={{ color: allPass ? '#065f46' : '#92400e' }}>
            {allPass
              ? attempts === 1
                ? 'Hebat, Lulus di Uji Pertama! '
                : 'Semua Kasus Lulus! '
              : 'Belum Semua Kasus Lulus (cek baris X pada tabel): '}
          </strong>
          <span>{allPass ? spec.okMsg : spec.trapMsg}</span>
        </div>
      )}
    </div>
  );
}

export function StepBuktikan({ modId, solved, onSolve }) {
  if (modId === 'A') {
    return <ProveTopicA solved={solved} onSolve={onSolve} />;
  }
  return <ProveBlockFix modId={modId} solved={solved} onSolve={onSolve} />;
}

const CONCEPT_KEYS = {
  A: {
    title: 'Pilih Platform Sesuai Kebutuhan Proyek',
    formula: 'Scratch = Stage, Sprite & Audio · Blockly = Logika & Kode Python/JS',
    note: 'Keduanya sama-sama memakai blok puzzle anti salah ketik, tetapi tujuannya berbeda: Scratch untuk kreasi multimedia, Blockly untuk transisi ke kode teks.',
    trap: 'Blockly tidak punya Stage/Sprite bawaan, sedangkan Scratch tidak menampilkan terjemahan kode Python.',
  },
  F: {
    title: 'Nilai Tepat di Batas Wajib Pakai >= (≥)',
    formula: 'if nilai >= 75:  (75 pas batas → MASUK cabang DO)',
    note: 'Saat syarat minimal harus mengikutsertakan angka batas (mis. KKM 75 atau saldo QRIS pas Rp 5.000), gunakan ">=" bukan ">".',
    trap: 'Menukar teks DO/ELSE justru membalik hasil seluruh nilai di bawah dan di atas batas!',
  },
  B: {
    title: 'Kelompokkan Penjumlahan Dulu Sebelum Bagi',
    formula: 'total = nilai1 + nilai2 + nilai3  →  rataRata = total ÷ 3',
    note: 'Karena komputer menghitung pembagian lebih dulu (KABATAKU), kumpulkan jumlahnya ke variabel total sebelum membagi; pakai "mod" khusus untuk mencari sisa bagi.',
    trap: '80 + 90 + 85 ÷ 3 hanya membagi 85 ÷ 3 sehingga hasilnya melonjak ke 198,33.',
  },
  C: {
    title: 'Fungsi Mengembalikan Nilai, Prosedur Hanya Aksi',
    formula: 'Fungsi: return hasil (punya tonjolan)  |  Prosedur: jalankan perintah (tanpa return)',
    note: 'Fungsi berparameter menghasilkan angka/data yang bisa disambung ke rumus; memperbaiki 1 definisi fungsi otomatis membenahi semua pemanggilnya.',
    trap: 'Menguji 1 pasang angka saja bisa menipu — contoh (2, 2) menghasilkan 4 baik pada 2 + 2 maupun 2 × 2!',
  },
  D: {
    title: 'Kalikan Rasio 9 ÷ 5 Dulu Baru Tambah + 32',
    formula: 'F = (C × 9 ÷ 5) + 32',
    note: 'Skala 0–100°C setara 32–212°F (perbandingan 9 : 5 dengan titik beku awal +32), sehingga perkalian pecahan dilakukan sebelum menambah 32.',
    trap: 'Pada C = 0°C rumus yang keliru (5 ÷ 9) tetap menghasilkan 32°F — wajib uji suhu lain seperti 100°C!',
  },
  E: {
    title: 'Tempel Sisa Baru di DEPAN Agar Urutan Bit Benar',
    formula: 'biner = str(sisa) + biner  (create text with [ sisa , biner ])',
    note: 'Pembagian berulang menghasilkan bit dari kanan (satuan) ke kiri, sehingga sisa terbaru wajib ditempel di sebelah kiri variabel biner.',
    trap: 'Bilangan simetris seperti 5 (101) terlihat benar walau terbalik, padahal input 13 malah tercetak 1011.',
  },
};

export function ConceptKeyBanner({ modId }) {
  const item = CONCEPT_KEYS[modId];
  const [speakingKey, setSpeakingKey] = useState(false);

  useEffect(() => {
    setSpeakingKey(false);
    return () => stopSpeech();
  }, [modId]);

  if (!item) return null;

  return (
    <section className="concept-key-card" aria-label="Kunci konsep materi">
      <div className="concept-key-head" style={{ justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
          <span className="concept-key-badge">
            <Lightbulb size={14} aria-hidden="true" />
            <span>KUNCI PENTING MATERI INI</span>
          </span>
          <strong className="concept-key-title">{item.title}</strong>
        </div>
        {isTtsSupported() && (
          <button
            type="button"
            className="btn btn-compact"
            style={{ minHeight: '2rem', padding: '0.2rem 0.55rem', fontSize: '0.74rem' }}
            aria-label={speakingKey ? 'Hentikan suara kunci materi' : 'Dengarkan kunci penting materi'}
            onClick={() => {
              sfx.click();
              if (speakingKey) {
                stopSpeech();
                setSpeakingKey(false);
              } else {
                setSpeakingKey(true);
                speakId(
                  `Kunci penting: ${item.title}. ${item.note} Awas jebakan: ${item.trap}`,
                  () => setSpeakingKey(false)
                );
              }
            }}
          >
            {speakingKey ? <VolumeX size={13} /> : <Volume2 size={13} />}
            <span>{speakingKey ? 'Stop' : 'Dengar'}</span>
          </button>
        )}
      </div>

      <div className="concept-key-formula mono">{item.formula}</div>

      <p className="concept-key-note">{item.note}</p>

      <div className="concept-key-trap">
        <ShieldAlert size={15} style={{ flexShrink: 0, marginTop: '2px' }} aria-hidden="true" />
        <span>
          <strong>Awas Jebakan:</strong> {item.trap}
        </span>
      </div>
    </section>
  );
}
