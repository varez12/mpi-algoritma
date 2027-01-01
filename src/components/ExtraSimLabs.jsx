import React, { useMemo, useState } from 'react';
import { Calculator, Layers, Play, Users } from 'lucide-react';
import LabCodePanel from './LabCodePanel';
import {
  buildAverageBlocklyState,
  buildFuncLuasState,
  buildModBlocklyState,
  buildProcBlocklyState,
} from '../lib/blocklyCustom';
import { sfx } from '../lib/sound';

// ==================== SIMULATOR 3: LITERASI NUMERIK & MODULUS ====================
export function NumericModLab({ onOpenSandbox }) {
  const [subMode, setSubMode] = useState('avg'); // 'avg' | 'mod'
  const [n1, setN1] = useState(80);
  const [n2, setN2] = useState(90);
  const [n3, setN3] = useState(85);
  const [useTotal, setUseTotal] = useState(true);

  const [players, setPlayers] = useState(17);
  const [teamSize, setTeamSize] = useState(5);

  const totalVal = n1 + n2 + n3;
  const avgVal = useTotal
    ? Number((totalVal / 3).toFixed(2))
    : Number((n1 + n2 + n3 / 3).toFixed(2));

  const fullTeams = Math.floor(players / Math.max(1, teamSize));
  const leftover = players % Math.max(1, teamSize);

  const liveAvgState = useMemo(
    () => buildAverageBlocklyState(n1, n2, n3, useTotal),
    [n1, n2, n3, useTotal]
  );
  const liveModState = useMemo(
    () => buildModBlocklyState(players, Math.max(1, teamSize)),
    [players, teamSize]
  );

  return (
    <div className="block-card tone-cyan">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.6rem', marginBottom: '0.75rem' }}>
        <div>
          <span className="badge cyan">Simulator Memori Variabel &amp; Operator</span>
          <h4 style={{ margin: '0.3rem 0 0' }}>
            {subMode === 'avg'
              ? 'Lab Prioritas Operasi (+ vs ÷) & Rata-Rata'
              : 'Lab Pembagi Kelompok & Sisa Bagi (Mod)'}
          </h4>
        </div>
        <div className="seg-bar" role="tablist" aria-label="Pilih mode lab numerik">
          <button
            type="button"
            role="tab"
            aria-selected={subMode === 'avg'}
            className={`seg-btn ${subMode === 'avg' ? 'active' : ''}`}
            onClick={() => {
              sfx.click();
              setSubMode('avg');
            }}
          >
            <Calculator size={14} />
            <span>1. Rata-Rata &amp; KABATAKU</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={subMode === 'mod'}
            className={`seg-btn ${subMode === 'mod' ? 'active' : ''}`}
            onClick={() => {
              sfx.click();
              setSubMode('mod');
            }}
          >
            <Users size={14} />
            <span>2. Pembagi Tim &amp; Mod</span>
          </button>
        </div>
      </div>

      <div className="sim-lab-split">
        {subMode === 'avg' ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '0.5rem' }}>
              {[
                { label: 'nilai1', val: n1, set: setN1 },
                { label: 'nilai2', val: n2, set: setN2 },
                { label: 'nilai3', val: n3, set: setN3 },
              ].map((it) => (
                <label key={it.label} style={{ fontSize: '0.82rem', fontWeight: 700 }}>
                  {it.label}
                  <input
                    type="number"
                    min={0}
                    max={100}
                    className="field-input mono"
                    value={it.val}
                    onChange={(e) => it.set(Math.max(0, Math.min(100, Number(e.target.value) || 0)))}
                  />
                </label>
              ))}
            </div>

            <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
              <button
                type="button"
                className={`btn ${useTotal ? 'ok' : ''}`}
                onClick={() => {
                  sfx.ok();
                  setUseTotal(true);
                }}
              >
                Pakai Wadah <code className="mono">total</code> (Adil)
              </button>
              <button
                type="button"
                className={`btn ${!useTotal ? 'warn' : ''}`}
                onClick={() => {
                  sfx.err();
                  setUseTotal(false);
                }}
              >
                Tanpa Kurung (Bug <code className="mono">198.33</code>)
              </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.55rem' }}>
              <div style={{ padding: '0.75rem', borderRadius: '12px', background: '#ffffff', border: '1.5px solid #67e8f9' }}>
                <div style={{ fontSize: '0.74rem', color: 'var(--muted)', fontWeight: 700 }}>
                  Memori <code className="mono">total</code>
                </div>
                <strong className="mono" style={{ fontSize: '1.2rem', color: useTotal ? '#0f172a' : '#94a3b8' }}>
                  {useTotal ? totalVal : 'tidak dipakai'}
                </strong>
              </div>
              <div
                style={{
                  padding: '0.75rem',
                  borderRadius: '12px',
                  background: useTotal ? '#ecfdf5' : '#fff1f2',
                  border: `1.5px solid ${useTotal ? '#86efac' : '#fda4af'}`,
                }}
              >
                <div style={{ fontSize: '0.74rem', color: useTotal ? '#065f46' : '#9f1239', fontWeight: 700 }}>
                  Keluaran <code className="mono">rataRata</code>
                </div>
                <strong className="mono" style={{ fontSize: '1.25rem', color: useTotal ? '#065f46' : '#be123c' }}>
                  {avgVal}
                </strong>
              </div>
            </div>

            <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--muted)', lineHeight: 1.5 }}>
              {useTotal
                ? `Semua nilai dijumlahkan lebih dulu ke wadah total = ${totalVal}, baru dibagi 3 menjadi ${avgVal}.`
                : `Tanpa tanda kurung atau wadah total, komputer menghitung ${n3} ÷ 3 = ${(n3 / 3).toFixed(2)} lebih dulu sehingga rataRata melonjak keliru!`}
            </p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
            <label style={{ fontSize: '0.84rem', fontWeight: 700 }}>
              Jumlah Pemain (Total): <span className="mono">{players} orang</span>
              <input
                type="range"
                min={5}
                max={30}
                value={players}
                onChange={(e) => setPlayers(Number(e.target.value))}
                style={{ width: '100%' }}
              />
            </label>

            <div>
              <div style={{ fontSize: '0.82rem', fontWeight: 700, marginBottom: '0.35rem' }}>
                Ukuran 1 Tim Penuh (<code className="mono">ukuranTim</code>):
              </div>
              <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                {[3, 4, 5, 6].map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    className={`sim-preset-chip ${teamSize === sz ? 'active' : ''}`}
                    onClick={() => {
                      sfx.click();
                      setTeamSize(sz);
                    }}
                  >
                    {sz} orang / tim
                  </button>
                ))}
              </div>
            </div>

            <div style={{ padding: '0.8rem', borderRadius: '12px', background: '#f8fafc', border: '1px solid var(--border)', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                {Array.from({ length: fullTeams }).map((_, idx) => (
                  <span key={idx} className="badge ok">
                    Tim {idx + 1} ({teamSize} org)
                  </span>
                ))}
                {leftover > 0 && (
                  <span className="badge warn">
                    Sisa Cadangan: {leftover} org ({players} mod {teamSize})
                  </span>
                )}
                {leftover === 0 && (
                  <span className="badge cyan">Habis Terbagi · Sisa = 0</span>
                )}
              </div>
              <div className="mono" style={{ fontSize: '0.84rem', fontWeight: 700, color: '#0f172a' }}>
                {players} ÷ {teamSize} = {fullTeams} tim penuh, sisa ({players} mod {teamSize}) = {leftover}
              </div>
            </div>
          </div>
        )}

        <LabCodePanel
          title={subMode === 'avg' ? 'Blok & Kode Rata-Rata' : 'Blok & Kode Sisa Bagi (Mod)'}
          snapId={subMode === 'avg' ? 'k3b-average-blockly' : 'k3a-mod-blockly'}
          stateOverride={subMode === 'avg' ? liveAvgState : liveModState}
          highlightRules={
            subMode === 'avg'
              ? useTotal
                ? [{ type: 'variables_set', includes: 'total', notIncludes: 'rataRata' }, { type: 'variables_set', includes: 'rataRata' }]
                : [{ type: 'variables_set', includes: 'rataRata' }]
              : ['math_modulo', 'text_print']
          }
          activePyLines={subMode === 'avg' ? (useTotal ? [4, 5, 6] : [4, 5]) : [3, 4]}
          activeJsLines={subMode === 'avg' ? (useTotal ? [4, 5, 6] : [4, 5]) : [3, 4]}
          syncNote={
            subMode === 'avg'
              ? useTotal
                ? `total = ${totalVal} dihitung dulu sebelum dibagi 3.`
                : `Menghitung ${n1} + ${n2} + (${n3} / 3) tanpa pengelompokan.`
              : `Blok remainder menghitung ${players} % ${teamSize} = ${leftover}.`
          }
          primarySnapLabel="Blok Blockly"
          onOpenSandbox={onOpenSandbox}
          activeTrace={
            subMode === 'avg'
              ? `rataRata = ${avgVal}`
              : `${players} mod ${teamSize} = ${leftover}`
          }
          pythonCode={
            subMode === 'avg'
              ? useTotal
                ? `nilai1 = ${n1}\nnilai2 = ${n2}\nnilai3 = ${n3}\ntotal = nilai1 + nilai2 + nilai3  # ${totalVal}\nrataRata = total / 3  # ${avgVal}\nprint(rataRata)`
                : `nilai1 = ${n1}\nnilai2 = ${n2}\nnilai3 = ${n3}\n# Tanpa wadah total:\nrataRata = nilai1 + nilai2 + nilai3 / 3  # ${avgVal}\nprint(rataRata)`
              : `pemain = ${players}\nukuranTim = ${teamSize}\nsisa = pemain % ukuranTim  # ${leftover}\nprint(sisa)`
          }
          jsCode={
            subMode === 'avg'
              ? useTotal
                ? `let nilai1 = ${n1}, nilai2 = ${n2}, nilai3 = ${n3};\nlet total = nilai1 + nilai2 + nilai3;\nlet rataRata = total / 3; // ${avgVal}\nconsole.log(rataRata);`
                : `let nilai1 = ${n1}, nilai2 = ${n2}, nilai3 = ${n3};\nlet rataRata = nilai1 + nilai2 + nilai3 / 3; // ${avgVal}\nconsole.log(rataRata);`
              : `let pemain = ${players};\nlet ukuranTim = ${teamSize};\nlet sisa = pemain % ukuranTim; // ${leftover}\nconsole.log(sisa);`
          }
        />
      </div>
    </div>
  );
}

// ==================== SIMULATOR 4: MESIN FUNGSI VS PROSEDUR ====================
export function ModularLab({ onOpenSandbox }) {
  const [kind, setKind] = useState('func'); // 'func' | 'proc'
  const [panjang, setPanjang] = useState(10);
  const [lebar, setLebar] = useState(5);
  const [bonus, setBonus] = useState(15);

  const [name1, setName1] = useState('Andi');
  const [name2, setName2] = useState('Budi');
  const [runPulse, setRunPulse] = useState(0);

  const luas = panjang * lebar;
  const luasPlusBonus = luas + bonus;

  const liveFuncState = useMemo(() => buildFuncLuasState(panjang, lebar, 'MULTIPLY'), [panjang, lebar]);
  const liveProcState = useMemo(() => buildProcBlocklyState(name1, name2), [name1, name2]);

  return (
    <div className="block-card tone-violet">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.6rem', marginBottom: '0.75rem' }}>
        <div>
          <span className="badge violet">
            <Layers size={13} />
            <span>Simulator Modularisasi Program</span>
          </span>
          <h4 style={{ margin: '0.3rem 0 0' }}>
            {kind === 'func'
              ? 'Mesin Fungsi hitungLuas(panjang, lebar) · Punya Return'
              : 'Mesin Prosedur cetakSapaan(nama) · Aksi Tanpa Return'}
          </h4>
        </div>
        <div className="seg-bar" role="tablist" aria-label="Pilih mesin fungsi atau prosedur">
          <button
            type="button"
            role="tab"
            aria-selected={kind === 'func'}
            className={`seg-btn ${kind === 'func' ? 'active' : ''}`}
            onClick={() => {
              sfx.click();
              setKind('func');
            }}
          >
            1. Fungsi (Return Nilai)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={kind === 'proc'}
            className={`seg-btn ${kind === 'proc' ? 'active' : ''}`}
            onClick={() => {
              sfx.click();
              setKind('proc');
            }}
          >
            2. Prosedur (Tanpa Return)
          </button>
        </div>
      </div>

      <div className="sim-lab-split">
        {kind === 'func' ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '0.5rem' }}>
              <label style={{ fontSize: '0.82rem', fontWeight: 700 }}>
                panjang
                <input
                  type="number"
                  min={1}
                  max={50}
                  className="field-input mono"
                  value={panjang}
                  onChange={(e) => setPanjang(Math.max(1, Number(e.target.value) || 1))}
                />
              </label>
              <label style={{ fontSize: '0.82rem', fontWeight: 700 }}>
                lebar
                <input
                  type="number"
                  min={1}
                  max={50}
                  className="field-input mono"
                  value={lebar}
                  onChange={(e) => setLebar(Math.max(1, Number(e.target.value) || 1))}
                />
              </label>
              <label style={{ fontSize: '0.82rem', fontWeight: 700 }}>
                + ongkos/bonus
                <input
                  type="number"
                  min={0}
                  max={50}
                  className="field-input mono"
                  value={bonus}
                  onChange={(e) => setBonus(Math.max(0, Number(e.target.value) || 0))}
                />
              </label>
            </div>

            <div style={{ padding: '0.85rem', borderRadius: '14px', background: '#ffffff', border: '1.5px solid #c4b5fd', display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.4rem' }}>
                <span className="mono" style={{ fontSize: '0.84rem', fontWeight: 700, color: '#5b21b6' }}>
                  hitungLuas({panjang}, {lebar})
                </span>
                <span className="badge ok mono">return {luas}</span>
              </div>
              <div style={{ fontSize: '0.82rem', color: '#334155' }}>
                Karena <strong>Fungsi mengembalikan nilai ({luas})</strong>, hasilnya bisa disimpan ke variabel{' '}
                <code className="mono">hasil</code> lalu langsung dihitung lagi:
              </div>
              <div className="mono" style={{ padding: '0.5rem 0.7rem', borderRadius: '9px', background: '#ffffff', border: '1px solid #c4b5fd', fontSize: '0.83rem', fontWeight: 700, color: '#4c1d95' }}>
                hasil + {bonus} = {luas} + {bonus} = {luasPlusBonus}
              </div>
            </div>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
              <label style={{ fontSize: '0.82rem', fontWeight: 700 }}>
                Panggilan 1 (<code className="mono">nama</code>)
                <input
                  type="text"
                  className="field-input"
                  value={name1}
                  onChange={(e) => setName1(e.target.value || 'Andi')}
                />
              </label>
              <label style={{ fontSize: '0.82rem', fontWeight: 700 }}>
                Panggilan 2 (<code className="mono">nama</code>)
                <input
                  type="text"
                  className="field-input"
                  value={name2}
                  onChange={(e) => setName2(e.target.value || 'Budi')}
                />
              </label>
            </div>

            <button
              type="button"
              className="btn primary"
              onClick={() => {
                sfx.ok();
                setRunPulse((n) => n + 1);
              }}
            >
              <Play size={15} />
              <span>Jalankan 2 Kali Panggilan Prosedur</span>
            </button>

            <div className="console-box">
              <div style={{ color: '#94a3b8', fontSize: '0.74rem', marginBottom: '0.3rem' }}>
                Keluaran Aksi Prosedur {runPulse > 0 ? `(Dijalankan #${runPulse})` : '(Otomatis)'}:
              </div>
              <div>&gt; Halo, {name1}</div>
              <div>&gt; Halo, {name2}</div>
              <div style={{ color: '#fca5a5', fontSize: '0.77rem', marginTop: '0.35rem' }}>
                Catatan: Prosedur tidak memiliki nilai <code className="mono">return</code>, sehingga tidak bisa dimasukkan ke operasi <code className="mono">cetakSapaan(&quot;Andi&quot;) + 10</code>.
              </div>
            </div>
          </div>
        )}

        <LabCodePanel
          title={kind === 'func' ? 'Blok & Kode Fungsi (Return)' : 'Blok & Kode Prosedur'}
          snapId={kind === 'func' ? 'k4a-func-rect' : 'k4d-proc-blockly'}
          altSnapId={kind === 'proc' ? 'k4c-proc-scratch' : undefined}
          altSnapLabel="My Blocks (Scratch)"
          stateOverride={kind === 'func' ? liveFuncState : liveProcState}
          highlightRules={
            kind === 'func'
              ? ['procedures_defreturn', 'procedures_callreturn']
              : ['procedures_defnoreturn', 'procedures_callnoreturn']
          }
          altHighlightRules={['sc_myblock_def', 'sc_myblock_call']}
          activePyLines={kind === 'func' ? [1, 2, 4, 5] : [1, 2, 4, 5]}
          activeJsLines={kind === 'func' ? [1, 2, 5, 6] : [1, 2, 5, 6]}
          syncNote={
            kind === 'func'
              ? `hitungLuas(${panjang}, ${lebar}) mengembalikan angka ${luas} ke variabel hasil.`
              : `cetakSapaan dipanggil dua kali (${name1}, ${name2}) tanpa nilai return.`
          }
          primarySnapLabel="Blok Blockly"
          onOpenSandbox={onOpenSandbox}
          activeTrace={kind === 'func' ? `return = ${luas}` : `aksi: Halo, ${name1} & Halo, ${name2}`}
          pythonCode={
            kind === 'func'
              ? `def hitungLuas(panjang, lebar):\n  return panjang * lebar\n\nhasil = hitungLuas(${panjang}, ${lebar})  # ${luas}\nprint(hasil)`
              : `def cetakSapaan(nama):\n  print("Halo, " + str(nama))\n\ncetakSapaan("${name1}")\ncetakSapaan("${name2}")`
          }
          jsCode={
            kind === 'func'
              ? `function hitungLuas(panjang, lebar) {\n  return panjang * lebar;\n}\n\nlet hasil = hitungLuas(${panjang}, ${lebar}); // ${luas}\nconsole.log(hasil);`
              : `function cetakSapaan(nama) {\n  console.log("Halo, " + nama);\n}\n\ncetakSapaan("${name1}");\ncetakSapaan("${name2}");`
          }
        />
      </div>
    </div>
  );
}
