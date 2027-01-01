import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as Blockly from 'blockly';
import { javascriptGenerator } from 'blockly/javascript';
import { pythonGenerator } from 'blockly/python';
import {
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Code2,
  FlaskConical,
  Footprints,
  HelpCircle,
  Maximize2,
  Play,
  RotateCcw,
  Terminal,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { BLOCK_GLOSSARY, PRESET_WALKTHROUGHS, TOOLBOX_GLOSSARY_GROUPS } from '../data/blockExplanations';
import { PREDICT_CHALLENGES, SANDBOX_MISSIONS } from '../data/deepLearning';
import { BLOCK_PRESETS, MPI_BLOCKLY_THEME, registerMpiBlocks } from '../lib/blocklyCustom';
import ScratchCatSprite from './ScratchCatSprite';
import { executeWorkspaceSafely, verifyWorkspaceCases } from '../lib/blockRunner';
import { sfx } from '../lib/sound';

const TOOLBOX_BLOCKLY = {
  kind: 'categoryToolbox',
  contents: [
    {
      kind: 'category',
      name: 'Logic',
      colour: '#eab308',
      contents: [
        { kind: 'block', type: 'controls_if' },
        { kind: 'block', type: 'logic_compare' },
        { kind: 'block', type: 'logic_operation' },
        { kind: 'block', type: 'logic_negate' },
        { kind: 'block', type: 'logic_boolean' },
      ],
    },
    {
      kind: 'category',
      name: 'Loops',
      colour: '#0d9488',
      contents: [
        { kind: 'block', type: 'controls_whileUntil' },
        { kind: 'block', type: 'controls_for' },
      ],
    },
    {
      kind: 'category',
      name: 'Math',
      colour: '#4f46e5',
      contents: [
        { kind: 'block', type: 'math_number' },
        { kind: 'block', type: 'math_arithmetic' },
        { kind: 'block', type: 'math_modulo' },
        { kind: 'block', type: 'math_round' },
      ],
    },
    {
      kind: 'category',
      name: 'Text',
      colour: '#16a34a',
      contents: [
        { kind: 'block', type: 'text' },
        { kind: 'block', type: 'text_join' },
        { kind: 'block', type: 'text_print' },
      ],
    },
    {
      kind: 'category',
      name: 'Lists',
      colour: '#7c3aed',
      contents: [
        { kind: 'block', type: 'lists_create_with' },
        { kind: 'block', type: 'lists_length' },
        { kind: 'block', type: 'lists_getIndex' },
      ],
    },
    { kind: 'sep' },
    {
      kind: 'category',
      name: 'Variables',
      colour: '#f97316',
      custom: 'VARIABLE',
    },
    {
      kind: 'category',
      name: 'Functions',
      colour: '#9333ea',
      custom: 'PROCEDURE',
    },
  ],
};

const TOOLBOX_SCRATCH = {
  kind: 'categoryToolbox',
  contents: [
    {
      kind: 'category',
      name: 'Motion',
      colour: '#4C97FF',
      contents: [
        { kind: 'block', type: 'sc_move_steps' },
        { kind: 'block', type: 'sc_goto_xy' },
        { kind: 'block', type: 'sc_change_x' },
        { kind: 'block', type: 'sc_change_y' },
        { kind: 'block', type: 'sc_set_x' },
        { kind: 'block', type: 'sc_set_y' },
        { kind: 'block', type: 'sc_x_pos' },
        { kind: 'block', type: 'sc_y_pos' },
      ],
    },
    {
      kind: 'category',
      name: 'Looks',
      colour: '#9966FF',
      contents: [
        { kind: 'block', type: 'sc_say_secs' },
        { kind: 'block', type: 'sc_say' },
      ],
    },
    {
      kind: 'category',
      name: 'Sound',
      colour: '#CF63CF',
      contents: [{ kind: 'block', type: 'sc_play_sound' }],
    },
    {
      kind: 'category',
      name: 'Events',
      colour: '#FFBF00',
      contents: [
        { kind: 'block', type: 'sc_when_flag' },
        { kind: 'block', type: 'sc_when_key' },
      ],
    },
    {
      kind: 'category',
      name: 'Control',
      colour: '#FFAB19',
      contents: [
        { kind: 'block', type: 'sc_wait' },
        { kind: 'block', type: 'sc_repeat' },
        { kind: 'block', type: 'sc_forever' },
        { kind: 'block', type: 'sc_if_then' },
        { kind: 'block', type: 'sc_if_else' },
        { kind: 'block', type: 'sc_repeat_until' },
      ],
    },
    {
      kind: 'category',
      name: 'Sensing',
      colour: '#5CB1D6',
      contents: [{ kind: 'block', type: 'sc_touching' }],
    },
    {
      kind: 'category',
      name: 'Operators',
      colour: '#59C059',
      contents: [
        { kind: 'block', type: 'math_number' },
        { kind: 'block', type: 'sc_text' },
        { kind: 'block', type: 'sc_math_op' },
        { kind: 'block', type: 'sc_compare' },
        { kind: 'block', type: 'sc_and' },
        { kind: 'block', type: 'sc_or' },
        { kind: 'block', type: 'sc_not' },
        { kind: 'block', type: 'sc_round' },
        { kind: 'block', type: 'sc_floor' },
        { kind: 'block', type: 'sc_join' },
        { kind: 'block', type: 'sc_pick_random' },
      ],
    },
    {
      kind: 'category',
      name: 'Variables',
      colour: '#FF8C1A',
      contents: [
        { kind: 'block', type: 'sc_set_var' },
        { kind: 'block', type: 'sc_change_var' },
        { kind: 'block', type: 'sc_get_var' },
      ],
    },
    {
      kind: 'category',
      name: 'My Blocks',
      colour: '#FF6680',
      contents: [
        { kind: 'block', type: 'sc_myblock_def' },
        { kind: 'block', type: 'sc_myblock_call' },
      ],
    },
  ],
};

// Interpreter & step tracer diimpor dari ../lib/blockRunner

const CANONICAL_BLOCK_SCALE = 0.9;

function fitBlocklyWorkspace(ws, host) {
  if (!ws || !host) return;
  try {
    const hostWidth = host.clientWidth || 600;
    const isNarrow = hostWidth < 520;
    ws.setScale(CANONICAL_BLOCK_SCALE);
    const m1 = ws.getMetrics();
    const bb = ws.getBlocksBoundingBox();
    const bw = Math.max(1, bb.right - bb.left);
    const bh = Math.max(1, bb.bottom - bb.top);
    const rightReserve = isNarrow ? 18 : 24;
    const availW = Math.max(80, (m1.viewWidth || hostWidth) - rightReserve);
    const availH = Math.max(80, (m1.viewHeight || 360) - 36);
    const widthFit = (availW / bw) * 0.96;
    const targetScale = isNarrow
      ? Math.max(0.78, Math.min(CANONICAL_BLOCK_SCALE, Math.min(widthFit, (availH / bh) * 0.96)))
      : CANONICAL_BLOCK_SCALE;
    if (Math.abs(targetScale - CANONICAL_BLOCK_SCALE) > 0.005) {
      ws.setScale(targetScale);
    }

    const m2 = ws.getMetrics();
    const renderedW = bw * targetScale;
    const padX = renderedW <= availW ? Math.max(14, Math.floor((availW - renderedW) / 2)) : 14;
    const renderedH = bh * targetScale;
    const padY = renderedH <= availH ? Math.max(12, Math.floor((availH - renderedH) / 2)) : 14;
    ws.scroll(padX - m2.contentLeft, padY - m2.contentTop);
  } catch {
    // Ignore fit issues on hidden tabs
  }
}

export default function CodeLabSandbox({
  presetIds = [],
  defaultPresetId,
  customInitialState = null,
  onClearCustomState,
  onPresetChange,
  onRunSuccess,
}) {
  const availablePresets = useMemo(
    () => presetIds.map((id) => BLOCK_PRESETS[id]).filter(Boolean),
    [presetIds]
  );
  const [selectedId, setSelectedId] = useState(
    defaultPresetId || availablePresets[0]?.id || 'k2-blockly-ifelse'
  );
  const preset = BLOCK_PRESETS[selectedId] || availablePresets[0];

  const hostRef = useRef(null);
  const wsRef = useRef(null);

  const [codeTab, setCodeTab] = useState('python');
  const [pyCode, setPyCode] = useState('');
  const [jsCode, setJsCode] = useState('');
  const [runResult, setRunResult] = useState(null);
  const [stepIndex, setStepIndex] = useState(-1);
  const [tracePicks, setTracePicks] = useState({});
  const [predictPick, setPredictPick] = useState(null);
  const [predictOpen, setPredictOpen] = useState(false);
  const [missionResults, setMissionResults] = useState(null);
  const [selectedBlockType, setSelectedBlockType] = useState(null);

  const predictChallenge = PREDICT_CHALLENGES[selectedId] || null;
  const missionSpec = SANDBOX_MISSIONS[selectedId] || null;
  const walkthrough = PRESET_WALKTHROUGHS[selectedId] || null;
  const selectedGlossary = selectedBlockType ? BLOCK_GLOSSARY[selectedBlockType] : null;
  const glossaryGroups =
    TOOLBOX_GLOSSARY_GROUPS[preset?.platform === 'scratch' ? 'scratch' : 'blockly'] || [];
  const hasCustomOverride = Boolean(
    customInitialState && customInitialState.presetId === selectedId && customInitialState.state
  );
  const serializedOverride = hasCustomOverride ? JSON.stringify(customInitialState.state) : '';

  useEffect(() => {
    if (defaultPresetId && BLOCK_PRESETS[defaultPresetId]) {
      setSelectedId(defaultPresetId);
      setRunResult(null);
      setStepIndex(-1);
      setTracePicks({});
      setPredictPick(null);
      setPredictOpen(false);
      setMissionResults(null);
      setSelectedBlockType(null);
    }
  }, [defaultPresetId]);

  useEffect(() => {
    registerMpiBlocks();
    const host = hostRef.current;
    if (!host || !preset) return;

    const ws = Blockly.inject(host, {
      renderer: preset.platform === 'scratch' ? 'zelos' : 'thrasos',
      theme: MPI_BLOCKLY_THEME,
      toolbox: preset.platform === 'scratch' ? TOOLBOX_SCRATCH : TOOLBOX_BLOCKLY,
      media: './blockly-media/',
      sounds: false,
      trashcan: true,
      zoom: { controls: false, wheel: false, startScale: CANONICAL_BLOCK_SCALE, maxScale: 1.4, minScale: 0.4 },
    });
    wsRef.current = ws;

    const initialState = serializedOverride ? JSON.parse(serializedOverride) : preset.state;
    Blockly.serialization.workspaces.load(initialState, ws);

    const fitWorkspace = () => fitBlocklyWorkspace(wsRef.current, hostRef.current);

    const syncCode = () => {
      try {
        setPyCode(pythonGenerator.workspaceToCode(ws) || '# Susun blok untuk melihat kode Python');
        setJsCode(javascriptGenerator.workspaceToCode(ws) || '// Susun blok untuk melihat kode JS');
      } catch {
        // Ignore partial drag generation error
      }
    };

    const listener = (ev) => {
      syncCode();
      if (ev?.type === Blockly.Events.SELECTED && ev.newElementId) {
        const blk = ws.getBlockById(ev.newElementId);
        if (blk && BLOCK_GLOSSARY[blk.type]) setSelectedBlockType(blk.type);
      } else if (
        (ev?.type === Blockly.Events.CLICK || ev?.type === Blockly.Events.BLOCK_CREATE) &&
        ev.blockId
      ) {
        const blk = ws.getBlockById(ev.blockId);
        if (blk && BLOCK_GLOSSARY[blk.type]) setSelectedBlockType(blk.type);
      }
    };
    ws.addChangeListener(listener);

    let disposed = false;
    let lastWidth = host.clientWidth;
    requestAnimationFrame(() => {
      if (disposed) return;
      fitWorkspace();
      syncCode();
    });

    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (disposed || !wsRef.current) return;
        for (const b of wsRef.current.getAllBlocks(false)) {
          b.initSvg?.();
          b.render?.(false);
        }
        Blockly.svgResize(wsRef.current);
        fitWorkspace();
      }).catch(() => {});
    }

    const ro = new ResizeObserver(() => {
      Blockly.svgResize(ws);
      const nextWidth = host.clientWidth;
      if (Math.abs(nextWidth - lastWidth) > 12) {
        lastWidth = nextWidth;
        fitWorkspace();
      }
    });
    ro.observe(host);

    return () => {
      disposed = true;
      ro.disconnect();
      try {
        ws.removeChangeListener(listener);
        ws.dispose();
      } catch {
        // Ignore Blockly dispose issues during reset/unmount
      }
      wsRef.current = null;
    };
  }, [preset, serializedOverride]);

  const handleRun = () => {
    if (!wsRef.current) return;
    sfx.run();
    wsRef.current.highlightBlock?.(null);
    setStepIndex(-1);
    const res = executeWorkspaceSafely(wsRef.current);
    setRunResult(res);
    onRunSuccess?.(selectedId, res);
  };

  const handleStartStep = () => {
    if (!wsRef.current) return;
    sfx.click();
    const res = executeWorkspaceSafely(wsRef.current, { collectTrace: true });
    setRunResult(res);
    setTracePicks({});
    if (res.traceSteps?.length) {
      setStepIndex(0);
      wsRef.current.highlightBlock?.(res.traceSteps[0].blockId || null);
    }
  };

  const handleMoveStep = (delta) => {
    const steps = runResult?.traceSteps || [];
    if (!steps.length) return;
    sfx.click();
    const nextIdx = Math.max(0, Math.min(steps.length - 1, stepIndex + delta));
    setStepIndex(nextIdx);
    wsRef.current?.highlightBlock?.(steps[nextIdx]?.blockId || null);
  };

  const handleStopStep = () => {
    sfx.click();
    setStepIndex(-1);
    wsRef.current?.highlightBlock?.(null);
  };

  const handleVerifyMission = () => {
    if (!wsRef.current || !missionSpec) return;
    const caseRes = verifyWorkspaceCases(wsRef.current, missionSpec.cases);
    setMissionResults(caseRes);
    const allPass = caseRes.every((c) => c.passed);
    if (allPass) {
      sfx.ok();
      onRunSuccess?.(selectedId, { missionPassed: true, missionId: missionSpec.id });
    } else {
      sfx.err();
    }
  };

  const handleReset = () => {
    if (!wsRef.current || !preset) return;
    sfx.click();
    try {
      registerMpiBlocks();
      wsRef.current.highlightBlock?.(null);
      onClearCustomState?.();
      wsRef.current.clear();
      Blockly.serialization.workspaces.load(preset.state, wsRef.current);
      fitBlocklyWorkspace(wsRef.current, hostRef.current);
    } catch {
      // Fallback: force safe re-init if Blockly internal state was mid-edit
    }
    setRunResult(null);
    setStepIndex(-1);
    setTracePicks({});
    setPredictPick(null);
    setPredictOpen(false);
    setMissionResults(null);
    setSelectedBlockType(null);
  };

  const handleZoom = (factor) => {
    const wsCur = wsRef.current;
    if (!wsCur) return;
    sfx.click();
    const next = Math.max(0.24, Math.min(1.4, (wsCur.scale || 0.85) * factor));
    wsCur.setScale(next);
    wsCur.scrollCenter?.();
  };

  if (!preset) return null;

  return (
    <div className="block-card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.55rem' }}>
        <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap', alignItems: 'center' }}>
          <span className={`badge ${preset.platform === 'scratch' ? 'warn' : ''}`}>
            {preset.platform === 'scratch' ? 'Scratch 3.0' : 'Google Blockly'}
          </span>
          <span className="badge ok">Praktek Drag &amp; Drop</span>
          <strong style={{ fontSize: '0.96rem' }}>{preset.title}</strong>
          {hasCustomOverride && (
            <span className="badge cyan">Nilai Simulasi Dimuat</span>
          )}
        </div>
        <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--muted)', flexBasis: '100%' }}>
          {preset.desc} · Tarik blok dari kategori kiri atau edit angka/teks langsung di kanvas.
        </p>
      </div>

      {availablePresets.length > 1 && (
        <div className="sim-preset-bar" aria-label="Pilih urutan contoh program">
          <span className="sim-preset-label">Urutan Uji:</span>
          {availablePresets.map((p, idx) => {
            const active = selectedId === p.id;
            const labelText = p.shortTitle || p.title.split(':')[0];
            return (
              <button
                key={p.id}
                type="button"
                className={`sim-preset-chip ${active ? 'active' : ''}`}
                onClick={() => {
                  sfx.click();
                  setSelectedId(p.id);
                  onPresetChange?.(p.id);
                  setRunResult(null);
                  setStepIndex(-1);
                  setTracePicks({});
                  setPredictPick(null);
                  setPredictOpen(false);
                  setMissionResults(null);
                  setSelectedBlockType(null);
                }}
              >
                {idx + 1}. {labelText}
              </button>
            );
          })}
        </div>
      )}

      {predictChallenge && (
        <div
          style={{
            marginBottom: '0.6rem',
            padding: predictOpen ? '0.65rem 0.85rem' : '0.45rem 0.75rem',
            borderRadius: '10px',
            background: '#f5f7ff',
            border: '1px solid rgba(79, 70, 229, 0.22)',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.81rem', fontWeight: 700, color: 'var(--accent)' }}>
              <HelpCircle size={15} />
              <span>Tebak Hasilnya Sebelum Jalankan</span>
            </div>
            <button
              type="button"
              className="btn btn-compact"
              onClick={() => {
                sfx.click();
                setPredictOpen((v) => !v);
              }}
            >
              {predictOpen ? 'Tutup Prediksi' : predictPick !== null ? 'Lihat Prediksi ✓' : 'Buka Tantangan Prediksi'}
            </button>
          </div>
          {predictOpen && (
            <div style={{ marginTop: '0.45rem' }}>
              <div style={{ fontSize: '0.84rem', fontWeight: 600, marginBottom: '0.4rem' }}>{predictChallenge.prompt}</div>
              <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                {predictChallenge.choices.map((ch, idx) => {
                  const active = predictPick === idx;
                  const isOk = idx === predictChallenge.correctIdx;
                  return (
                    <button
                      key={ch}
                      type="button"
                      className={`sim-preset-chip ${active ? 'active' : ''}`}
                      style={
                        active
                          ? isOk
                            ? { background: 'linear-gradient(145deg, #d3fae7 0%, #bbf3d7 100%)', borderColor: '#059669', color: '#065f46' }
                            : { background: 'linear-gradient(145deg, #fef0c0 0%, #fde08d 100%)', borderColor: '#d97706', color: '#78350f' }
                          : undefined
                      }
                      onClick={() => {
                        if (isOk) sfx.ok();
                        else sfx.click();
                        setPredictPick(idx);
                      }}
                    >
                      {ch}
                    </button>
                  );
                })}
              </div>
              {predictPick !== null && (
                <div style={{ marginTop: '0.4rem', fontSize: '0.81rem', color: predictPick === predictChallenge.correctIdx ? '#065f46' : '#92400e', fontWeight: 600 }}>
                  {predictPick === predictChallenge.correctIdx ? 'Prediksi tepat! ' : 'Cocokkan sekarang dengan klik Jalankan / Langkah: '}
                  <span style={{ fontWeight: 400, color: 'var(--text)' }}>{predictChallenge.explain}</span>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      <div className="sandbox-split">
        <div>
          <div ref={hostRef} className="sandbox-ws" aria-label={`Editor blok ${preset.title}`} />
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.55rem', flexWrap: 'wrap', marginTop: '0.65rem' }}>
            <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap', flex: '1 1 auto' }}>
              <button type="button" className="btn primary sb-run-btn" onClick={handleRun}>
                <Play size={16} aria-hidden="true" />
                <span>Jalankan Program</span>
              </button>
              <button type="button" className="btn" onClick={handleStartStep}>
                <Footprints size={16} aria-hidden="true" />
                <span>Langkah (Step)</span>
              </button>
              <button type="button" className="btn" onClick={handleReset}>
                <RotateCcw size={16} aria-hidden="true" />
                <span>Reset Blok</span>
              </button>
            </div>
            <div style={{ display: 'flex', gap: '0.35rem', alignItems: 'center' }}>
              <button
                type="button"
                className="btn icon"
                onClick={() => handleZoom(0.85)}
                aria-label="Perkecil blok"
                title="Perkecil"
              >
                <ZoomOut size={16} />
              </button>
              <button
                type="button"
                className="btn icon"
                onClick={() => handleZoom(1.18)}
                aria-label="Perbesar blok"
                title="Perbesar"
              >
                <ZoomIn size={16} />
              </button>
              <button
                type="button"
                className="btn icon"
                onClick={() => {
                  sfx.click();
                  fitBlocklyWorkspace(wsRef.current, hostRef.current);
                }}
                aria-label="Paskan blok ke layar"
                title="Pas Layar"
              >
                <Maximize2 size={15} />
              </button>
            </div>
          </div>
        </div>

        <div className="sandbox-output-grid">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', minWidth: 0 }}>
            <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
              <button
                type="button"
                className="btn"
                style={codeTab === 'python' ? { background: 'var(--accent-soft)', color: 'var(--accent)', borderColor: 'var(--accent)' } : undefined}
                onClick={() => setCodeTab('python')}
              >
                <Code2 size={15} />
                <span>Python</span>
              </button>
              <button
                type="button"
                className="btn"
                style={codeTab === 'js' ? { background: 'var(--accent-soft)', color: 'var(--accent)', borderColor: 'var(--accent)' } : undefined}
                onClick={() => setCodeTab('js')}
              >
                <Code2 size={15} />
                <span>JavaScript</span>
              </button>
              <button
                type="button"
                className="btn"
                style={codeTab === 'glossary' ? { background: 'var(--accent-soft)', color: 'var(--accent)', borderColor: 'var(--accent)' } : undefined}
                onClick={() => {
                  sfx.click();
                  setCodeTab('glossary');
                }}
              >
                <BookOpen size={15} />
                <span>Kamus Blok (ID)</span>
              </button>
            </div>

            {codeTab === 'glossary' ? (
              <div
                style={{
                  maxHeight: '340px',
                  overflowY: 'auto',
                  padding: '0.7rem',
                  borderRadius: '12px',
                  border: '1px solid var(--border)',
                  background: 'var(--surface-muted)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.6rem',
                }}
              >
                {glossaryGroups.map((grp) => (
                  <div key={grp.cat} style={{ background: '#ffffff', padding: '0.58rem 0.7rem', borderRadius: '10px', border: '1px solid var(--border)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginBottom: '0.25rem' }}>
                      <span
                        className="badge"
                        style={{
                          background: `${grp.color}20`,
                          color: grp.color === '#eab308' || grp.color === '#FFBF00' ? '#854d0e' : grp.color,
                        }}
                      >
                        {grp.cat}
                      </span>
                      <span style={{ fontSize: '0.76rem', color: 'var(--muted)' }}>{grp.desc}</span>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.32rem', marginTop: '0.35rem' }}>
                      {grp.types.map((t) => {
                        const info = BLOCK_GLOSSARY[t];
                        if (!info) return null;
                        return (
                          <div key={t} style={{ fontSize: '0.77rem', lineHeight: 1.4, paddingTop: '0.22rem', borderTop: '1px dashed var(--border)' }}>
                            <code className="mono" style={{ fontWeight: 700, color: 'var(--accent)' }}>{info.labelEn}</code>{' '}
                            <span style={{ color: 'var(--text)' }}>→ {info.meaningId}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <pre className="code-pre">
                <code>{codeTab === 'python' ? pyCode : jsCode}</code>
              </pre>
            )}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem', minWidth: 0 }}>

          {stepIndex >= 0 && runResult?.traceSteps?.length > 0 && (() => {
            const steps = runResult.traceSteps;
            const curStep = steps[Math.min(stepIndex, steps.length - 1)];
            const dpPick = tracePicks[curStep.id] ?? null;
            return (
              <div
                style={{
                  padding: '0.75rem 0.85rem',
                  borderRadius: '12px',
                  background: '#eff6ff',
                  border: '1.5px solid #93c5fd',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap', marginBottom: '0.4rem' }}>
                  <span className="badge cyan">
                    Langkah {stepIndex + 1}/{steps.length}: {curStep.title}
                  </span>
                  <div style={{ display: 'flex', gap: '0.3rem' }}>
                    <button type="button" className="btn" style={{ minHeight: '2rem', padding: '0.2rem 0.55rem', fontSize: '0.76rem' }} disabled={stepIndex <= 0} onClick={() => handleMoveStep(-1)}>
                      <ChevronLeft size={14} /> Mundur
                    </button>
                    <button type="button" className="btn primary" style={{ minHeight: '2rem', padding: '0.2rem 0.6rem', fontSize: '0.76rem' }} disabled={stepIndex >= steps.length - 1} onClick={() => handleMoveStep(1)}>
                      Lanjut <ChevronRight size={14} />
                    </button>
                    <button type="button" className="btn" style={{ minHeight: '2rem', padding: '0.2rem 0.5rem', fontSize: '0.74rem' }} onClick={handleStopStep}>
                      Tutup
                    </button>
                  </div>
                </div>
                <div style={{ fontSize: '0.83rem', fontWeight: 600, color: '#0f172a' }}>{curStep.detail}</div>
                {Object.keys(curStep.varsSnapshot || {}).length > 0 && (
                  <div className="mono" style={{ marginTop: '0.35rem', fontSize: '0.76rem', color: '#1e40af' }}>
                    Memori: {Object.entries(curStep.varsSnapshot).map(([k, v]) => `${k}=${v}`).join(' · ')}
                  </div>
                )}
                {curStep.decisionPrompt && (
                  <div style={{ marginTop: '0.5rem', padding: '0.55rem 0.65rem', borderRadius: '9px', background: '#ffffff', border: '1px solid #bfdbfe' }}>
                    <div style={{ fontSize: '0.78rem', fontWeight: 700, marginBottom: '0.3rem', color: '#1d4ed8' }}>
                      Cek Pemahaman Aktif: {curStep.decisionPrompt.q}
                    </div>
                    <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
                      {curStep.decisionPrompt.choices.map((c, idx) => {
                        const chosen = dpPick === idx;
                        const ok = idx === curStep.decisionPrompt.expectedIdx;
                        return (
                          <button
                            key={c}
                            type="button"
                            className={`sim-preset-chip ${chosen ? 'active' : ''}`}
                            style={
                              chosen
                                ? ok
                                  ? { background: '#059669', borderColor: '#059669', color: '#fff' }
                                  : { background: '#dc2626', borderColor: '#dc2626', color: '#fff' }
                                : undefined
                            }
                            onClick={() => {
                              if (ok) sfx.ok();
                              else sfx.err();
                              setTracePicks((prev) => ({ ...prev, [curStep.id]: idx }));
                            }}
                          >
                            {c}
                          </button>
                        );
                      })}
                    </div>
                    {dpPick !== null && (
                      <div style={{ marginTop: '0.3rem', fontSize: '0.76rem', color: dpPick === curStep.decisionPrompt.expectedIdx ? '#065f46' : '#991b1b', fontWeight: 600 }}>
                        {curStep.decisionPrompt.reason}
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })()}

          <div className="console-box" role="status" aria-live="polite">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: '#94a3b8', marginBottom: '0.35rem', fontSize: '0.75rem' }}>
              <Terminal size={13} />
              <span>Keluaran &amp; Jejak Variabel</span>
            </div>
            {!runResult ? (
              <span style={{ color: '#94a3b8' }}>
                Ubah angka atau susunan blok di kanvas, lalu klik &ldquo;Jalankan Program&rdquo; atau &ldquo;Langkah (Step)&rdquo;.
              </span>
            ) : (
              <>
                {runResult.logs.length > 0 ? (
                  runResult.logs.map((line, i) => <div key={i}>&gt; {line}</div>)
                ) : (
                  <div>&gt; Blok selesai dijalankan.</div>
                )}
                {Object.keys(runResult.vars).length > 0 && (
                  <div style={{ marginTop: '0.4rem', color: '#93c5fd', fontSize: '0.78rem' }}>
                    Variabel: {Object.entries(runResult.vars).map(([k, v]) => `${k}=${v}`).join(' · ')}
                  </div>
                )}
                {runResult.spriteMoved && (
                  <div style={{ marginTop: '0.35rem', color: '#fde68a', fontSize: '0.78rem', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                    <ScratchCatSprite size={26} />
                    <span>Posisi Akhir Sprite Kucing: (x = {runResult.sprite.x}, y = {runResult.sprite.y})</span>
                  </div>
                )}
              </>
            )}
          </div>

          {missionSpec && (
            <div
              style={{
                padding: '0.75rem 0.85rem',
                borderRadius: '12px',
                background: missionResults?.every((c) => c.passed) ? 'var(--ok-soft)' : 'var(--warn-soft)',
                border: `1px solid ${missionResults?.every((c) => c.passed) ? '#86efac' : '#fde68a'}`,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.45rem', marginBottom: '0.4rem' }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.82rem', fontWeight: 700, color: '#0f172a' }}>
                  <FlaskConical size={15} color="var(--accent)" />
                  <span>Misi Uji Multi-Kasus</span>
                </span>
                <button type="button" className="btn primary" style={{ minHeight: '2.15rem', padding: '0.25rem 0.7rem', fontSize: '0.78rem' }} onClick={handleVerifyMission}>
                  <CheckCircle2 size={14} />
                  <span>Uji Perbaikan Blok</span>
                </button>
              </div>
              <p style={{ margin: '0 0 0.45rem', fontSize: '0.8rem', color: 'var(--text)' }}>{missionSpec.goal}</p>
              {missionResults && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.28rem', fontSize: '0.78rem' }}>
                  {missionResults.map((c) => (
                    <div
                      key={c.label}
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        gap: '0.4rem',
                        padding: '0.3rem 0.55rem',
                        borderRadius: '7px',
                        background: c.passed ? '#ffffffcc' : '#fef2f2',
                        color: c.passed ? '#065f46' : '#991b1b',
                        fontWeight: 600,
                      }}
                    >
                      <span className="mono">{c.label}</span>
                      <span className="mono">
                        {c.passed ? `✓ Hasil: ${c.actual}` : `✗ Keluar "${c.actual}" (seharusnya "${c.expected}")`}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {(selectedGlossary || walkthrough) && stepIndex < 0 && (
            <div
              style={{
                padding: '0.72rem 0.85rem',
                borderRadius: '12px',
                background: selectedGlossary ? '#eef2ff' : 'var(--surface-muted)',
                border: `1px solid ${selectedGlossary ? 'rgba(79, 70, 229, 0.32)' : 'var(--border)'}`,
              }}
              aria-live="polite"
            >
              {selectedGlossary ? (
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.5rem' }}>
                  <div style={{ fontSize: '0.8rem', lineHeight: 1.48 }}>
                    <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', alignItems: 'center', marginBottom: '0.22rem' }}>
                      <span
                        className="badge"
                        style={{
                          background: `${selectedGlossary.color}20`,
                          color: selectedGlossary.color === '#eab308' ? '#854d0e' : selectedGlossary.color,
                        }}
                      >
                        {selectedGlossary.category}
                      </span>
                      <code className="mono" style={{ fontWeight: 700, color: 'var(--text)' }}>
                        {selectedGlossary.labelEn}
                      </code>
                    </div>
                    <div>
                      <strong>Arti:</strong> {selectedGlossary.meaningId}{' '}
                      <span style={{ color: 'var(--muted)' }}>({selectedGlossary.howToUse})</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    aria-label="Tutup penjelasan blok terpilih"
                    onClick={() => setSelectedBlockType(null)}
                    style={{
                      border: 'none',
                      background: 'none',
                      color: 'var(--muted)',
                      cursor: 'pointer',
                      padding: '0.2rem',
                      flexShrink: 0,
                    }}
                  >
                    <X size={15} />
                  </button>
                </div>
              ) : (
                <div style={{ fontSize: '0.79rem', color: 'var(--muted)' }}>
                  <BookOpen size={13} color="var(--accent)" style={{ verticalAlign: '-2px', marginRight: '0.35rem' }} />
                  <strong>Belajar Mandiri:</strong> Klik blok mana pun di kanvas untuk melihat artinya, atau buka bedah alur di bawah.
                </div>
              )}

              {walkthrough && (
                <details className="deep-drawer" style={{ marginTop: '0.5rem' }}>
                  <summary>Penjelasan Susunan Blok Program Ini</summary>
                  <div className="deep-drawer-body" style={{ paddingTop: '0.45rem' }}>
                    <p style={{ margin: '0 0 0.4rem', fontSize: '0.78rem', color: 'var(--muted)', lineHeight: 1.45 }}>
                      {walkthrough.summary}
                    </p>
                    <ol style={{ margin: 0, paddingLeft: '1.15rem', display: 'flex', flexDirection: 'column', gap: '0.3rem', fontSize: '0.77rem', lineHeight: 1.45 }}>
                      {walkthrough.steps.map((s, idx) => (
                        <li key={idx}>
                          <code className="mono" style={{ fontWeight: 700, color: '#0f172a' }}>{s.block}</code>{' '}
                          <span style={{ color: 'var(--text)' }}>— {s.role}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </details>
              )}
            </div>
          )}
          </div>
        </div>
      </div>
    </div>
  );
}
