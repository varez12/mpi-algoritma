import React, { useState } from 'react';
import { Blocks, BookOpen, Code2, ExternalLink, Link2, Terminal } from 'lucide-react';
import BlocklySnap from './BlocklySnap';
import { LAB_BLOCK_NOTES } from '../data/blockExplanations';
import { sfx } from '../lib/sound';

function HighlightedCode({ code, activeLines = [] }) {
  const activeSet = new Set(activeLines);
  const lines = String(code || '').split('\n');
  return (
    <pre className="code-pre">
      <code>
        {lines.map((line, i) => {
          const isAct = activeSet.has(i + 1);
          return (
            <span key={i} className={`code-line ${isAct ? 'active' : ''}`}>
              {line || ' '}
            </span>
          );
        })}
      </code>
    </pre>
  );
}

export default function LabCodePanel({
  title = 'Kode & Blok Program',
  snapId,
  altSnapId,
  stateOverride = null,
  altStateOverride = null,
  highlightRules = [],
  altHighlightRules = [],
  altSnapLabel = 'Versi Scratch',
  primarySnapLabel = 'Blok Visual',
  pythonCode,
  jsCode,
  activePyLines = [],
  activeJsLines = [],
  syncNote = '',
  activeTrace,
  capHeight = 0,
  onOpenSandbox,
}) {
  const [tab, setTab] = useState('blocks');
  const [useAltSnap, setUseAltSnap] = useState(false);

  const isAlt = Boolean(useAltSnap && altSnapId);
  const currentSnapId = isAlt ? altSnapId : snapId;
  const currentOverride = isAlt ? altStateOverride : stateOverride;
  const currentHighlights = isAlt && altHighlightRules.length ? altHighlightRules : highlightRules;
  const effectiveTab = !currentSnapId && (tab === 'blocks' || tab === 'explain') ? 'python' : tab;

  return (
    <div className="lab-code-panel">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.55rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap' }}>
          <span className="badge" style={{ gap: '0.35rem' }}>
            <Code2 size={13} />
            <span>{title}</span>
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.73rem', fontWeight: 700, color: '#059669' }}>
            <Link2 size={13} />
            <span>Tersinkron Live</span>
          </span>
        </div>
        {onOpenSandbox && (
          <button
            type="button"
            className="btn"
            style={{ minHeight: '2.2rem', padding: '0.28rem 0.68rem', fontSize: '0.78rem' }}
            onClick={() => {
              sfx.click();
              onOpenSandbox(currentSnapId, currentOverride);
            }}
          >
            <ExternalLink size={13} />
            <span>Buka di Editor Blok</span>
          </button>
        )}
      </div>

      <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap', marginBottom: '0.55rem' }}>
        {Boolean(snapId) && (
          <>
            <button
              type="button"
              className={`btn ${effectiveTab === 'blocks' ? 'primary' : ''}`}
              style={{ minHeight: '2.25rem', padding: '0.28rem 0.7rem', fontSize: '0.79rem' }}
              onClick={() => {
                sfx.click();
                setTab('blocks');
              }}
            >
              <Blocks size={14} />
              <span>{primarySnapLabel}</span>
            </button>
            <button
              type="button"
              className={`btn ${effectiveTab === 'explain' ? 'primary' : ''}`}
              style={{ minHeight: '2.25rem', padding: '0.28rem 0.7rem', fontSize: '0.79rem' }}
              onClick={() => {
                sfx.click();
                setTab('explain');
              }}
            >
              <BookOpen size={14} />
              <span>Arti Blok</span>
            </button>
          </>
        )}
        <button
          type="button"
          className={`btn ${effectiveTab === 'python' ? 'primary' : ''}`}
          style={{ minHeight: '2.25rem', padding: '0.28rem 0.7rem', fontSize: '0.79rem' }}
          onClick={() => {
            sfx.click();
            setTab('python');
          }}
        >
          <Code2 size={14} />
          <span>Python</span>
        </button>
        <button
          type="button"
          className={`btn ${effectiveTab === 'js' ? 'primary' : ''}`}
          style={{ minHeight: '2.25rem', padding: '0.28rem 0.7rem', fontSize: '0.79rem' }}
          onClick={() => {
            sfx.click();
            setTab('js');
          }}
        >
          <Code2 size={14} />
          <span>JavaScript</span>
        </button>
      </div>

      {effectiveTab === 'blocks' && altSnapId && (
        <div style={{ display: 'flex', gap: '0.35rem', marginBottom: '0.5rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            className={`btn ${!useAltSnap ? 'ok' : ''}`}
            style={{ minHeight: '2.05rem', padding: '0.22rem 0.65rem', fontSize: '0.75rem' }}
            onClick={() => {
              sfx.click();
              setUseAltSnap(false);
            }}
          >
            Blockly
          </button>
          <button
            type="button"
            className={`btn ${useAltSnap ? 'ok' : ''}`}
            style={{ minHeight: '2.05rem', padding: '0.22rem 0.65rem', fontSize: '0.75rem' }}
            onClick={() => {
              sfx.click();
              setUseAltSnap(true);
            }}
          >
            {altSnapLabel}
          </button>
        </div>
      )}

      {effectiveTab === 'blocks' && currentSnapId && (
        <BlocklySnap
          presetId={currentSnapId}
          stateOverride={currentOverride}
          highlightRules={currentHighlights}
          scale={0.9}
          capHeight={capHeight}
        />
      )}

      {effectiveTab === 'explain' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
          {(LAB_BLOCK_NOTES[currentSnapId] || []).map((note, idx) => (
            <div
              key={idx}
              style={{
                padding: '0.52rem 0.7rem',
                borderRadius: '9px',
                background: '#ffffff',
                border: '1px solid var(--border)',
                fontSize: '0.8rem',
                lineHeight: 1.45,
                color: 'var(--text)',
              }}
            >
              <strong>{idx + 1}.</strong> {note}
            </div>
          ))}
        </div>
      )}

      {effectiveTab === 'python' && <HighlightedCode code={pythonCode} activeLines={activePyLines} />}

      {effectiveTab === 'js' && <HighlightedCode code={jsCode} activeLines={activeJsLines} />}

      {syncNote && (
        <div
          style={{
            marginTop: '0.5rem',
            padding: '0.45rem 0.68rem',
            borderRadius: '9px',
            background: '#fffbeb',
            border: '1px solid #fde68a',
            color: '#92400e',
            fontSize: '0.77rem',
            fontWeight: 600,
          }}
        >
          {syncNote}
        </div>
      )}

      {activeTrace && (
        <div
          style={{
            marginTop: '0.5rem',
            padding: '0.52rem 0.72rem',
            borderRadius: '10px',
            background: '#0f172a',
            color: '#a7f3d0',
            fontSize: '0.77rem',
            fontFamily: "'JetBrains Mono', monospace",
            display: 'flex',
            alignItems: 'center',
            gap: '0.45rem',
          }}
        >
          <Terminal size={13} style={{ flexShrink: 0 }} />
          <span>{activeTrace}</span>
        </div>
      )}
    </div>
  );
}
