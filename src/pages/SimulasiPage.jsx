import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Binary,
  Blocks,
  Calculator,
  Cpu,
  FlaskConical,
  Gamepad2,
  GitBranch,
  Layers,
  Thermometer,
} from 'lucide-react';
import CodeLabSandbox from '../components/CodeLabSandbox';
import { ModularLab, NumericModLab } from '../components/ExtraSimLabs';
import {
  ConverterStepLab,
  GravityCanvasLab,
  IfElseLab,
  MiniGameStage,
  TempChartLab,
} from '../components/Simulations';
import { sfx } from '../lib/sound';

const SIM_TOPICS = [
  {
    id: 'A',
    num: '1',
    title: 'Scratch vs Blockly',
    subtitle: 'Gim Mini · Susun Blok',
    desc: 'Kendalikan Sprite Kucing di Gim Kejar Bintang sambil melihat blok & kode menyala live, lalu rakit ulang bloknya di Editor.',
    color: '#4f46e5',
    tone: 'indigo',
    defaultScenario: 'minigame',
    presets: ['k1-minigame', 'k1-basic', 'k1-blockly-hello'],
    modes: [
      { id: 'minigame', label: '1. Gim Kejar Bintang (Live)', Icon: Gamepad2 },
      { id: 'sandbox', label: '2. Editor Susun Blok Bebas', Icon: Blocks },
    ],
  },
  {
    id: 'F',
    num: '2',
    title: 'Logika If–Else',
    subtitle: 'Simulasi Live · Uji Bug',
    desc: 'Geser nilai di Simulasi If–Else untuk melihat jalur DO/ELSE bekerja langsung, lalu modifikasi bloknya di Editor.',
    color: '#2563eb',
    tone: 'blue',
    defaultScenario: 'ifelse',
    presets: ['k2-blockly-ifelse', 'bug-a-gt75'],
    modes: [
      { id: 'ifelse', label: '1. Simulasi If–Else (Live)', Icon: GitBranch },
      { id: 'sandbox', label: '2. Editor Susun Blok Bebas', Icon: Blocks },
    ],
  },
  {
    id: 'B',
    num: '3',
    title: 'Numerik & Modulus',
    subtitle: 'Simulasi Live · Susun Blok',
    desc: 'Uji urutan KABATAKU vs wadah total, lihat visualisasi pembagian tim (mod), lalu susun & uji bloknya di Editor.',
    color: '#0891b2',
    tone: 'cyan',
    defaultScenario: 'numeric',
    presets: ['k3b-average-blockly', 'k3b-average-scratch', 'k3a-mod-blockly', 'bug-b-avg-order'],
    modes: [
      { id: 'numeric', label: '1. Simulasi Memori & Mod (Live)', Icon: Calculator },
      { id: 'sandbox', label: '2. Editor Susun Blok Bebas', Icon: Blocks },
    ],
  },
  {
    id: 'C',
    num: '4',
    title: 'Fungsi & Prosedur',
    subtitle: 'Mesin Modular · Susun Blok',
    desc: 'Bandingkan mesin Fungsi (return nilai) vs Prosedur (aksi tanpa return) secara visual lalu modifikasi bloknya di Editor.',
    color: '#7c3aed',
    tone: 'violet',
    defaultScenario: 'modular',
    presets: ['k4a-func-rect', 'k4b-func-square', 'k4d-proc-blockly', 'k4c-proc-scratch', 'bug-c-func-op'],
    modes: [
      { id: 'modular', label: '1. Mesin Fungsi vs Prosedur (Live)', Icon: Layers },
      { id: 'sandbox', label: '2. Editor Susun Blok Bebas', Icon: Blocks },
    ],
  },
  {
    id: 'D',
    num: '5',
    title: 'Sains & Gravitasi',
    subtitle: 'Gravitasi · Suhu · Susun Blok',
    desc: 'Amati simulasi gravitasi & grafik suhu per frame secara live, lalu ubah blok rumusnya di Editor.',
    color: '#059669',
    tone: 'emerald',
    defaultScenario: 'gravity',
    presets: ['k5b-temp-blockly', 'k5a-gravity-scratch', 'bug-d-temp-ratio'],
    modes: [
      { id: 'gravity', label: '1. Simulasi Gravitasi (Live)', Icon: FlaskConical },
      { id: 'temp', label: '2. Konversi Suhu & Grafik', Icon: Thermometer },
      { id: 'sandbox', label: '3. Editor Susun Blok Bebas', Icon: Blocks },
    ],
  },
  {
    id: 'E',
    num: '6',
    title: 'Konverter Bilangan',
    subtitle: 'Biner · Oktal · Heks · Susun Blok',
    desc: 'Jalankan konverter desimal-biner langkah demi langkah, lalu ubah blok perulangannya di Editor.',
    color: '#d97706',
    tone: 'amber',
    defaultScenario: 'converter',
    presets: ['k6a-bin-blockly', 'k6a-bin-scratch', 'bug-e-bin-reverse'],
    modes: [
      { id: 'converter', label: '1. Konverter Bilangan (Live)', Icon: Binary },
      { id: 'sandbox', label: '2. Editor Susun Blok Bebas', Icon: Blocks },
    ],
  },
];

function resolveTopic(scenario, preset) {
  if (scenario && scenario !== 'sandbox') {
    const byMode = SIM_TOPICS.find((t) => t.modes.some((m) => m.id === scenario));
    if (byMode) return byMode;
  }
  const byPreset = SIM_TOPICS.find((t) => t.presets.includes(preset));
  return byPreset || SIM_TOPICS[0];
}

export default function SimulasiPage({
  activeScenario,
  onSelectScenario,
  activePreset,
  onSelectPreset,
  onBlockRun,
  onOpenModule,
  onGoToKuis,
}) {
  const [sandboxOverride, setSandboxOverride] = useState(null);

  const currentTopic = resolveTopic(activeScenario, activePreset);
  const topicIndex = SIM_TOPICS.findIndex((t) => t.id === currentTopic.id);
  const prevTopic = topicIndex > 0 ? SIM_TOPICS[topicIndex - 1] : null;
  const nextTopic = topicIndex >= 0 && topicIndex + 1 < SIM_TOPICS.length ? SIM_TOPICS[topicIndex + 1] : null;
  const currentMode = currentTopic.modes.some((m) => m.id === activeScenario)
    ? activeScenario
    : currentTopic.defaultScenario;

  const handleSelectTopic = (topic) => {
    sfx.click();
    setSandboxOverride(null);
    onSelectPreset(topic.presets[0]);
    onSelectScenario(topic.defaultScenario);
  };

  const handleOpenInSandbox = (presetId, customState = null) => {
    setSandboxOverride(customState ? { presetId, state: customState } : null);
    if (presetId) onSelectPreset(presetId);
    onSelectScenario('sandbox');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
      <header className="sim-page-compact">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', flexWrap: 'wrap' }}>
          <span className="badge cyan">
            <Cpu size={13} />
            <span>Lab Praktek &amp; Drag-and-Drop</span>
          </span>
          <h2 style={{ margin: 0, fontSize: '1.22rem' }}>Simulasi Live &amp; Editor Susun Blok</h2>
        </div>
        <p style={{ margin: '0.2rem 0 0', color: 'var(--muted)', fontSize: '0.86rem' }}>
          Beda dengan tab Materi (memahami konsep terbimbing): di Simulasi ini kamu mengendalikan langsung panggung/lab interaktif serta merakit dan mengubah blok kode bebas (drag &amp; drop).
        </p>
      </header>

      <div className="m1-materi-shell">
        <aside className="mod-sidebar" aria-label="Pilih materi simulasi">
          {SIM_TOPICS.map((t) => {
            const isActive = currentTopic.id === t.id;
            return (
              <button
                key={t.id}
                type="button"
                className={`ms-item ${isActive ? `active tone-${t.tone || 'indigo'}` : ''}`}
                onClick={() => handleSelectTopic(t)}
              >
                <span className="ms-num">{t.num}</span>
                <span className="ms-meta">
                  <b>{t.title}</b>
                  <small>{t.subtitle}</small>
                </span>
              </button>
            );
          })}
        </aside>

        <div className="mod-content">
          <div className={`card sim-topic-head compact tone-${currentTopic.tone || 'indigo'}`} style={{ borderTop: `4px solid ${currentTopic.color}` }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                <span
                  className={`badge ${currentTopic.tone === 'emerald' ? 'ok' : currentTopic.tone === 'amber' ? 'warn' : currentTopic.tone === 'indigo' ? '' : (currentTopic.tone || '')}`.trim()}
                >
                  Simulasi Topik {currentTopic.num}
                </span>
                <h3 style={{ margin: 0, fontSize: '1.08rem' }}>{currentTopic.title}</h3>
              </div>
              <span style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>
                {currentTopic.modes.length > 1
                  ? `${currentTopic.modes.length} mode berurutan`
                  : `${currentTopic.presets.length} contoh terstruktur`}
              </span>
            </div>
            <p style={{ margin: '0.25rem 0 0', fontSize: '0.84rem', color: 'var(--muted)' }}>{currentTopic.desc}</p>

            {currentTopic.modes.length > 1 && (
              <div className="sim-mode-bar" role="tablist" aria-label="Mode laboratorium topik ini">
                {currentTopic.modes.map(({ id, label, Icon }) => {
                  const active = currentMode === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      className={`btn sim-mode-btn ${active ? 'primary' : ''}`}
                      onClick={() => {
                        sfx.click();
                        setSandboxOverride(null);
                        if (id === 'sandbox' && !currentTopic.presets.includes(activePreset)) {
                          onSelectPreset(currentTopic.presets[0]);
                        }
                        onSelectScenario(id);
                      }}
                    >
                      <Icon size={15} aria-hidden="true" />
                      <span>{label}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {currentMode === 'sandbox' && (
            <CodeLabSandbox
              presetIds={currentTopic.presets}
              defaultPresetId={
                currentTopic.presets.includes(activePreset)
                  ? activePreset
                  : currentTopic.presets[0]
              }
              customInitialState={sandboxOverride}
              onClearCustomState={() => setSandboxOverride(null)}
              onPresetChange={(pid) => {
                setSandboxOverride(null);
                onSelectPreset(pid);
              }}
              onRunSuccess={onBlockRun}
            />
          )}

          {currentMode === 'ifelse' && (
            <IfElseLab onOpenSandbox={handleOpenInSandbox} />
          )}

          {currentMode === 'minigame' && (
            <MiniGameStage
              onOpenSandbox={handleOpenInSandbox}
              autoStartOnKeys={currentMode === 'minigame'}
            />
          )}

          {currentMode === 'numeric' && (
            <NumericModLab onOpenSandbox={handleOpenInSandbox} />
          )}

          {currentMode === 'modular' && (
            <ModularLab onOpenSandbox={handleOpenInSandbox} />
          )}

          {currentMode === 'gravity' && (
            <GravityCanvasLab onOpenSandbox={handleOpenInSandbox} />
          )}

          {currentMode === 'temp' && (
            <TempChartLab onOpenSandbox={handleOpenInSandbox} />
          )}

          {currentMode === 'converter' && (
            <ConverterStepLab onOpenSandbox={handleOpenInSandbox} />
          )}

          <div className="stage-nav-bar">
            <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap', alignItems: 'center' }}>
              {prevTopic && (
                <button
                  type="button"
                  className="btn"
                  onClick={() => {
                    handleSelectTopic(prevTopic);
                    window.scrollTo?.({ top: 0, behavior: 'smooth' });
                  }}
                >
                  <ArrowLeft size={15} />
                  <span>Simulasi {prevTopic.num}: {prevTopic.title}</span>
                </button>
              )}
              {onOpenModule && (
                <button
                  type="button"
                  className="btn"
                  onClick={() => {
                    sfx.click();
                    onOpenModule(currentTopic.id);
                    window.scrollTo?.({ top: 0, behavior: 'smooth' });
                  }}
                >
                  <span>Baca Materi {currentTopic.num}</span>
                </button>
              )}
            </div>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', justifyContent: 'flex-end' }}>
              {nextTopic ? (
                <>
                  <button
                    type="button"
                    className="btn"
                    onClick={() => {
                      sfx.click();
                      onGoToKuis();
                    }}
                  >
                    <Award size={15} />
                    <span>Ke Halaman Kuis</span>
                  </button>
                  <button
                    type="button"
                    className="btn primary"
                    onClick={() => {
                      handleSelectTopic(nextTopic);
                      window.scrollTo?.({ top: 0, behavior: 'smooth' });
                    }}
                  >
                    <span>Simulasi {nextTopic.num}: {nextTopic.title}</span>
                    <ArrowRight size={15} />
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  className="btn primary"
                  onClick={() => {
                    sfx.click();
                    onGoToKuis();
                  }}
                >
                  <span>Lanjut ke Kuis &amp; Evaluasi Akhir</span>
                  <ArrowRight size={16} />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
