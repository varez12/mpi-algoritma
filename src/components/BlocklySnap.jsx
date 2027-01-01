import React, { useEffect, useRef } from 'react';
import * as Blockly from 'blockly';
import { BLOCK_PRESETS, MPI_BLOCKLY_THEME, registerMpiBlocks } from '../lib/blocklyCustom';

function forceRemeasureWorkspace(ws) {
  const blocks = ws.getAllBlocks(false);
  for (const b of blocks) {
    if (typeof b.initSvg === 'function') b.initSvg();
    if (typeof b.render === 'function') b.render(false);
  }
  if (typeof ws.render === 'function') ws.render();
}

function resolveVerticalOverlaps(ws) {
  const tops = ws.getTopBlocks(true);
  if (tops.length < 2) return;
  const placed = [];
  for (const b of tops) {
    const r = b.getBoundingRectangle();
    let dy = 0;
    for (const p of placed) {
      const overlapX = r.left < p.right + 16 && r.right + 16 > p.left;
      const overlapY = r.top + dy < p.bottom + 14 && r.bottom + dy + 14 > p.top;
      if (overlapX && overlapY) {
        dy = Math.max(dy, p.bottom - r.top + 18);
      }
    }
    if (dy > 0) b.moveBy(0, dy);
    const nr = b.getBoundingRectangle();
    placed.push(nr);
  }
}

function matchesRule(type, summary, rule) {
  if (!rule) return false;
  if (typeof rule === 'string') return type === rule;
  if (rule.type && type !== rule.type) return false;
  if (rule.notIncludes && summary.includes(rule.notIncludes)) return false;
  if (rule.exactText) {
    const escaped = rule.exactText.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const re = new RegExp(`(?:^|["“‘']\\s*)${escaped}(?:$|\\s*["”’'])`);
    return re.test(summary);
  }
  if (rule.includes) {
    return summary.includes(rule.includes);
  }
  return Boolean(rule.type);
}

function applyHighlightRules(container, highlightRules = []) {
  if (!container) return;
  const nodes = Array.from(container.querySelectorAll('g[data-block-type]'));
  const activeIds = new Set();
  const byId = new Map();

  nodes.forEach((node) => {
    const id = node.getAttribute('data-block-id') || '';
    const bType = node.getAttribute('data-block-type') || '';
    const bSummary = node.getAttribute('data-block-summary') || '';
    if (id) byId.set(id, node);
    const active = highlightRules.some((r) => matchesRule(bType, bSummary, r));
    node.classList.toggle('mpi-snap-active', active);
    if (active && id) activeIds.add(id);
  });

  const isValueDescendantOfActive = (node) => {
    let cur = node.getAttribute('data-value-parent');
    let guard = 0;
    while (cur && guard < 16) {
      if (activeIds.has(cur)) return true;
      const pNode = byId.get(cur);
      cur = pNode ? pNode.getAttribute('data-value-parent') : null;
      guard += 1;
    }
    return false;
  };

  const hasAnyActive = activeIds.size > 0;
  nodes.forEach((node) => {
    const id = node.getAttribute('data-block-id');
    const keepVivid = (id && activeIds.has(id)) || isValueDescendantOfActive(node);
    node.classList.toggle('mpi-snap-dim', hasAnyActive && !keepVivid);
  });
}

export default function BlocklySnap({
  presetId,
  stateOverride = null,
  highlightRules = [],
  scale = 0.85,
  capHeight = 0,
}) {
  const holderRef = useRef(null);
  const rulesRef = useRef(highlightRules);
  rulesRef.current = highlightRules;

  const preset = BLOCK_PRESETS[presetId];
  const serializedOverride = stateOverride ? JSON.stringify(stateOverride) : '';

  useEffect(() => {
    let active = true;
    const holder = holderRef.current;
    if (!holder || !preset) return;

    async function renderSnap() {
      registerMpiBlocks();
      if (document.fonts?.ready) {
        try {
          await document.fonts.ready;
        } catch {
          // Ignore
        }
      }
      if (!active || !holderRef.current) return;

      const host = document.createElement('div');
      host.style.cssText =
        'position:fixed;left:-9999px;top:-9999px;width:1100px;height:900px;visibility:hidden;pointer-events:none;';
      document.body.appendChild(host);

      let ws = null;
      try {
        ws = Blockly.inject(host, {
          readOnly: true,
          renderer: preset.platform === 'scratch' ? 'zelos' : 'thrasos',
          theme: MPI_BLOCKLY_THEME,
          media: './blockly-media/',
          sounds: false,
          trashcan: false,
          move: { drag: false, scrollbars: false, wheel: false },
          zoom: { controls: false, startScale: 1 },
        });
        const wsState = serializedOverride ? JSON.parse(serializedOverride) : preset.state;
        Blockly.serialization.workspaces.load(wsState, ws);
        forceRemeasureWorkspace(ws);
        resolveVerticalOverlaps(ws);
        forceRemeasureWorkspace(ws);

        for (const b of ws.getAllBlocks(false)) {
          const svgRoot = b.getSvgRoot?.();
          if (svgRoot) {
            svgRoot.setAttribute('data-block-id', b.id);
            svgRoot.setAttribute('data-block-type', b.type);
            svgRoot.setAttribute('data-block-summary', String(b.toString?.() || '').slice(0, 120));
            const valParent = b.outputConnection?.targetBlock?.();
            if (valParent) {
              svgRoot.setAttribute('data-value-parent', valParent.id);
            }
          }
        }

        const parentSvg = ws.getParentSvg();
        const canvasGroup = parentSvg?.querySelector('.blocklyBlockCanvas');
        if (!canvasGroup) return;

        const bbox = canvasGroup.getBBox();
        const pad = 12;
        const vw = Math.max(40, Math.ceil(bbox.width + pad * 2));
        const vh = Math.max(30, Math.ceil(bbox.height + pad * 2));
        const targetW = Math.round(vw * scale);
        const effectiveMaxW =
          capHeight > 0
            ? Math.min(targetW, Math.max(40, Math.floor((vw * capHeight) / vh)))
            : targetW;

        const injClasses = (ws.getInjectionDiv()?.className || '')
          .split(/\s+/)
          .filter((c) => c && c !== 'injectionDiv' && c !== 'blocklySvg')
          .join(' ');

        const svgOut = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svgOut.setAttribute('class', [injClasses, 'mpi-snap-svg'].filter(Boolean).join(' '));
        svgOut.setAttribute('viewBox', `${bbox.x - pad} ${bbox.y - pad} ${vw} ${vh}`);
        svgOut.setAttribute('width', String(effectiveMaxW));
        svgOut.setAttribute('height', String(Math.max(24, Math.round((vh * effectiveMaxW) / vw))));
        svgOut.setAttribute('preserveAspectRatio', 'xMinYMid meet');
        svgOut.style.position = 'static';
        svgOut.style.background = 'transparent';
        svgOut.style.maxWidth = 'none';
        svgOut.style.flexShrink = '0';
        svgOut.style.display = 'block';
        svgOut.setAttribute('role', 'img');
        svgOut.setAttribute('aria-label', preset.title);

        const defs = parentSvg.querySelector('defs');
        if (defs) svgOut.appendChild(defs.cloneNode(true));

        const clonedCanvas = canvasGroup.cloneNode(true);
        clonedCanvas.removeAttribute('transform');
        svgOut.appendChild(clonedCanvas);

        if (holderRef.current && active) {
          holderRef.current.innerHTML = '';
          holderRef.current.appendChild(svgOut);
          applyHighlightRules(holderRef.current, rulesRef.current);
        }
      } finally {
        try {
          ws?.dispose();
        } catch {
          // Ignore dispose error
        }
        host.remove();
      }
    }

    renderSnap();
    return () => {
      active = false;
    };
  }, [preset, serializedOverride, scale, capHeight]);

  useEffect(() => {
    applyHighlightRules(holderRef.current, highlightRules);
  }, [highlightRules]);

  if (!preset) return null;

  return (
    <div className="snap-holder" ref={holderRef} aria-label={preset.title}>
      <span style={{ fontSize: '0.82rem', color: 'var(--muted)' }}>Memuat blok visual...</span>
    </div>
  );
}
