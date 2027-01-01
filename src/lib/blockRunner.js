// Eksekutor blok visual yang aman + perekam jejak eksekusi langkah-demi-langkah (Step Trace)
// serta verifikator multi-kasus uji (Test Cases) untuk CodeLabSandbox & Detektif Bug.

function getVarName(block) {
  const field = block.getField('VAR');
  return field?.getText?.() || block.getFieldValue('VAR') || 'x';
}

function summarizeValueChange(name, hadPrev, prevVal, nextVal) {
  if (!hadPrev) return `${name} diisi ${nextVal}`;
  if (prevVal === nextVal) return `${name} tetap ${nextVal}`;
  return `${name}: ${prevVal} → ${nextVal} (nilai lama tertimpa)`;
}

export function executeWorkspaceSafely(ws, options = {}) {
  const { overrideVars = null, testFnCall = null, collectTrace = true } = options;
  const logs = [];
  const vars = {};
  const fns = {};
  const sprite = { x: 0, y: 0, touching: false };
  const traceSteps = [];
  let spriteMoved = false;
  let guard = 0;

  const consumedOverrides = new Set();
  if (overrideVars) {
    Object.entries(overrideVars).forEach(([k, v]) => {
      vars[k] = v;
    });
  }

  function snapshot(block, title, detail, decisionPrompt = null) {
    if (!collectTrace || traceSteps.length >= 160) return;
    traceSteps.push({
      id: `${traceSteps.length}-${block?.id || 'end'}`,
      blockId: block?.id || null,
      title,
      detail,
      decisionPrompt,
      varsSnapshot: { ...vars },
      logsSnapshot: [...logs],
      spriteSnapshot: { ...sprite },
    });
  }

  function evalVal(b, localScope = {}) {
    if (!b || guard > 2500) return 0;
    guard += 1;
    switch (b.type) {
      case 'math_number':
        return Number(b.getFieldValue('NUM') || 0);
      case 'text':
      case 'sc_text':
        return String(b.getFieldValue('TEXT') || '');
      case 'logic_boolean':
        return b.getFieldValue('BOOL') === 'TRUE';
      case 'variables_get': {
        const name = getVarName(b);
        return name in localScope ? localScope[name] : (vars[name] ?? 0);
      }
      case 'sc_get_var': {
        const name = b.getFieldValue('VAR') || 'x';
        return name in localScope ? localScope[name] : (vars[name] ?? 0);
      }
      case 'fn_param': {
        const name = b.getFieldValue('NAME');
        return name in localScope ? localScope[name] : (vars[name] ?? 0);
      }
      case 'math_arithmetic': {
        const a = Number(evalVal(b.getInputTargetBlock('A'), localScope));
        const bv = Number(evalVal(b.getInputTargetBlock('B'), localScope));
        const op = b.getFieldValue('OP');
        if (op === 'ADD') return a + bv;
        if (op === 'MINUS') return a - bv;
        if (op === 'MULTIPLY') return a * bv;
        if (op === 'DIVIDE') return bv === 0 ? 0 : a / bv;
        if (op === 'POWER') return a ** bv;
        return 0;
      }
      case 'sc_math_op': {
        const a = Number(evalVal(b.getInputTargetBlock('A'), localScope));
        const bv = Number(evalVal(b.getInputTargetBlock('B'), localScope));
        const op = b.getFieldValue('OP');
        if (op === '+') return a + bv;
        if (op === '-') return a - bv;
        if (op === '*') return a * bv;
        if (op === '/') return bv === 0 ? 0 : a / bv;
        if (op === 'mod') return bv === 0 ? 0 : a % bv;
        return 0;
      }
      case 'math_modulo': {
        const a = Number(evalVal(b.getInputTargetBlock('DIVIDEND'), localScope));
        const bv = Number(evalVal(b.getInputTargetBlock('DIVISOR'), localScope));
        return bv === 0 ? 0 : a % bv;
      }
      case 'math_round': {
        const numVal = Number(evalVal(b.getInputTargetBlock('NUM'), localScope));
        const op = b.getFieldValue('OP');
        if (op === 'ROUNDUP') return Math.ceil(numVal);
        if (op === 'ROUNDDOWN') return Math.floor(numVal);
        return Math.round(numVal);
      }
      case 'sc_round':
        return Math.round(Number(evalVal(b.getInputTargetBlock('NUM'), localScope)));
      case 'sc_floor':
        return Math.floor(Number(evalVal(b.getInputTargetBlock('NUM'), localScope)));
      case 'logic_compare': {
        const a = evalVal(b.getInputTargetBlock('A'), localScope);
        const bv = evalVal(b.getInputTargetBlock('B'), localScope);
        const op = b.getFieldValue('OP');
        if (op === 'EQ') return a == bv; // eslint-disable-line eqeqeq
        if (op === 'NEQ') return a != bv; // eslint-disable-line eqeqeq
        if (op === 'LT') return Number(a) < Number(bv);
        if (op === 'LTE') return Number(a) <= Number(bv);
        if (op === 'GT') return Number(a) > Number(bv);
        if (op === 'GTE') return Number(a) >= Number(bv);
        return false;
      }
      case 'sc_compare': {
        const a = evalVal(b.getInputTargetBlock('A'), localScope);
        const bv = evalVal(b.getInputTargetBlock('B'), localScope);
        const op = b.getFieldValue('OP');
        if (op === '=') return a == bv; // eslint-disable-line eqeqeq
        if (op === '>') return Number(a) > Number(bv);
        if (op === '<') return Number(a) < Number(bv);
        return false;
      }
      case 'sc_and':
        return Boolean(evalVal(b.getInputTargetBlock('A'), localScope)) && Boolean(evalVal(b.getInputTargetBlock('B'), localScope));
      case 'sc_or':
        return Boolean(evalVal(b.getInputTargetBlock('A'), localScope)) || Boolean(evalVal(b.getInputTargetBlock('B'), localScope));
      case 'sc_not':
        return !Boolean(evalVal(b.getInputTargetBlock('COND'), localScope));
      case 'logic_operation': {
        const op = b.getFieldValue('OP');
        const a = Boolean(evalVal(b.getInputTargetBlock('A'), localScope));
        const bv = Boolean(evalVal(b.getInputTargetBlock('B'), localScope));
        return op === 'AND' ? a && bv : a || bv;
      }
      case 'logic_negate':
        return !Boolean(evalVal(b.getInputTargetBlock('BOOL'), localScope));
      case 'text_join': {
        let out = '';
        let idx = 0;
        while (b.getInput(`ADD${idx}`)) {
          const inp = b.getInputTargetBlock(`ADD${idx}`);
          if (inp) out += String(evalVal(inp, localScope));
          idx += 1;
        }
        return out;
      }
      case 'lists_create_with': {
        const arr = [];
        let i = 0;
        while (b.getInput(`ADD${i}`)) {
          const inp = b.getInputTargetBlock(`ADD${i}`);
          arr.push(inp ? evalVal(inp, localScope) : 0);
          i += 1;
        }
        return arr;
      }
      case 'lists_length': {
        const v = evalVal(b.getInputTargetBlock('VALUE'), localScope);
        return Array.isArray(v) ? v.length : String(v || '').length;
      }
      case 'lists_getIndex': {
        const list = evalVal(b.getInputTargetBlock('VALUE'), localScope);
        if (!Array.isArray(list) || !list.length) return 0;
        const where = b.getFieldValue('WHERE') || 'FROM_START';
        if (where === 'FIRST') return list[0];
        if (where === 'LAST') return list[list.length - 1];
        const at = Math.max(1, Number(evalVal(b.getInputTargetBlock('AT'), localScope)) || 1);
        if (where === 'FROM_END') return list[Math.max(0, list.length - at)] ?? 0;
        return list[Math.min(list.length - 1, at - 1)] ?? 0;
      }
      case 'sc_join':
        return `${evalVal(b.getInputTargetBlock('A'), localScope)}${evalVal(
          b.getInputTargetBlock('B'),
          localScope
        )}`;
      case 'sc_pick_random': {
        const f = Number(evalVal(b.getInputTargetBlock('FROM'), localScope));
        const t = Number(evalVal(b.getInputTargetBlock('TO'), localScope));
        const lo = Math.min(f, t);
        const hi = Math.max(f, t);
        return Math.floor(Math.random() * (hi - lo + 1)) + lo;
      }
      case 'sc_x_pos':
        return sprite.x;
      case 'sc_y_pos':
        return sprite.y;
      case 'sc_touching':
        return sprite.touching;
      case 'procedures_callreturn': {
        const name = String(b.getProcedureCall?.() || b.getFieldValue('NAME') || '');
        const def = fns[name];
        if (!def) return 0;
        const callArgs = [];
        const callScope = {};
        const paramCount = def.params?.length || 0;
        let argIdx = 0;
        while (b.getInput(`ARG${argIdx}`) || argIdx < paramCount) {
          const inp = b.getInputTargetBlock(`ARG${argIdx}`);
          const val = inp ? evalVal(inp, localScope) : 0;
          callArgs.push(val);
          if (def.params && def.params[argIdx] !== undefined) {
            callScope[def.params[argIdx]] = val;
          }
          argIdx += 1;
        }
        const retState = { active: false, value: 0 };
        if (def.stackBlock) runStmt(def.stackBlock, callScope, retState);
        const res = retState.active
          ? retState.value
          : def.retBlock
            ? evalVal(def.retBlock, callScope)
            : 0;
        snapshot(
          b,
          `Panggil Fungsi ${name}(${callArgs.join(', ')})`,
          `Fungsi memproses parameter lalu mengembalikan nilai = ${res}`
        );
        return res;
      }
      case 'fn_call_return': {
        const name = b.getFieldValue('NAME');
        const def = fns[name];
        if (!def) return 0;
        const a1 = evalVal(b.getInputTargetBlock('A1'), localScope);
        const a2 = evalVal(b.getInputTargetBlock('A2'), localScope);
        const res = evalVal(def.retBlock, { [def.p1]: a1, [def.p2]: a2 });
        snapshot(b, `Panggil Fungsi ${name}(${a1}, ${a2})`, `Fungsi memproses parameter lalu mengembalikan nilai = ${res}`);
        return res;
      }
      case 'fn_call_return1': {
        const name = b.getFieldValue('NAME');
        const def = fns[name];
        if (!def) return 0;
        const a1 = evalVal(b.getInputTargetBlock('A1'), localScope);
        const res = evalVal(def.retBlock, { [def.p1]: a1 });
        snapshot(b, `Panggil Fungsi ${name}(${a1})`, `Fungsi memproses parameter lalu mengembalikan nilai = ${res}`);
        return res;
      }
      default:
        return 0;
    }
  }

  function runStmt(b, localScope = {}, retSignal = { active: false, value: undefined }) {
    let cur = b;
    while (cur && guard++ < 2500 && !retSignal.active) {
      switch (cur.type) {
        case 'procedures_defreturn':
        case 'procedures_defnoreturn':
        case 'fn_def_return':
        case 'fn_def_return1':
        case 'sc_when_flag':
        case 'sc_when_key':
        case 'sc_myblock_def':
          break;
        case 'variables_set': {
          const name = getVarName(cur);
          const hadPrev = Object.prototype.hasOwnProperty.call(vars, name);
          const prevVal = vars[name];
          if (overrideVars && Object.prototype.hasOwnProperty.call(overrideVars, name) && !consumedOverrides.has(name)) {
            consumedOverrides.add(name);
            vars[name] = overrideVars[name];
            snapshot(cur, `Uji Kasus: set ${name}`, `${name} diuji dengan nilai ${overrideVars[name]}`);
          } else {
            const nextVal = evalVal(cur.getInputTargetBlock('VALUE'), localScope);
            vars[name] = nextVal;
            snapshot(cur, `Set Variabel "${name}"`, summarizeValueChange(name, hadPrev, prevVal, nextVal));
          }
          break;
        }
        case 'sc_set_var': {
          const name = cur.getFieldValue('VAR') || 'x';
          const hadPrev = Object.prototype.hasOwnProperty.call(vars, name);
          const prevVal = vars[name];
          if (overrideVars && Object.prototype.hasOwnProperty.call(overrideVars, name) && !consumedOverrides.has(name)) {
            consumedOverrides.add(name);
            vars[name] = overrideVars[name];
            snapshot(cur, `Uji Kasus: set ${name}`, `${name} diuji dengan nilai ${overrideVars[name]}`);
          } else {
            const nextVal = evalVal(cur.getInputTargetBlock('VAL'), localScope);
            vars[name] = nextVal;
            snapshot(cur, `Set Variabel "${name}"`, summarizeValueChange(name, hadPrev, prevVal, nextVal));
          }
          break;
        }
        case 'sc_change_var': {
          const name = cur.getFieldValue('VAR') || 'x';
          const prevVal = Number(vars[name] ?? 0);
          const delta = Number(evalVal(cur.getInputTargetBlock('VAL'), localScope));
          const nextVal = prevVal + delta;
          vars[name] = nextVal;
          snapshot(cur, `Ubah Variabel "${name}"`, `${name}: ${prevVal} + (${delta}) → ${nextVal}`);
          break;
        }
        case 'text_print':
        case 'sc_say':
        case 'sc_say_secs': {
          const inp = cur.getInputTargetBlock(cur.type === 'text_print' ? 'TEXT' : 'MSG');
          const outText = String(evalVal(inp, localScope));
          logs.push(outText);
          snapshot(cur, 'Tampilkan Keluaran', `Program menampilkan "${outText}" ke layar`);
          break;
        }
        case 'sc_move_steps': {
          const steps = Number(evalVal(cur.getInputTargetBlock('STEPS'), localScope));
          sprite.x += steps;
          spriteMoved = true;
          logs.push(`Sprite bergerak ${steps} langkah (x = ${sprite.x})`);
          snapshot(cur, 'Gerakkan Sprite', `Posisi X bertambah ${steps} menjadi ${sprite.x}`);
          break;
        }
        case 'sc_change_x': {
          const v = Number(evalVal(cur.getInputTargetBlock('VAL'), localScope));
          sprite.x = Number((sprite.x + v).toFixed(2));
          spriteMoved = true;
          snapshot(cur, 'Ubah Posisi X', `Sprite bergeser Δx=${v} → (x=${sprite.x}, y=${sprite.y})`);
          break;
        }
        case 'sc_change_y': {
          const v = Number(evalVal(cur.getInputTargetBlock('VAL'), localScope));
          sprite.y = Number((sprite.y + v).toFixed(2));
          spriteMoved = true;
          snapshot(cur, 'Ubah Posisi Y', `Sprite bergeser Δy=${v} → (x=${sprite.x}, y=${sprite.y})`);
          break;
        }
        case 'sc_set_x':
          sprite.x = Number(evalVal(cur.getInputTargetBlock('X'), localScope));
          spriteMoved = true;
          snapshot(cur, 'Atur X Sprite', `Sprite dipindah ke x = ${sprite.x}`);
          break;
        case 'sc_change_xy': {
          const axis = cur.getFieldValue('AXIS') || 'x';
          const v = Number(evalVal(cur.getInputTargetBlock('VAL'), localScope));
          sprite[axis] = Number((sprite[axis] + v).toFixed(2));
          spriteMoved = true;
          snapshot(cur, `Ubah ${axis.toUpperCase()} Sprite`, `Sprite → (x=${sprite.x}, y=${sprite.y})`);
          break;
        }
        case 'sc_set_y':
          sprite.y = Number(evalVal(cur.getInputTargetBlock('Y'), localScope));
          spriteMoved = true;
          snapshot(cur, 'Atur Y Sprite', `Sprite dipindah ke y = ${sprite.y}`);
          break;
        case 'sc_goto_xy':
          sprite.x = Number(evalVal(cur.getInputTargetBlock('X'), localScope));
          sprite.y = Number(evalVal(cur.getInputTargetBlock('Y'), localScope));
          spriteMoved = true;
          snapshot(cur, 'Pindah ke Koordinat', `Sprite pindah ke (x=${sprite.x}, y=${sprite.y})`);
          break;
        case 'sc_wait':
          break;
        case 'sc_play_sound':
          logs.push(`♪ Memainkan suara: ${cur.getFieldValue('SND')}`);
          snapshot(cur, 'Putar Suara (Prosedur)', `Memainkan efek suara ${cur.getFieldValue('SND')} tanpa return angka`);
          break;
        case 'procedures_callnoreturn': {
          const fnName = String(cur.getProcedureCall?.() || cur.getFieldValue('NAME') || '');
          const def = fns[fnName];
          const callArgs = [];
          const callScope = {};
          const paramCount = def?.params?.length || 0;
          let argIdx = 0;
          while (cur.getInput(`ARG${argIdx}`) || argIdx < paramCount) {
            const inp = cur.getInputTargetBlock(`ARG${argIdx}`);
            const val = inp ? evalVal(inp, localScope) : 0;
            callArgs.push(val);
            if (def?.params && def.params[argIdx] !== undefined) {
              callScope[def.params[argIdx]] = val;
            }
            argIdx += 1;
          }
          snapshot(
            cur,
            `Panggil Prosedur ${fnName}(${callArgs.join(', ')})`,
            `Melompat ke definisi prosedur "${fnName}" tanpa mengembalikan nilai`
          );
          if (def?.stackBlock) runStmt(def.stackBlock, callScope, { active: false, value: undefined });
          break;
        }
        case 'procedures_ifreturn': {
          const cond = Boolean(evalVal(cur.getInputTargetBlock('CONDITION'), localScope));
          snapshot(
            cur,
            'Uji Return Bersyarat',
            cond ? 'Syarat benar → segera keluar mengembalikan nilai' : 'Syarat salah → lanjut ke perintah berikutnya'
          );
          if (cond) {
            const valBlk = cur.getInputTargetBlock('VALUE');
            retSignal.active = true;
            retSignal.value = valBlk ? evalVal(valBlk, localScope) : undefined;
          }
          break;
        }
        case 'sc_myblock_call': {
          const fnName = cur.getFieldValue('NAME');
          snapshot(cur, `Panggil My Block "${fnName}"`, `Melompat ke definisi prosedur "${fnName}"`);
          if (fns[fnName]) runStmt(fns[fnName].body, localScope, retSignal);
          break;
        }
        case 'controls_if': {
          const condBlock = cur.getInputTargetBlock('IF0');
          const condResult = Boolean(evalVal(condBlock, localScope));
          const varPairs = Object.entries(vars).map(([k, v]) => `${k}=${v}`).join(', ');
          const dp = {
            q: `Dengan ${varPairs || 'kondisi saat ini'}, cabang mana yang akan dieksekusi?`,
            choices: ['Cabang DO (Syarat Benar)', 'Cabang ELSE (Syarat Salah)'],
            expectedIdx: condResult ? 0 : 1,
            reason: `Kondisi if dievaluasi bernilai ${condResult ? 'BENAR (true) → masuk DO' : 'SALAH (false) → masuk ELSE'}.`,
          };
          snapshot(
            cur,
            'Uji Kondisi If–Else',
            `Syarat bernilai ${condResult ? 'BENAR → pilih cabang DO' : 'SALAH → lompat ke ELSE'}`,
            dp
          );
          let branchExecuted = false;
          let idx = 0;
          while (cur.getInput(`IF${idx}`)) {
            if (Boolean(evalVal(cur.getInputTargetBlock(`IF${idx}`), localScope))) {
              runStmt(cur.getInputTargetBlock(`DO${idx}`), localScope, retSignal);
              branchExecuted = true;
              break;
            }
            idx += 1;
          }
          if (!branchExecuted) {
            const elseBlock = cur.getInputTargetBlock('ELSE');
            if (elseBlock) runStmt(elseBlock, localScope, retSignal);
          }
          break;
        }
        case 'sc_if_then': {
          const condRes = Boolean(evalVal(cur.getInputTargetBlock('COND'), localScope));
          snapshot(cur, 'Uji Kondisi Scratch If', `Syarat bernilai ${condRes ? 'BENAR → masuk DO' : 'SALAH → lewati'}`);
          if (condRes) runStmt(cur.getInputTargetBlock('DO'), localScope, retSignal);
          break;
        }
        case 'sc_if_else': {
          const condRes = Boolean(evalVal(cur.getInputTargetBlock('COND'), localScope));
          snapshot(
            cur,
            'Uji Kondisi Scratch If–Else',
            `Syarat bernilai ${condRes ? 'BENAR → masuk DO' : 'SALAH → masuk ELSE'}`,
            {
              q: 'Cabang mana yang berjalan berdasarkan kondisi saat ini?',
              choices: ['Cabang DO (Benar)', 'Cabang ELSE (Salah)'],
              expectedIdx: condRes ? 0 : 1,
              reason: `Syarat bernilai ${condRes ? 'BENAR' : 'SALAH'}.`,
            }
          );
          if (condRes) runStmt(cur.getInputTargetBlock('DO'), localScope, retSignal);
          else runStmt(cur.getInputTargetBlock('ELSE'), localScope, retSignal);
          break;
        }
        case 'controls_whileUntil': {
          const mode = cur.getFieldValue('MODE');
          let iter = 0;
          while (iter < 120 && guard < 2500 && !retSignal.active) {
            const c = Boolean(evalVal(cur.getInputTargetBlock('BOOL'), localScope));
            const shouldRun = mode === 'WHILE' ? c : !c;
            snapshot(
              cur,
              `Perulangan Putaran ke-${iter + 1}`,
              shouldRun
                ? `Syarat ${mode === 'WHILE' ? 'terpenuhi' : 'belum berhenti'} → jalankan isi loop`
                : 'Syarat berhenti tercapai → keluar dari perulangan',
              iter === 1
                ? {
                    q: `Pada awal putaran ke-2 (${Object.entries(vars).map(([k, v]) => `${k}=${v}`).join(', ')}), apakah loop berlanjut?`,
                    choices: ['Ya, masuk ke isi loop lagi', 'Berhenti & keluar loop'],
                    expectedIdx: shouldRun ? 0 : 1,
                    reason: shouldRun ? 'Syarat masih terpenuhi sehingga putaran ke-2 tetap berjalan.' : 'Syarat loop sudah berhenti.',
                  }
                : null
            );
            if (!shouldRun) break;
            iter += 1;
            runStmt(cur.getInputTargetBlock('DO'), localScope, retSignal);
          }
          break;
        }
        case 'controls_for': {
          const vName = getVarName(cur);
          const from = Number(evalVal(cur.getInputTargetBlock('FROM'), localScope));
          const to = Number(evalVal(cur.getInputTargetBlock('TO'), localScope));
          const by = Math.max(1, Math.abs(Number(evalVal(cur.getInputTargetBlock('BY'), localScope))) || 1);
          for (let i = from; from <= to ? i <= to : i >= to; i += from <= to ? by : -by) {
            vars[vName] = i;
            snapshot(cur, `Loop For (${vName} = ${i})`, `Menghitung isi loop dengan ${vName} = ${i}`);
            runStmt(cur.getInputTargetBlock('DO'), localScope, retSignal);
            if (guard >= 2500 || retSignal.active) break;
          }
          break;
        }
        case 'sc_repeat': {
          const times = Math.min(120, Math.max(0, Number(evalVal(cur.getInputTargetBlock('TIMES'), localScope))));
          for (let i = 0; i < times; i += 1) {
            if (i < 6) {
              snapshot(cur, `Repeat ke-${i + 1}/${times}`, `Menjalankan blok di dalam repeat`);
            }
            runStmt(cur.getInputTargetBlock('DO'), localScope, retSignal);
            if (guard >= 2500 || retSignal.active) break;
          }
          break;
        }
        case 'sc_repeat_until': {
          let iter = 0;
          while (iter < 60 && guard < 2500 && !retSignal.active) {
            const done = Boolean(evalVal(cur.getInputTargetBlock('COND'), localScope));
            snapshot(
              cur,
              `Repeat Until · Putaran ${iter + 1}`,
              done ? 'Syarat berhenti terpenuhi → keluar loop' : 'Syarat belum terpenuhi → jalankan isi loop'
            );
            if (done) break;
            iter += 1;
            runStmt(cur.getInputTargetBlock('DO'), localScope, retSignal);
          }
          break;
        }
        case 'sc_forever': {
          for (let i = 0; i < 5; i += 1) {
            snapshot(cur, `Forever · Siklus Uji ${i + 1}/5`, 'Mensimulasikan 5 siklus loop forever');
            runStmt(cur.getInputTargetBlock('DO'), localScope, retSignal);
            if (guard >= 2500 || retSignal.active) break;
          }
          break;
        }
        default:
          break;
      }
      cur = cur.getNextBlock();
    }
  }

  const tops = ws.getTopBlocks(true);
  for (const top of tops) {
    if (top.isEnabled && !top.isEnabled()) continue;
    if (top.type === 'procedures_defreturn' || top.type === 'procedures_defnoreturn') {
      const defTuple = top.getProcedureDef?.();
      const procName = String(defTuple?.[0] || top.getFieldValue('NAME') || 'fungsi');
      const params = Array.isArray(defTuple?.[1])
        ? defTuple[1].map(String)
        : Array.isArray(top.arguments_)
          ? top.arguments_.map(String)
          : [];
      fns[procName] = {
        params,
        stackBlock: top.getInputTargetBlock('STACK'),
        retBlock: top.type === 'procedures_defreturn' ? top.getInputTargetBlock('RETURN') : null,
      };
    } else if (top.type === 'fn_def_return') {
      fns[top.getFieldValue('NAME')] = {
        p1: top.getFieldValue('P1'),
        p2: top.getFieldValue('P2'),
        retBlock: top.getInputTargetBlock('RET'),
      };
    } else if (top.type === 'fn_def_return1') {
      fns[top.getFieldValue('NAME')] = {
        p1: top.getFieldValue('P1'),
        retBlock: top.getInputTargetBlock('RET'),
      };
    } else if (top.type === 'sc_myblock_def') {
      fns[top.getFieldValue('NAME')] = { body: top.getNextBlock() };
    }
  }

  if (testFnCall) {
    if (!fns[testFnCall.name]) {
      logs.push(`(Fungsi ${testFnCall.name} belum ditemukan)`);
      return { logs, vars, sprite, spriteMoved, traceSteps };
    }
    const def = fns[testFnCall.name];
    const scope = {};
    if (Array.isArray(def.params) && def.params.length) {
      def.params.forEach((pName, idx) => {
        if (idx < testFnCall.args.length) scope[pName] = testFnCall.args[idx];
      });
    } else {
      scope[def.p1] = testFnCall.args[0];
      if (def.p2 !== undefined) scope[def.p2] = testFnCall.args[1];
    }
    const retState = { active: false, value: 0 };
    if (def.stackBlock) runStmt(def.stackBlock, scope, retState);
    const val = retState.active
      ? retState.value
      : def.retBlock
        ? evalVal(def.retBlock, scope)
        : 0;
    logs.push(String(val));
    return { logs, vars: { hasil: val }, sprite, spriteMoved, traceSteps };
  }

  for (const top of tops) {
    if (
      top.type !== 'procedures_defreturn' &&
      top.type !== 'procedures_defnoreturn' &&
      top.type !== 'fn_def_return' &&
      top.type !== 'fn_def_return1' &&
      top.type !== 'sc_myblock_def'
    ) {
      runStmt(top);
    }
  }

  return { logs, vars, sprite, spriteMoved, traceSteps };
}

export function verifyWorkspaceCases(ws, cases = []) {
  return cases.map((tc) => {
    const res = executeWorkspaceSafely(ws, {
      overrideVars: tc.overrideVars || null,
      testFnCall: tc.testFnCall || null,
      collectTrace: false,
    });
    const lastLog = res.logs[res.logs.length - 1] ?? '';
    let passed = false;
    let actualDisplay = lastLog || '(tidak ada keluaran)';

    if (typeof tc.expectedLog === 'string') {
      passed = lastLog.trim().toLowerCase() === tc.expectedLog.trim().toLowerCase();
    } else if (typeof tc.expectedNumber === 'number') {
      const numericOut = Number(lastLog);
      actualDisplay = Number.isFinite(numericOut) ? String(Number(numericOut.toFixed(2))) : actualDisplay;
      passed = Number.isFinite(numericOut) && Math.abs(numericOut - tc.expectedNumber) < 0.05;
    }
    return {
      label: tc.label,
      expected: tc.expectedLog ?? String(tc.expectedNumber),
      actual: actualDisplay,
      passed,
    };
  });
}
