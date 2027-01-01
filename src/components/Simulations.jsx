import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, MousePointerClick, Play, RotateCcw, Star } from 'lucide-react';
import LabCodePanel from './LabCodePanel';
import ScratchCatSprite from './ScratchCatSprite';
import {
  buildConverterBlocklyState,
  buildConverterScratchState,
  buildGravityScratchState,
  buildIfElseState,
  buildTempBlocklyState,
} from '../lib/blocklyCustom';
import { sfx } from '../lib/sound';

function resizeHiDpiCanvas(canvas, ctx) {
  const rect = canvas.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = Math.max(1, Math.round(rect.width * dpr));
  const h = Math.max(1, Math.round(rect.height * dpr));
  if (canvas.width !== w || canvas.height !== h) {
    canvas.width = w;
    canvas.height = h;
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { width: rect.width, height: rect.height };
}

function clampPct(v, lo, hi) {
  return Math.max(lo, Math.min(hi, v));
}

function toScratchX(pctX) {
  return Math.round(((pctX - 50) / 50) * 240);
}

function toScratchY(pctY) {
  return Math.round(((50 - pctY) / 50) * 180);
}

// ==================== 1. SCRATCH STAGE MINI GAME ====================
export function MiniGameStage({ onOpenSandbox, autoStartOnKeys = false }) {
  const [running, setRunning] = useState(false);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [player, setPlayer] = useState({ x: 26, y: 54 });
  const [facing, setFacing] = useState('right');
  const [star, setStar] = useState({ x: 76, y: 32 });
  const [msg, setMsg] = useState('Tekan Bendera Hijau untuk mulai berburu bintang.');
  const [lastEvent, setLastEvent] = useState('Menunggu Bendera Hijau / tombol keyboard');
  const [phase, setPhase] = useState('idle');

  const stageRef = useRef(null);
  const holdTimerRef = useRef(null);
  const draggingRef = useRef(false);
  const pressedKeysRef = useRef(new Set());
  const starRef = useRef(star);
  starRef.current = star;

  const stopHold = useCallback(() => {
    if (holdTimerRef.current) {
      clearInterval(holdTimerRef.current);
      holdTimerRef.current = null;
    }
  }, []);

  useEffect(() => () => stopHold(), [stopHold]);

  useEffect(() => {
    if (!running) {
      stopHold();
      return undefined;
    }
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          setPhase('done');
          setMsg('Waktu habis! Tekan Bendera Hijau untuk main lagi.');
          setLastEvent('say "Skor akhir!" (waktu == 0)');
          sfx.ok();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [running, stopHold]);

  const checkStarCatch = useCallback((nx, ny) => {
    const curStar = starRef.current;
    const dist = Math.hypot(nx - curStar.x, ny - curStar.y);
    if (dist < 13) {
      sfx.ok();
      setScore((s) => s + 1);
      const nextStar = {
        x: 14 + Math.floor(Math.random() * 72),
        y: 16 + Math.floor(Math.random() * 68),
      };
      starRef.current = nextStar;
      setStar(nextStar);
      setMsg('Bintang tertangkap! My Block "Reset Posisi" memindahkan bintang.');
      setLastEvent('if touching bintang -> skor += 1 · Reset Posisi');
      setPhase('star');
    }
  }, []);

  const moveByDelta = useCallback(
    (dx, dy, eventLabel) => {
      setPhase('key');
      if (dx < 0) setFacing('left');
      else if (dx > 0) setFacing('right');
      setPlayer((prev) => {
        const nx = clampPct(prev.x + dx, 7, 93);
        const ny = clampPct(prev.y + dy, 10, 90);
        checkStarCatch(nx, ny);
        return { x: nx, y: ny };
      });
      if (eventLabel) setLastEvent(eventLabel);
    },
    [checkStarCatch]
  );

  const moveToPointer = useCallback(
    (clientX, clientY) => {
      const box = stageRef.current?.getBoundingClientRect();
      if (!box || box.width <= 0 || box.height <= 0) return;
      const nx = clampPct(((clientX - box.left) / box.width) * 100, 7, 93);
      const ny = clampPct(((clientY - box.top) / box.height) * 100, 10, 90);
      setPhase('key');
      setPlayer((prev) => {
        if (nx < prev.x - 0.5) setFacing('left');
        else if (nx > prev.x + 0.5) setFacing('right');
        return { x: nx, y: ny };
      });
      checkStarCatch(nx, ny);
      setLastEvent(`go to x:${toScratchX(nx)} y:${toScratchY(ny)}`);
    },
    [checkStarCatch]
  );

  const startGame = useCallback(
    (initialKey = '') => {
      sfx.run();
      setScore(0);
      setTimeLeft(30);
      setPlayer({ x: 24, y: 54 });
      setFacing('right');
      const firstStar = { x: 76, y: 34 };
      starRef.current = firstStar;
      setStar(firstStar);
      setRunning(true);
      setMsg('Sentuh/geser di panggung, tahan D-Pad, atau gunakan tombol Panah / WASD!');
      const keyLabel = typeof initialKey === 'string' ? initialKey : '';
      setPhase(keyLabel ? 'key' : 'flag');
      setLastEvent(
        keyLabel
          ? `when [${keyLabel}] pressed -> mulai & gerak`
          : 'when ⚑ clicked -> skor=0, waktu=30'
      );
      stageRef.current?.focus?.({ preventScroll: true });
    },
    []
  );

  // Global arrow + WASD listener mulus (tahan tombol = meluncur halus & bisa diagonal; auto-start saat mode fokus)
  useEffect(() => {
    const dirKeys = new Set(['arrowleft', 'arrowright', 'arrowup', 'arrowdown', 'a', 'd', 'w', 's']);

    const computeDeltaFromKeys = (keys) => {
      let dx = 0;
      let dy = 0;
      let label = '';
      if (keys.has('arrowleft') || keys.has('a')) { dx -= 4.2; label = 'when [left] pressed -> change x by -12'; }
      if (keys.has('arrowright') || keys.has('d')) { dx += 4.2; label = 'when [right] pressed -> change x by 12'; }
      if (keys.has('arrowup') || keys.has('w')) { dy -= 5; label = 'when [up] pressed -> change y by 12'; }
      if (keys.has('arrowdown') || keys.has('s')) { dy += 5; label = 'when [down] pressed -> change y by -12'; }
      return { dx, dy, label };
    };

    const onKeyDown = (e) => {
      const target = e.target;
      if (target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return;
      const k = e.key.toLowerCase();

      if (!running) {
        if (!autoStartOnKeys) return;
        const onButton = Boolean(target && target.closest && target.closest('button, a'));
        if (dirKeys.has(k) || (k === ' ' && !onButton)) {
          e.preventDefault();
          if (dirKeys.has(k)) pressedKeysRef.current.add(k);
          startGame(dirKeys.has(k) ? k : '');
        }
        return;
      }

      if (!dirKeys.has(k)) return;
      e.preventDefault();
      if (!pressedKeysRef.current.has(k)) {
        pressedKeysRef.current.add(k);
        const { dx, dy, label } = computeDeltaFromKeys(pressedKeysRef.current);
        if (dx !== 0 || dy !== 0) moveByDelta(dx, dy, label);
      }
    };

    const onKeyUp = (e) => {
      pressedKeysRef.current.delete(e.key.toLowerCase());
    };

    const onBlur = () => {
      pressedKeysRef.current.clear();
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('blur', onBlur);

    let loopId = null;
    if (running) {
      loopId = setInterval(() => {
        if (pressedKeysRef.current.size === 0) return;
        const { dx, dy, label } = computeDeltaFromKeys(pressedKeysRef.current);
        if (dx !== 0 || dy !== 0) moveByDelta(dx, dy, label);
      }, 65);
    } else {
      pressedKeysRef.current.clear();
    }

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('blur', onBlur);
      if (loopId) clearInterval(loopId);
    };
  }, [running, autoStartOnKeys, moveByDelta, startGame]);

  const startHoldMove = (dx, dy, label) => {
    if (!running) return;
    sfx.click();
    moveByDelta(dx, dy, label);
    stopHold();
    holdTimerRef.current = setInterval(() => {
      moveByDelta(dx, dy, label);
    }, 95);
  };

  const scX = toScratchX(player.x);
  const scY = toScratchY(player.y);

  const gameHighlights =
    phase === 'star'
      ? ['sc_if_then', 'sc_change_var', 'sc_play_sound', 'sc_myblock_call']
      : phase === 'key'
      ? ['sc_when_key', 'sc_change_x']
      : phase === 'done'
      ? ['sc_say']
      : phase === 'flag'
      ? ['sc_when_flag']
      : [];

  const gameLines =
    phase === 'star'
      ? [10, 11, 12, 13]
      : phase === 'key'
      ? [8, 9]
      : phase === 'done'
      ? [14]
      : phase === 'flag'
      ? [2, 3, 9]
      : [1];

  const gameNote =
    phase === 'star'
      ? 'Kondisi touching("bintang") terpenuhi → skor bertambah 1 dan Reset Posisi terpanggil.'
      : phase === 'key'
      ? `Event keyboard/sentuh menggeser posisi Sprite ke koordinat (x=${scX}, y=${scY}).`
      : phase === 'done'
      ? `Waktu habis → blok say mencetak skor akhir (${score}).`
      : phase === 'flag'
      ? 'Program mulai: skor di-reset ke 0 dan waktu 30 detik berjalan.'
      : 'Klik "Mulai Main" atau tekan Panah/WASD untuk melihat blok aktif menyala.';

  return (
    <div className="block-card tone-indigo">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.75rem' }}>
        <div>
          <span className="badge warn">Simulasi Stage Scratch</span>
          <h4 style={{ margin: '0.3rem 0 0' }}>Gim Kejar Bintang + Kode Penggeraknya</h4>
        </div>
        <div style={{ display: 'flex', gap: '0.45rem', alignItems: 'center', flexWrap: 'wrap' }}>
          <span className="badge ok">Skor: {score}</span>
          <span className="badge cyan">Waktu: {timeLeft}s</span>
        </div>
      </div>

      <div className="sim-lab-split">
        <div>
          <div
            ref={stageRef}
            tabIndex={-1}
            className="scratch-stage-box"
            style={{ outline: 'none' }}
            onPointerDown={(e) => {
              if (!running) return;
              draggingRef.current = true;
              e.currentTarget.setPointerCapture?.(e.pointerId);
              moveToPointer(e.clientX, e.clientY);
            }}
            onPointerMove={(e) => {
              if (!running || !draggingRef.current) return;
              moveToPointer(e.clientX, e.clientY);
            }}
            onPointerUp={() => {
              draggingRef.current = false;
            }}
            onPointerCancel={() => {
              draggingRef.current = false;
            }}
            aria-label="Panggung Gim Mini Kejar Bintang — klik atau geser di panggung untuk menggerakkan Sprite"
          >
            {/* Sumbu koordinat Scratch (x=0, y=0) */}
            <div className="stage-axis-x" aria-hidden="true" />
            <div className="stage-axis-y" aria-hidden="true" />

            <div
              style={{
                position: 'absolute',
                left: `${star.x}%`,
                top: `${star.y}%`,
                transform: 'translate(-50%, -50%)',
                transition: 'all 0.18s ease',
                color: '#eab308',
                filter: 'drop-shadow(0 3px 6px rgba(234,179,8,0.45))',
                pointerEvents: 'none',
              }}
              aria-label="Target Bintang"
            >
              <Star size={34} fill="#facc15" />
            </div>

            <div
              style={{
                position: 'absolute',
                left: `${player.x}%`,
                top: `${player.y}%`,
                transform: 'translate(-50%, -50%)',
                transition: draggingRef.current ? 'none' : 'left 0.1s ease, top 0.1s ease',
                display: 'grid',
                placeItems: 'center',
                pointerEvents: 'none',
              }}
              aria-label="Sprite Kucing khas Scratch"
            >
              <ScratchCatSprite
                size={52}
                facing={facing}
                style={{ filter: 'drop-shadow(0 5px 10px rgba(15, 23, 42, 0.24))' }}
              />
            </div>

            <div className="stage-coord-pill mono">
              x: {scX} · y: {scY}
            </div>

            {!running && (
              <div className="stage-overlay">
                <button type="button" className="btn ok" style={{ minHeight: '2.95rem', padding: '0.6rem 1.35rem' }} onClick={() => startGame()}>
                  <Play size={17} />
                  <span>{timeLeft === 0 ? 'Main Lagi (Bendera Hijau)' : 'Mulai Main (Bendera Hijau)'}</span>
                </button>
              </div>
            )}
          </div>

          <div className="stage-controls-row">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
              <button type="button" className="btn ok" onClick={() => startGame()}>
                <Play size={15} />
                <span>Bendera Hijau</span>
              </button>

              {/* Cross D-Pad intuitif yang bisa ditahan (press & hold) */}
              <div className="dpad-grid" role="group" aria-label="Kontrol arah Sprite">
                <div />
                <button
                  type="button"
                  className="btn icon dpad-btn"
                  disabled={!running}
                  aria-label="Gerak atas"
                  onPointerDown={() => startHoldMove(0, -6, 'when [up] pressed -> change y by 15')}
                  onPointerUp={stopHold}
                  onPointerLeave={stopHold}
                  onPointerCancel={stopHold}
                >
                  <ArrowUp size={17} />
                </button>
                <div />
                <button
                  type="button"
                  className="btn icon dpad-btn"
                  disabled={!running}
                  aria-label="Gerak kiri"
                  onPointerDown={() => startHoldMove(-6, 0, 'when [left] pressed -> change x by -15')}
                  onPointerUp={stopHold}
                  onPointerLeave={stopHold}
                  onPointerCancel={stopHold}
                >
                  <ArrowLeft size={17} />
                </button>
                <button
                  type="button"
                  className="btn icon dpad-btn"
                  disabled={!running}
                  aria-label="Gerak bawah"
                  onPointerDown={() => startHoldMove(0, 6, 'when [down] pressed -> change y by -15')}
                  onPointerUp={stopHold}
                  onPointerLeave={stopHold}
                  onPointerCancel={stopHold}
                >
                  <ArrowDown size={17} />
                </button>
                <button
                  type="button"
                  className="btn icon dpad-btn"
                  disabled={!running}
                  aria-label="Gerak kanan"
                  onPointerDown={() => startHoldMove(6, 0, 'when [right] pressed -> change x by 15')}
                  onPointerUp={stopHold}
                  onPointerLeave={stopHold}
                  onPointerCancel={stopHold}
                >
                  <ArrowRight size={17} />
                </button>
              </div>
            </div>

            <div style={{ flex: '1 1 200px', fontSize: '0.82rem', color: 'var(--muted)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontWeight: 600, color: 'var(--text)', marginBottom: '0.15rem' }}>
                <MousePointerClick size={14} color="var(--accent)" />
                <span>Sentuh/geser di panggung, tahan D-Pad, atau tekan panah/WASD</span>
              </div>
              <span>{msg}</span>
            </div>
          </div>
        </div>

        <LabCodePanel
          title="Blok & Kode Gim Kejar Bintang"
          snapId="k1-minigame"
          highlightRules={gameHighlights}
          activePyLines={gameLines}
          activeJsLines={gameLines}
          syncNote={gameNote}
          primarySnapLabel="Blok Scratch"
          onOpenSandbox={onOpenSandbox}
          activeTrace={lastEvent}
          pythonCode={`# Padanan skrip Scratch "Kejar Bintang"
skor = ${score}
waktu = ${timeLeft}  # awal 30 detik

def reset_posisi():
  bintang.goto(random.randint(-200, 200), random.randint(-140, 140))

# Posisi Sprite: x = ${scX}, y = ${scY}
while waktu > 0:  # repeat until waktu == 0
  if sprite.touching('bintang'):
    skor += 1
    play_sound('Pop')
    reset_posisi()
print(f"Skor akhir: {skor}")`}
          jsCode={`// Padanan skrip Scratch "Kejar Bintang"
let skor = ${score};
let waktu = ${timeLeft}; // awal 30 detik

function resetPosisi() {
  bintang.goto(randomInt(-200, 200), randomInt(-140, 140));
}

// Posisi Sprite: x = ${scX}, y = ${scY}
while (waktu > 0) { // repeat until waktu === 0
  if (sprite.touching('bintang')) {
    skor += 1;
    playSound('Pop');
    resetPosisi();
  }
}
console.log("Skor akhir: " + skor);`}
        />
      </div>
    </div>
  );
}

// ==================== 2. IF-ELSE INTERACTIVE LAB ====================
export function IfElseLab({ onOpenSandbox }) {
  const [nilai, setNilai] = useState(80);
  const [kkm, setKkm] = useState(75);
  const passed = nilai >= kkm;

  const liveState = useMemo(() => buildIfElseState(nilai, kkm), [nilai, kkm]);
  const highlightRules = useMemo(
    () => [
      { type: 'logic_compare' },
      passed
        ? { type: 'text_print', includes: 'Lulus', notIncludes: 'Belum' }
        : { type: 'text_print', includes: 'Belum Lulus' },
    ],
    [passed]
  );

  return (
    <div className="block-card tone-blue">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.7rem' }}>
        <div>
          <span className="badge blue">Simulator Percabangan Blockly</span>
          <h4 style={{ margin: '0.3rem 0 0' }}>Simulasi Percabangan If–Else</h4>
        </div>
        <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
          {[
            { label: '80 (Lulus)', v: 80 },
            { label: '75 (Batas)', v: 75 },
            { label: '60 (Remidi)', v: 60 },
          ].map((p) => (
            <button
              key={p.v}
              type="button"
              className={`btn ${nilai === p.v ? 'primary' : ''}`}
              style={{ minHeight: '2.2rem', padding: '0.25rem 0.65rem', fontSize: '0.78rem' }}
              onClick={() => {
                sfx.click();
                setNilai(p.v);
              }}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      <div className="sim-lab-split">
        <div>
          <p style={{ margin: '0 0 0.85rem', fontSize: '0.85rem', color: 'var(--muted)' }}>
            Geser nilai siswa dan amati cabang mana yang menyala pada logika <code>if nilai &gt;= {kkm}</code>.
          </p>

          <div className="f1-sliders">
            <label style={{ display: 'block' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', fontWeight: 600 }}>
                <span>Nilai Siswa</span>
                <span className="mono">{nilai}</span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={nilai}
                onChange={(e) => setNilai(Number(e.target.value))}
                style={{ width: '100%' }}
              />
            </label>
            <label style={{ display: 'block' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', fontWeight: 600 }}>
                <span>Batas Lulus (KKM)</span>
                <span className="mono">{kkm}</span>
              </div>
              <input
                type="range"
                min={60}
                max={90}
                value={kkm}
                onChange={(e) => setKkm(Number(e.target.value))}
                style={{ width: '100%' }}
              />
            </label>
          </div>

          <div className="two-col" style={{ marginTop: '0.85rem' }}>
            <div
              style={{
                padding: '0.8rem',
                borderRadius: '12px',
                border: `2px solid ${passed ? 'var(--ok)' : 'var(--border)'}`,
                background: passed ? 'var(--ok-soft)' : 'var(--surface-muted)',
              }}
            >
              <strong style={{ fontSize: '0.85rem' }}>Cabang IF ({nilai} &gt;= {kkm} → {passed ? 'Benar' : 'Salah'})</strong>
              <div className="mono" style={{ marginTop: '0.35rem', fontSize: '0.88rem' }}>
                print &ldquo;Lulus&rdquo; {passed && '◀ AKTIF'}
              </div>
            </div>
            <div
              style={{
                padding: '0.8rem',
                borderRadius: '12px',
                border: `2px solid ${!passed ? 'var(--err)' : 'var(--border)'}`,
                background: !passed ? 'var(--err-soft)' : 'var(--surface-muted)',
              }}
            >
              <strong style={{ fontSize: '0.85rem' }}>Cabang ELSE (Alternatif)</strong>
              <div className="mono" style={{ marginTop: '0.35rem', fontSize: '0.88rem' }}>
                print &ldquo;Belum Lulus&rdquo; {!passed && '◀ AKTIF'}
              </div>
            </div>
          </div>
        </div>

        <LabCodePanel
          title="Blok & Kode Program If–Else"
          snapId="k2-blockly-ifelse"
          stateOverride={liveState}
          highlightRules={highlightRules}
          activePyLines={passed ? [1, 2, 3] : [1, 2, 4, 5]}
          activeJsLines={passed ? [1, 2, 3] : [1, 2, 4, 5]}
          syncNote={
            passed
              ? `Syarat ${nilai} >= ${kkm} BENAR → blok & kode cabang IF ("Lulus") menyala.`
              : `Syarat ${nilai} >= ${kkm} SALAH → eksekusi melompati IF dan masuk ELSE ("Belum Lulus").`
          }
          primarySnapLabel="Blok Blockly"
          onOpenSandbox={onOpenSandbox}
          activeTrace={`Cabang aktif: ${nilai} >= ${kkm} (${passed}) -> "${passed ? 'Lulus' : 'Belum Lulus'}"`}
          pythonCode={`nilai = ${nilai}
if nilai >= ${kkm}:
  print("Lulus")
else:
  print("Belum Lulus")`}
          jsCode={`let nilai = ${nilai};
if (nilai >= ${kkm}) {
  console.log("Lulus");
} else {
  console.log("Belum Lulus");
}`}
        />
      </div>
    </div>
  );
}

// ==================== 3. GRAVITY BOUNCE LAB HIDPI CANVAS ====================
export function GravityCanvasLab({ onOpenSandbox }) {
  const canvasRef = useRef(null);
  const [gravity, setGravity] = useState(0.55);
  const [bounce, setBounce] = useState(0.8);
  const [running, setRunning] = useState(true);
  const [telemetry, setTelemetry] = useState({ y: 40, vy: 0, bounces: 0 });
  const [motionPhase, setMotionPhase] = useState('falling');

  const stateRef = useRef({ y: 36, vy: 0, bounces: 0, gravity: 0.55, bounce: 0.8, running: true });
  const phaseRef = useRef({ phase: 'falling', bounceUntil: 0 });

  const liveGravityState = useMemo(() => buildGravityScratchState(gravity, bounce), [gravity, bounce]);
  const gravityHighlights = useMemo(
    () =>
      motionPhase === 'bouncing'
        ? ['sc_if_then', 'sc_set_y', { type: 'sc_set_var', includes: 'kecepatanY' }]
        : motionPhase === 'falling'
        ? ['sc_change_var', 'sc_change_y']
        : ['sc_set_y'],
    [motionPhase]
  );

  useEffect(() => {
    stateRef.current.gravity = gravity;
    stateRef.current.bounce = bounce;
    stateRef.current.running = running;
  }, [gravity, bounce, running]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    let dims = resizeHiDpiCanvas(canvas, ctx);

    const ro = new ResizeObserver(() => {
      dims = resizeHiDpiCanvas(canvas, ctx);
    });
    ro.observe(canvas);

    let rafId = 0;
    let tick = 0;

    const advancePhysics = (st, floorY, radius) => {
      let hitFloor = false;
      st.vy += st.gravity;
      st.y += st.vy;
      if (st.y >= floorY - radius) {
        st.y = floorY - radius;
        if (Math.abs(st.vy) > 1.2) {
          st.vy = -st.vy * st.bounce;
          st.bounces += 1;
          hitFloor = true;
        } else {
          st.vy = 0;
        }
      }
      const now = performance.now();
      if (hitFloor) phaseRef.current.bounceUntil = now + 450;
      const nextPhase =
        now < phaseRef.current.bounceUntil
          ? 'bouncing'
          : Math.abs(st.vy) > 0.12
          ? 'falling'
          : 'resting';
      if (phaseRef.current.phase !== nextPhase) {
        phaseRef.current.phase = nextPhase;
        setMotionPhase(nextPhase);
      }
    };

    const renderFrame = () => {
      const st = stateRef.current;
      const floorY = Math.max(120, dims.height - 28);
      const radius = 16;

      if (st.running || st.stepRequested) {
        advancePhysics(st, floorY, radius);
        if (st.stepRequested) {
          st.stepRequested = false;
          setTelemetry({
            y: Math.round(floorY - radius - st.y),
            vy: Number(st.vy.toFixed(2)),
            bounces: st.bounces,
          });
        }
      }

      ctx.clearRect(0, 0, dims.width, dims.height);
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(0, 0, dims.width, dims.height);

      ctx.strokeStyle = '#e2e8f0';
      ctx.lineWidth = 1;
      for (let gx = 40; gx < dims.width; gx += 40) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, floorY);
        ctx.stroke();
      }

      ctx.fillStyle = '#cbd5e1';
      ctx.fillRect(0, floorY, dims.width, dims.height - floorY);

      const cx = dims.width * 0.5;
      ctx.beginPath();
      ctx.arc(cx, st.y, radius, 0, Math.PI * 2);
      ctx.fillStyle = '#059669';
      ctx.fill();
      ctx.lineWidth = 2.5;
      ctx.strokeStyle = '#064e3b';
      ctx.stroke();

      // Panah vektor kecepatan vertikal vy
      if (Math.abs(st.vy) > 0.35) {
        const arrowLen = Math.max(-42, Math.min(42, st.vy * 4));
        const ax = cx - 28;
        const ay1 = st.y;
        const ay2 = st.y + arrowLen;
        ctx.strokeStyle = st.vy < 0 ? '#2563eb' : '#ea580c';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(ax, ay1);
        ctx.lineTo(ax, ay2);
        ctx.stroke();
        const dir = arrowLen >= 0 ? 1 : -1;
        ctx.beginPath();
        ctx.moveTo(ax - 5, ay2 - 6 * dir);
        ctx.lineTo(ax, ay2);
        ctx.lineTo(ax + 5, ay2 - 6 * dir);
        ctx.stroke();
      }

      ctx.fillStyle = '#0f172a';
      ctx.font = '600 12px Lexend, sans-serif';
      ctx.fillText(`y = ${Math.round(floorY - radius - st.y)} px`, cx + 26, Math.max(22, st.y));
      ctx.fillStyle = st.vy < 0 ? '#2563eb' : '#c2410c';
      ctx.fillText(
        st.vy < -0.3 ? `naik (vy=${Math.abs(st.vy).toFixed(1)})` : st.vy > 0.3 ? `turun (vy=${st.vy.toFixed(1)})` : 'puncak / diam',
        cx + 26,
        Math.max(38, st.y + 16)
      );

      tick += 1;
      if (tick % 4 === 0 && st.running) {
        setTelemetry({
          y: Math.round(floorY - radius - st.y),
          vy: Number(st.vy.toFixed(2)),
          bounces: st.bounces,
        });
      }

      rafId = requestAnimationFrame(renderFrame);
    };

    rafId = requestAnimationFrame(renderFrame);
    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, []);

  const resetDrop = () => {
    sfx.run();
    stateRef.current.y = 32;
    stateRef.current.vy = 0;
    stateRef.current.bounces = 0;
    setRunning(true);
  };

  return (
    <div className="block-card tone-emerald">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.7rem' }}>
        <div>
          <span className="badge ok">Kanvas Fisika HiDPI</span>
          <h4 style={{ margin: '0.3rem 0 0' }}>Simulasi Gravitasi &amp; Pantulan + Kode Scratch</h4>
        </div>
        <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
          {[
            { label: 'Bulan (0.2)', g: 0.2 },
            { label: 'Bumi (0.55)', g: 0.55 },
            { label: 'Jupiter (1.05)', g: 1.05 },
          ].map((p) => (
            <button
              key={p.label}
              type="button"
              className={`btn ${Math.abs(gravity - p.g) < 0.03 ? 'primary' : ''}`}
              style={{ minHeight: '2.2rem', padding: '0.25rem 0.65rem', fontSize: '0.78rem' }}
              onClick={() => {
                sfx.click();
                setGravity(p.g);
                resetDrop();
              }}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      <div className="sim-lab-split">
        <div>
          <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap', marginBottom: '0.55rem' }}>
            <span className="badge">Ketinggian: {telemetry.y} px</span>
            <span className="badge cyan">kecepatanY: {telemetry.vy}</span>
            <span className="badge warn">Pantulan: {telemetry.bounces}×</span>
          </div>

          <div
            className="hi-canvas-box"
            style={{ cursor: 'pointer' }}
            title="Klik kanvas untuk menjatuhkan ulang bola"
            onClick={resetDrop}
          >
            <canvas ref={canvasRef} aria-label="Simulasi bola jatuh gravitasi" />
          </div>

          <div className="f1-sliders" style={{ marginTop: '0.75rem' }}>
            <label style={{ display: 'block' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.84rem', fontWeight: 600 }}>
                <span>Percepatan Gravitasi</span>
                <span className="mono">{gravity}</span>
              </div>
              <input
                type="range"
                min={0.15}
                max={1.2}
                step={0.05}
                value={gravity}
                onChange={(e) => setGravity(Number(e.target.value))}
                style={{ width: '100%' }}
              />
            </label>
            <label style={{ display: 'block' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.84rem', fontWeight: 600 }}>
                <span>Elastisitas Pantul</span>
                <span className="mono">{bounce}</span>
              </div>
              <input
                type="range"
                min={0.3}
                max={0.95}
                step={0.05}
                value={bounce}
                onChange={(e) => setBounce(Number(e.target.value))}
                style={{ width: '100%' }}
              />
            </label>
          </div>

          <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.65rem', flexWrap: 'wrap' }}>
            <button type="button" className="btn primary" onClick={resetDrop}>
              <RotateCcw size={15} />
              <span>Jatuhkan Ulang</span>
            </button>
            <button type="button" className="btn" onClick={() => setRunning((r) => !r)}>
              {running ? 'Jeda Simulasi' : 'Lanjutkan'}
            </button>
            <button
              type="button"
              className="btn"
              onClick={() => {
                sfx.click();
                setRunning(false);
                stateRef.current.running = false;
                stateRef.current.stepRequested = true;
              }}
            >
              +1 Frame (Step)
            </button>
          </div>
        </div>

        <LabCodePanel
          title="Blok & Kode Gravitasi"
          snapId="k5a-gravity-scratch"
          stateOverride={liveGravityState}
          highlightRules={gravityHighlights}
          activePyLines={motionPhase === 'bouncing' ? [8, 9, 10] : motionPhase === 'falling' ? [6, 7] : [9]}
          activeJsLines={motionPhase === 'bouncing' ? [8, 9, 10] : motionPhase === 'falling' ? [6, 7] : [9]}
          syncNote={
            motionPhase === 'bouncing'
              ? `Menyentuh lantai! Syarat if terpenuhi → kecepatanY dibalik arah dikali elastisitas (-${bounce}).`
              : motionPhase === 'falling'
              ? `Di udara: blok change kecepatanY (-${gravity}) dan change y memperbarui gerak per frame.`
              : `Bola berhenti di lantai (y = 0 px). Klik "Jatuhkan Ulang" atau "+1 Frame" untuk melacak pantulan.`
          }
          primarySnapLabel="Blok Scratch"
          onOpenSandbox={onOpenSandbox}
          activeTrace={`y=${telemetry.y}px · vy=${telemetry.vy} · pantulan=${telemetry.bounces}×`}
          pythonCode={`gravitasi = -${gravity}
kecepatanY = 0
elastisitas = -${bounce}

for _ in range(100):
  kecepatanY += gravitasi
  sprite.y += kecepatanY
  if sprite.y < -110:
    sprite.y = -110
    kecepatanY = kecepatanY * elastisitas`}
          jsCode={`const gravitasi = -${gravity};
let kecepatanY = 0;
const elastisitas = -${bounce};

for (let i = 0; i < 100; i++) {
  kecepatanY += gravitasi;
  sprite.y += kecepatanY;
  if (sprite.y < -110) {
    sprite.y = -110;
    kecepatanY = kecepatanY * elastisitas;
  }
}`}
        />
      </div>
    </div>
  );
}

// ==================== 4. TEMPERATURE & SCIENTIFIC DATA LAB ====================
export function TempChartLab({ onOpenSandbox }) {
  const [days, setDays] = useState({ senin: 30, selasa: 31, rabu: 29 });
  const [celsius, setCelsius] = useState(30);

  const avgC = Number(((days.senin + days.selasa + days.rabu) / 3).toFixed(2));
  const maxC = Math.max(days.senin, days.selasa, days.rabu);
  const minC = Math.min(days.senin, days.selasa, days.rabu);
  const fahrenheit = Number(((celsius * 9) / 5 + 32).toFixed(1));

  const liveTempState = useMemo(() => buildTempBlocklyState(celsius), [celsius]);
  const tempHighlights = useMemo(() => ['math_arithmetic', 'text_print'], []);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <div className="block-card tone-emerald">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.7rem' }}>
          <div>
            <span className="badge ok">Proyek Sains</span>
            <h4 style={{ margin: '0.3rem 0 0' }}>Konversi Suhu (Celsius → Fahrenheit) &amp; Grafik</h4>
          </div>
          <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
            {[
              { label: '0°C Es', c: 0 },
              { label: '25°C Ruang', c: 25 },
              { label: '38°C Demam', c: 38 },
              { label: '100°C Didih', c: 100 },
            ].map((p) => (
              <button
                key={p.c}
                type="button"
                className={`btn ${celsius === p.c ? 'primary' : ''}`}
                style={{ minHeight: '2.2rem', padding: '0.25rem 0.65rem', fontSize: '0.78rem' }}
                onClick={() => {
                  sfx.click();
                  setCelsius(p.c);
                }}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        <div className="sim-lab-split">
          <div>
            <p style={{ margin: '0 0 0.7rem', fontSize: '0.84rem', color: 'var(--muted)' }}>
              Rumus: <code>F = (C × 9 ÷ 5) + 32</code>
            </p>
            <label style={{ display: 'block' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 600, fontSize: '0.86rem' }}>
                <span>Input Suhu (C)</span>
                <span className="mono">{celsius}°C</span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={celsius}
                onChange={(e) => setCelsius(Number(e.target.value))}
                style={{ width: '100%' }}
              />
            </label>
            <div style={{ marginTop: '0.85rem', padding: '0.85rem', borderRadius: '12px', background: 'var(--ok-soft)', border: '1px solid #a7f3d0' }}>
              <div className="mono" style={{ fontSize: '0.95rem', fontWeight: 700, color: '#065f46' }}>
                ({celsius} × 9 ÷ 5) + 32 = {fahrenheit}°F
              </div>
            </div>
          </div>

          <LabCodePanel
            title="Blok & Kode Konversi Suhu"
            snapId="k5b-temp-blockly"
            stateOverride={liveTempState}
            highlightRules={tempHighlights}
            activePyLines={[1, 2, 3]}
            activeJsLines={[1, 2, 3]}
            syncNote={`Blok memperbarui input C = ${celsius}°C dan menghitung F = ${fahrenheit}°F.`}
            primarySnapLabel="Blok Blockly"
            onOpenSandbox={onOpenSandbox}
            activeTrace={`C = ${celsius}°C -> F = ${fahrenheit}°F`}
            pythonCode={`C = ${celsius}
F = (C * (9 / 5)) + 32
print(F)  # ${fahrenheit}`}
            jsCode={`let C = ${celsius};
let F = (C * (9 / 5)) + 32;
console.log(F); // ${fahrenheit}`}
          />
        </div>
      </div>

      <div className="block-card tone-cyan">
        <span className="badge cyan">Pengolahan &amp; Visualisasi Data</span>
        <h4 style={{ margin: '0.35rem 0 0.55rem' }}>Grafik Suhu Harian (3 Hari)</h4>
        <div className="part-bars">
          {['senin', 'selasa', 'rabu'].map((d) => (
            <label key={d} style={{ fontSize: '0.8rem', fontWeight: 600, textTransform: 'capitalize' }}>
              {d} (°C)
              <input
                type="number"
                className="field-input"
                min={0}
                max={60}
                value={days[d]}
                onChange={(e) => setDays({ ...days, [d]: Number(e.target.value) || 0 })}
              />
            </label>
          ))}
        </div>

        <div style={{ display: 'flex', alignItems: 'flex-end', gap: '0.85rem', height: '105px', marginTop: '0.85rem', padding: '0.5rem', background: 'var(--surface-muted)', borderRadius: '12px' }}>
          {[
            { label: 'Senin', val: days.senin },
            { label: 'Selasa', val: days.selasa },
            { label: 'Rabu', val: days.rabu },
          ].map((item) => (
            <div key={item.label} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', height: '100%', justifyContent: 'flex-end' }}>
              <span className="mono" style={{ fontSize: '0.76rem', fontWeight: 700 }}>{item.val}°</span>
              <div
                style={{
                  width: '100%',
                  maxWidth: '52px',
                  height: `${Math.max(12, Math.min(100, (item.val / 50) * 100))}%`,
                  background: 'linear-gradient(180deg, var(--cyan) 0%, var(--accent) 100%)',
                  borderRadius: '8px 8px 4px 4px',
                  transition: 'height 0.2s ease',
                }}
              />
              <span style={{ fontSize: '0.74rem', marginTop: '0.2rem' }}>{item.label}</span>
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginTop: '0.65rem' }}>
          <span className="badge">Rata-rata: {avgC}°C</span>
          <span className="badge ok">Tertinggi: {maxC}°C</span>
          <span className="badge warn">Terendah: {minC}°C</span>
        </div>
      </div>
    </div>
  );
}

// ==================== 5. NUMBER SYSTEM CONVERTER STEP TRACE (2 ARAH) ====================
const REV_PRESETS = {
  2: ['11011', '101101', '1010'],
  8: ['123', '64', '377'],
  16: ['1F', '2D', 'FF'],
};

function sanitizeForBase(raw, base) {
  const up = String(raw || '').toUpperCase();
  if (base === 2) return up.replace(/[^01]/g, '').slice(0, 8) || '0';
  if (base === 8) return up.replace(/[^0-7]/g, '').slice(0, 5) || '0';
  return up.replace(/[^0-9A-F]/g, '').slice(0, 4) || '0';
}

export function ConverterStepLab({ onOpenSandbox }) {
  const [direction, setDirection] = useState('toBase'); // 'toBase' | 'toDec'
  const [decimal, setDecimal] = useState(13);
  const [base, setBase] = useState(2);
  const [selectedStepIdx, setSelectedStepIdx] = useState(null);

  const [revBase, setRevBase] = useState(2);
  const [revInput, setRevInput] = useState('11011');
  const [revFocusIdx, setRevFocusIdx] = useState(null);

  const safeVal = Math.max(0, Math.min(4095, Math.floor(Number(decimal) || 0)));
  const hexMap = '0123456789ABCDEF';
  const steps = [];
  let cur = safeVal;

  if (cur === 0) {
    steps.push({ dividend: 0, quotient: 0, rem: 0, digit: '0' });
  } else {
    while (cur > 0) {
      const rem = cur % base;
      const quotient = Math.floor(cur / base);
      steps.push({ dividend: cur, quotient, rem, digit: hexMap[rem] });
      cur = quotient;
    }
  }

  const resultStr = steps
    .map((s) => s.digit)
    .reverse()
    .join('');

  const liveConvBlockly = useMemo(() => buildConverterBlocklyState(safeVal, base), [safeVal, base]);
  const liveConvScratch = useMemo(() => buildConverterScratchState(safeVal, base), [safeVal, base]);

  const activeIdx =
    selectedStepIdx !== null && selectedStepIdx < steps.length ? selectedStepIdx : null;
  const activeStep = activeIdx !== null ? steps[activeIdx] : null;
  const prefixSoFar =
    activeIdx !== null
      ? steps
          .slice(0, activeIdx + 1)
          .map((s) => s.digit)
          .reverse()
          .join('')
      : resultStr;

  const convHighlights = useMemo(
    () => (activeStep ? ['math_modulo', 'text_join', 'math_round'] : ['text_print']),
    [activeStep]
  );
  const convAltHighlights = useMemo(
    () => (activeStep ? ['sc_math_op', 'sc_join', 'sc_floor'] : ['sc_say']),
    [activeStep]
  );

  const cleanRev = sanitizeForBase(revInput, revBase);
  const revDigits = cleanRev.split('');
  const revTerms = revDigits.map((ch, idx) => {
    const exp = revDigits.length - 1 - idx;
    const digitVal = parseInt(ch, revBase);
    const weight = revBase ** exp;
    return {
      idx,
      ch,
      digitVal,
      exp,
      weight,
      product: digitVal * weight,
    };
  });
  const revDecimalResult = revTerms.reduce((acc, t) => acc + t.product, 0);
  const focusedRev = revFocusIdx !== null && revTerms[revFocusIdx] ? revTerms[revFocusIdx] : null;

  return (
    <div className="block-card tone-amber">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.6rem', marginBottom: '0.75rem' }}>
        <div>
          <span className="badge warn">
            {direction === 'toBase' ? 'Mesin Pembagian Berulang (Modulus)' : 'Mesin Bobot Pangkat (digit × basisⁿ)'}
          </span>
          <h4 style={{ margin: '0.3rem 0 0' }}>
            {direction === 'toBase'
              ? `Konverter Bilangan (Desimal → Basis ${base})`
              : `Konverter Balik (Basis ${revBase} → Desimal)`}
          </h4>
        </div>
        <div style={{ display: 'flex', gap: '0.45rem', alignItems: 'center', flexWrap: 'wrap' }}>
          <div className="seg-bar" role="tablist" aria-label="Arah konversi bilangan">
            <button
              type="button"
              role="tab"
              aria-selected={direction === 'toBase'}
              className={`seg-btn ${direction === 'toBase' ? 'active' : ''}`}
              onClick={() => {
                sfx.click();
                setDirection('toBase');
              }}
            >
              Desimal → 2/8/16
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={direction === 'toDec'}
              className={`seg-btn ${direction === 'toDec' ? 'active' : ''}`}
              onClick={() => {
                sfx.click();
                setDirection('toDec');
              }}
            >
              2/8/16 → Desimal
            </button>
          </div>
          <div className="mono" style={{ padding: '0.45rem 0.85rem', borderRadius: '10px', background: '#0f172a', color: '#a7f3d0', fontWeight: 700 }}>
            {direction === 'toBase'
              ? `${safeVal}₁₀ = ${resultStr}₍${base}₎`
              : `${cleanRev}₍${revBase}₎ = ${revDecimalResult}₁₀`}
          </div>
        </div>
      </div>

      {direction === 'toBase' ? (
        <div className="sim-lab-split">
          <div>
            <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap', alignItems: 'center', marginBottom: '0.65rem' }}>
              <span className="sim-preset-label">Contoh:</span>
              {[8, 13, 25, 45, 255].map((n) => (
                <button
                  key={n}
                  type="button"
                  className={`sim-preset-chip ${safeVal === n ? 'active' : ''}`}
                  onClick={() => {
                    sfx.click();
                    setDecimal(n);
                    setSelectedStepIdx(null);
                  }}
                >
                  {n}₁₀
                </button>
              ))}
            </div>

            <div className="two-col" style={{ marginBottom: '0.85rem' }}>
              <label style={{ fontSize: '0.85rem', fontWeight: 600 }}>
                Bilangan Desimal (0 – 4095)
                <input
                  type="number"
                  className="field-input"
                  min={0}
                  max={4095}
                  value={decimal}
                  onChange={(e) => {
                    setDecimal(e.target.value);
                    setSelectedStepIdx(null);
                  }}
                />
              </label>
              <div>
                <div style={{ fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>Pilih Basis Target</div>
                <div className="seg-bar" role="tablist" aria-label="Pilih basis target konversi">
                  {[
                    { b: 2, label: 'Biner (2)' },
                    { b: 8, label: 'Oktal (8)' },
                    { b: 16, label: 'Heksa (16)' },
                  ].map((item) => (
                    <button
                      key={item.b}
                      type="button"
                      role="tab"
                      aria-selected={base === item.b}
                      className={`seg-btn ${base === item.b ? 'active' : ''}`}
                      onClick={() => {
                        sfx.click();
                        setBase(item.b);
                        setSelectedStepIdx(null);
                      }}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="tbl-wrap">
              <table className="mpi-tbl">
                <thead>
                  <tr>
                    <th>Langkah</th>
                    <th>Operasi Pembagian</th>
                    <th>Hasil Bagi (Floor)</th>
                    <th>Sisa (Mod {base})</th>
                    <th>Digit</th>
                  </tr>
                </thead>
                <tbody>
                  {steps.map((st, idx) => {
                    const isSel = activeIdx === idx;
                    return (
                      <tr
                        key={idx}
                        onClick={() => {
                          sfx.click();
                          setSelectedStepIdx(isSel ? null : idx);
                        }}
                        style={{
                          cursor: 'pointer',
                          background: isSel ? '#fef3c7' : undefined,
                        }}
                        title="Klik baris langkah untuk menyorot kode loop pada putaran ini"
                      >
                        <td className="mono">#{idx + 1}</td>
                        <td className="mono">{st.dividend} ÷ {base}</td>
                        <td className="mono">{st.quotient}</td>
                        <td className="mono">{st.rem}</td>
                        <td>
                          <span className="badge ok mono">{st.digit}</span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <p style={{ margin: '0.55rem 0 0', fontSize: '0.82rem', color: 'var(--muted)' }}>
              Klik baris langkah <strong>#1..#{steps.length}</strong> untuk melacak isi variabel loop, lalu baca kolom <strong>Digit</strong> dari <strong>bawah ke atas</strong>: <strong className="mono">{resultStr}</strong>.
            </p>
          </div>

          <LabCodePanel
            title="Blok & Kode Loop Konverter"
            snapId="k6a-bin-blockly"
            altSnapId="k6a-bin-scratch"
            stateOverride={liveConvBlockly}
            altStateOverride={liveConvScratch}
            highlightRules={convHighlights}
            altHighlightRules={convAltHighlights}
            activePyLines={activeStep ? [8, 9, 10, 11] : [1, 2, 12]}
            activeJsLines={activeStep ? [7, 8, 9, 10] : [1, 2, 12]}
            syncNote={
              activeStep
                ? `Putaran #${activeIdx + 1}: angka=${activeStep.dividend} → sisa=${activeStep.rem}, hasil="${prefixSoFar}", angka baru=${activeStep.quotient}.`
                : `Blok loop mengeksekusi angka=${safeVal} dengan pembagi basis ${base}. Klik baris #1..#${steps.length} di tabel untuk lacak per putaran.`
            }
            primarySnapLabel="Blok Loop"
            altSnapLabel="Scratch"
            onOpenSandbox={onOpenSandbox}
            activeTrace={
              activeStep
                ? `Putaran #${activeIdx + 1}: ${activeStep.dividend} ÷ ${base} = ${activeStep.quotient} sisa ${activeStep.rem} → hasil="${prefixSoFar}"`
                : `${safeVal}₁₀ = ${resultStr}₍${base}₎ (${steps.length} iterasi)`
            }
            pythonCode={`angka = ${safeVal}
basis = ${base}
hasil = ""
hex_map = "0123456789ABCDEF"

if angka == 0:
  hasil = "0"
while angka > 0:
  sisa = angka % basis
  hasil = hex_map[sisa] + hasil
  angka = angka // basis
print(hasil)  # "${resultStr}"`}
            jsCode={`let angka = ${safeVal};
const basis = ${base};
let hasil = "";
const hexMap = "0123456789ABCDEF";

if (angka === 0) hasil = "0";
while (angka > 0) {
  const sisa = angka % basis;
  hasil = hexMap[sisa] + hasil;
  angka = Math.floor(angka / basis);
}
console.log(hasil); // "${resultStr}"`}
          />
        </div>
      ) : (
        <div className="sim-lab-split">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
            <div className="seg-bar" role="tablist" aria-label="Pilih basis asal konversi">
              {[
                { b: 2, label: 'Biner (Basis 2)' },
                { b: 8, label: 'Oktal (Basis 8)' },
                { b: 16, label: 'Heksa (Basis 16)' },
              ].map((item) => (
                <button
                  key={item.b}
                  type="button"
                  role="tab"
                  aria-selected={revBase === item.b}
                  className={`seg-btn ${revBase === item.b ? 'active' : ''}`}
                  onClick={() => {
                    sfx.click();
                    setRevBase(item.b);
                    setRevInput(REV_PRESETS[item.b][0]);
                    setRevFocusIdx(null);
                  }}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap', alignItems: 'center' }}>
              <span className="sim-preset-label">Contoh:</span>
              {(REV_PRESETS[revBase] || []).map((presetStr) => (
                <button
                  key={presetStr}
                  type="button"
                  className={`sim-preset-chip ${cleanRev === presetStr ? 'active' : ''}`}
                  onClick={() => {
                    sfx.click();
                    setRevInput(presetStr);
                    setRevFocusIdx(null);
                  }}
                >
                  {presetStr}₍{revBase}₎
                </button>
              ))}
            </div>

            <label style={{ fontSize: '0.84rem', fontWeight: 600 }}>
              Masukkan Bilangan Basis {revBase} ({revBase === 2 ? 'hanya 0/1, maks 8 bit' : revBase === 8 ? 'digit 0–7' : 'digit 0–9 atau A–F'}):
              <input
                type="text"
                className="field-input mono"
                value={revInput}
                onChange={(e) => {
                  setRevInput(sanitizeForBase(e.target.value, revBase));
                  setRevFocusIdx(null);
                }}
              />
            </label>

            <div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', alignItems: 'center', marginBottom: '0.5rem' }}>
                <span className="badge warn mono">← Urutan ke-n (kanan = 0 ★)</span>
                <span className="badge mono">← ×{revBase} tiap geser kiri</span>
                <span className="badge ok mono">{revBase}⁰ = 1</span>
              </div>
              <div className="conv-diagram-wrap">
                <div className="conv-sim-chain">
                  {revTerms.map((t, i) => {
                    const isSel = revFocusIdx === t.idx;
                    return (
                      <React.Fragment key={t.idx}>
                        {i > 0 && (
                          <span className="conv-sim-arrow mono" aria-hidden="true">
                            ←×{revBase}
                          </span>
                        )}
                        <button
                          type="button"
                          onClick={() => {
                            sfx.click();
                            if (revBase === 2 && isSel) {
                              const nextChars = [...revDigits];
                              nextChars[t.idx] = t.ch === '1' ? '0' : '1';
                              setRevInput(nextChars.join(''));
                            } else {
                              setRevFocusIdx(isSel ? null : t.idx);
                            }
                          }}
                          className={`conv-flow-col conv-flow-btn ${t.exp === 0 ? 'is-start' : ''}`}
                          style={{
                            borderColor: isSel ? '#4f46e5' : t.product > 0 ? '#10b981' : '#fcd34d',
                            background: isSel ? '#eef2ff' : t.product > 0 ? '#ecfdf5' : '#ffffff',
                          }}
                        >
                          <div className={`conv-node-exp mono ${t.exp === 0 ? 'is-zero' : ''}`}>
                            {t.exp === 0 ? '0 ★' : t.exp}
                          </div>
                          <ArrowDown size={11} className="conv-drop-ico" aria-hidden="true" />
                          <div className="conv-node-digit mono">
                            {t.ch}{t.digitVal >= 10 ? `(${t.digitVal})` : ''}
                          </div>
                          <div className="conv-node-pow mono">
                            {revBase}
                            <sup>{t.exp}</sup>={t.weight}
                          </div>
                          <div className="conv-node-calc mono">
                            {t.digitVal}×{t.weight}={t.product}
                          </div>
                        </button>
                      </React.Fragment>
                    );
                  })}
                </div>
              </div>
            </div>

            <div style={{ padding: '0.62rem 0.8rem', borderRadius: '11px', background: '#ecfdf5', border: '1px solid #86efac', color: '#065f46', fontSize: '0.84rem', fontWeight: 700 }}>
              Penjumlahan Bobot: <span className="mono">{revTerms.map((t) => t.product).join(' + ')} = {revDecimalResult}₁₀</span>
            </div>
          </div>

          <LabCodePanel
            title="Kode Program Akumulator Bobot"
            activePyLines={focusedRev ? [5, 6, 7, 8] : [1, 2, 3, 9]}
            activeJsLines={focusedRev ? [5, 6, 7, 8] : [1, 2, 3, 9]}
            syncNote={
              focusedRev
                ? `Digit "${focusedRev.ch}" (${focusedRev.digitVal}) pada pangkat ${revBase}^${focusedRev.exp} (= ${focusedRev.weight}) menyumbang +${focusedRev.product} ke total.`
                : `Loop membaca tiap digit dari kanan ke kiri, mengalikan bobot (×${revBase}), dan menjumlahkannya ke total = ${revDecimalResult}.`
            }
            primarySnapLabel="Kode Teks"
            onOpenSandbox={() => onOpenSandbox?.('k6a-bin-blockly')}
            activeTrace={
              focusedRev
                ? `Posisi pangkat ${focusedRev.exp}: ${focusedRev.digitVal} × ${focusedRev.weight} = ${focusedRev.product}`
                : `${cleanRev}₍${revBase}₎ = ${revDecimalResult}₁₀`
            }
            pythonCode={`teks = "${cleanRev}"
basis = ${revBase}
total = 0
bobot = 1
for ch in reversed(teks):
  digit = int(ch, 16)
  total = total + (digit * bobot)
  bobot = bobot * basis
print(total)  # ${revDecimalResult}`}
            jsCode={`const teks = "${cleanRev}";
const basis = ${revBase};
let total = 0, bobot = 1;
for (let i = teks.length - 1; i >= 0; i--) {
  const digit = parseInt(teks[i], 16);
  total += digit * bobot;
  bobot *= basis;
}
console.log(total); // ${revDecimalResult}`}
          />
        </div>
      )}
    </div>
  );
}
