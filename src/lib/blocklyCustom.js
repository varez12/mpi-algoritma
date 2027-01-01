import * as Blockly from 'blockly';
import { javascriptGenerator, Order as JsOrder } from 'blockly/javascript';
import { pythonGenerator, Order as PyOrder } from 'blockly/python';

let registered = false;

export const MPI_BLOCKLY_THEME = Blockly.Theme.defineTheme('mpiBlocklyTheme', {
  base: Blockly.Themes.Classic,
  blockStyles: {
    variable_blocks: {
      colourPrimary: '#f97316',
      colourSecondary: '#ea580c',
      colourTertiary: '#c2410c',
    },
    logic_blocks: {
      colourPrimary: '#eab308',
      colourSecondary: '#ca8a04',
      colourTertiary: '#a16207',
    },
    loop_blocks: {
      colourPrimary: '#0d9488',
      colourSecondary: '#0f766e',
      colourTertiary: '#115e59',
    },
    text_blocks: {
      colourPrimary: '#16a34a',
      colourSecondary: '#15803d',
      colourTertiary: '#166534',
    },
    math_blocks: {
      colourPrimary: '#4f46e5',
      colourSecondary: '#4338ca',
      colourTertiary: '#3730a3',
    },
    procedure_blocks: {
      colourPrimary: '#9333ea',
      colourSecondary: '#7e22ce',
      colourTertiary: '#6b21a8',
    },
    list_blocks: {
      colourPrimary: '#7c3aed',
      colourSecondary: '#6d28d9',
      colourTertiary: '#5b21b6',
    },
    hat_event: {
      colourPrimary: '#FFBF00',
      colourSecondary: '#E6AC00',
      colourTertiary: '#CC9900',
      hat: 'cap',
    },
    hat_myblock: {
      colourPrimary: '#FF6680',
      colourSecondary: '#E64D66',
      colourTertiary: '#CC3352',
      hat: 'cap',
    },
    sc_text_pill: {
      colourPrimary: '#ffffff',
      colourSecondary: '#ffffff',
      colourTertiary: '#cbd5e1',
    },
  },
});

const SCRATCH_VAR_OPTIONS = [
  ['skor', 'skor'],
  ['waktu', 'waktu'],
  ['a', 'a'],
  ['b', 'b'],
  ['jumlah', 'jumlah'],
  ['sisa', 'sisa'],
  ['nilai1', 'nilai1'],
  ['nilai2', 'nilai2'],
  ['nilai3', 'nilai3'],
  ['total', 'total'],
  ['rataRata', 'rataRata'],
  ['C', 'C'],
  ['F', 'F'],
  ['gravitasi', 'gravitasi'],
  ['kecepatanY', 'kecepatanY'],
  ['angka', 'angka'],
  ['biner', 'biner'],
];

export function registerMpiBlocks() {
  if (registered) return;
  registered = true;

  Blockly.defineBlocksWithJsonArray([
    // ==================== SCRATCH ZELOS BLOCKS ====================
    {
      type: 'sc_when_flag',
      message0: 'when ⚑ clicked',
      nextStatement: null,
      style: 'hat_event',
    },
    {
      type: 'sc_when_key',
      message0: 'when %1 key pressed',
      args0: [
        {
          type: 'field_dropdown',
          name: 'KEY',
          options: [
            ['right arrow', 'right arrow'],
            ['left arrow', 'left arrow'],
            ['up arrow', 'up arrow'],
            ['down arrow', 'down arrow'],
            ['space', 'space'],
          ],
        },
      ],
      nextStatement: null,
      style: 'hat_event',
    },
    {
      type: 'sc_move_steps',
      message0: 'move %1 steps',
      args0: [{ type: 'input_value', name: 'STEPS', check: 'Number' }],
      previousStatement: null,
      nextStatement: null,
      inputsInline: true,
      colour: '#4C97FF',
    },
    {
      type: 'sc_change_x',
      message0: 'change x by %1',
      args0: [{ type: 'input_value', name: 'VAL', check: 'Number' }],
      previousStatement: null,
      nextStatement: null,
      inputsInline: true,
      colour: '#4C97FF',
    },
    {
      type: 'sc_change_y',
      message0: 'change y by %1',
      args0: [{ type: 'input_value', name: 'VAL', check: 'Number' }],
      previousStatement: null,
      nextStatement: null,
      inputsInline: true,
      colour: '#4C97FF',
    },
    {
      type: 'sc_set_x',
      message0: 'set x to %1',
      args0: [{ type: 'input_value', name: 'X', check: 'Number' }],
      previousStatement: null,
      nextStatement: null,
      inputsInline: true,
      colour: '#4C97FF',
    },
    {
      type: 'sc_change_xy',
      message0: 'change %1 by %2',
      args0: [
        {
          type: 'field_dropdown',
          name: 'AXIS',
          options: [
            ['x', 'x'],
            ['y', 'y'],
          ],
        },
        { type: 'input_value', name: 'VAL', check: 'Number' },
      ],
      previousStatement: null,
      nextStatement: null,
      inputsInline: true,
      colour: '#4C97FF',
    },
    {
      type: 'sc_set_y',
      message0: 'set y to %1',
      args0: [{ type: 'input_value', name: 'Y', check: 'Number' }],
      previousStatement: null,
      nextStatement: null,
      inputsInline: true,
      colour: '#4C97FF',
    },
    {
      type: 'sc_goto_xy',
      message0: 'go to x: %1 y: %2',
      args0: [
        { type: 'input_value', name: 'X', check: 'Number' },
        { type: 'input_value', name: 'Y', check: 'Number' },
      ],
      previousStatement: null,
      nextStatement: null,
      inputsInline: true,
      colour: '#4C97FF',
    },
    {
      type: 'sc_x_pos',
      message0: 'x position',
      output: 'Number',
      outputShape: 2,
      colour: '#4C97FF',
    },
    {
      type: 'sc_y_pos',
      message0: 'y position',
      output: 'Number',
      outputShape: 2,
      colour: '#4C97FF',
    },
    {
      type: 'sc_say_secs',
      message0: 'say %1 for %2 seconds',
      args0: [
        { type: 'input_value', name: 'MSG' },
        { type: 'input_value', name: 'SECS', check: 'Number' },
      ],
      previousStatement: null,
      nextStatement: null,
      inputsInline: true,
      colour: '#9966FF',
    },
    {
      type: 'sc_say',
      message0: 'say %1',
      args0: [{ type: 'input_value', name: 'MSG' }],
      previousStatement: null,
      nextStatement: null,
      inputsInline: true,
      colour: '#9966FF',
    },
    {
      type: 'sc_play_sound',
      message0: 'start sound %1',
      args0: [
        {
          type: 'field_dropdown',
          name: 'SND',
          options: [
            ['Pop', 'Pop'],
            ['Coin', 'Coin'],
            ['Win', 'Win'],
          ],
        },
      ],
      previousStatement: null,
      nextStatement: null,
      colour: '#CF63CF',
    },
    {
      type: 'sc_forever',
      message0: 'forever %1 %2',
      args0: [
        { type: 'input_dummy' },
        { type: 'input_statement', name: 'DO' },
      ],
      previousStatement: null,
      colour: '#FFAB19',
    },
    {
      type: 'sc_repeat',
      message0: 'repeat %1 %2 %3',
      args0: [
        { type: 'input_value', name: 'TIMES', check: 'Number' },
        { type: 'input_dummy' },
        { type: 'input_statement', name: 'DO' },
      ],
      previousStatement: null,
      nextStatement: null,
      inputsInline: true,
      colour: '#FFAB19',
    },
    {
      type: 'sc_repeat_until',
      message0: 'repeat until %1 %2 %3',
      args0: [
        { type: 'input_value', name: 'COND', check: 'Boolean' },
        { type: 'input_dummy' },
        { type: 'input_statement', name: 'DO' },
      ],
      previousStatement: null,
      nextStatement: null,
      inputsInline: true,
      colour: '#FFAB19',
    },
    {
      type: 'sc_wait',
      message0: 'wait %1 seconds',
      args0: [{ type: 'input_value', name: 'SECS', check: 'Number' }],
      previousStatement: null,
      nextStatement: null,
      inputsInline: true,
      colour: '#FFAB19',
    },
    {
      type: 'sc_if_then',
      message0: 'if %1 then %2 %3',
      args0: [
        { type: 'input_value', name: 'COND', check: 'Boolean' },
        { type: 'input_dummy' },
        { type: 'input_statement', name: 'DO' },
      ],
      previousStatement: null,
      nextStatement: null,
      inputsInline: true,
      colour: '#FFAB19',
    },
    {
      type: 'sc_if_else',
      message0: 'if %1 then %2 %3 else %4 %5',
      args0: [
        { type: 'input_value', name: 'COND', check: 'Boolean' },
        { type: 'input_dummy' },
        { type: 'input_statement', name: 'DO' },
        { type: 'input_dummy' },
        { type: 'input_statement', name: 'ELSE' },
      ],
      previousStatement: null,
      nextStatement: null,
      inputsInline: true,
      colour: '#FFAB19',
    },
    {
      type: 'sc_touching',
      message0: 'touching %1 ?',
      args0: [
        {
          type: 'field_dropdown',
          name: 'TARGET',
          options: [
            ['bintang', 'bintang'],
            ['edge', 'edge'],
          ],
        },
      ],
      output: 'Boolean',
      outputShape: 1,
      colour: '#5CB1D6',
    },
    {
      type: 'sc_text',
      message0: '%1',
      args0: [{ type: 'field_input', name: 'TEXT', text: 'Halo!' }],
      output: 'String',
      outputShape: 2,
      style: 'sc_text_pill',
    },
    {
      type: 'sc_pick_random',
      message0: 'pick random %1 to %2',
      args0: [
        { type: 'input_value', name: 'FROM', check: 'Number' },
        { type: 'input_value', name: 'TO', check: 'Number' },
      ],
      output: 'Number',
      outputShape: 2,
      inputsInline: true,
      colour: '#59C059',
    },
    {
      type: 'sc_math_op',
      message0: '%1 %2 %3',
      args0: [
        { type: 'input_value', name: 'A', check: 'Number' },
        {
          type: 'field_dropdown',
          name: 'OP',
          options: [
            ['+', '+'],
            ['-', '-'],
            ['*', '*'],
            ['/', '/'],
            ['mod', 'mod'],
          ],
        },
        { type: 'input_value', name: 'B', check: 'Number' },
      ],
      output: 'Number',
      outputShape: 2,
      inputsInline: true,
      colour: '#59C059',
    },
    {
      type: 'sc_compare',
      message0: '%1 %2 %3',
      args0: [
        { type: 'input_value', name: 'A' },
        {
          type: 'field_dropdown',
          name: 'OP',
          options: [
            ['=', '='],
            ['<', '<'],
            ['>', '>'],
          ],
        },
        { type: 'input_value', name: 'B' },
      ],
      output: 'Boolean',
      outputShape: 1,
      inputsInline: true,
      colour: '#59C059',
    },
    {
      type: 'sc_and',
      message0: '%1 and %2',
      args0: [
        { type: 'input_value', name: 'A', check: 'Boolean' },
        { type: 'input_value', name: 'B', check: 'Boolean' },
      ],
      output: 'Boolean',
      outputShape: 1,
      inputsInline: true,
      colour: '#59C059',
    },
    {
      type: 'sc_or',
      message0: '%1 or %2',
      args0: [
        { type: 'input_value', name: 'A', check: 'Boolean' },
        { type: 'input_value', name: 'B', check: 'Boolean' },
      ],
      output: 'Boolean',
      outputShape: 1,
      inputsInline: true,
      colour: '#59C059',
    },
    {
      type: 'sc_not',
      message0: 'not %1',
      args0: [{ type: 'input_value', name: 'COND', check: 'Boolean' }],
      output: 'Boolean',
      outputShape: 1,
      inputsInline: true,
      colour: '#59C059',
    },
    {
      type: 'sc_round',
      message0: 'round %1',
      args0: [{ type: 'input_value', name: 'NUM', check: 'Number' }],
      output: 'Number',
      outputShape: 2,
      inputsInline: true,
      colour: '#59C059',
    },
    {
      type: 'sc_floor',
      message0: 'floor of %1',
      args0: [{ type: 'input_value', name: 'NUM', check: 'Number' }],
      output: 'Number',
      outputShape: 2,
      inputsInline: true,
      colour: '#59C059',
    },
    {
      type: 'sc_join',
      message0: 'join %1 %2',
      args0: [
        { type: 'input_value', name: 'A' },
        { type: 'input_value', name: 'B' },
      ],
      output: 'String',
      outputShape: 2,
      inputsInline: true,
      colour: '#59C059',
    },
    {
      type: 'sc_set_var',
      message0: 'set %1 to %2',
      args0: [
        { type: 'field_dropdown', name: 'VAR', options: SCRATCH_VAR_OPTIONS },
        { type: 'input_value', name: 'VAL' },
      ],
      previousStatement: null,
      nextStatement: null,
      inputsInline: true,
      colour: '#FF8C1A',
    },
    {
      type: 'sc_change_var',
      message0: 'change %1 by %2',
      args0: [
        { type: 'field_dropdown', name: 'VAR', options: SCRATCH_VAR_OPTIONS },
        { type: 'input_value', name: 'VAL', check: 'Number' },
      ],
      previousStatement: null,
      nextStatement: null,
      inputsInline: true,
      colour: '#FF8C1A',
    },
    {
      type: 'sc_get_var',
      message0: '%1',
      args0: [{ type: 'field_dropdown', name: 'VAR', options: SCRATCH_VAR_OPTIONS }],
      output: null,
      outputShape: 2,
      colour: '#FF8C1A',
    },
    {
      type: 'sc_myblock_def',
      message0: 'define %1',
      args0: [{ type: 'field_input', name: 'NAME', text: 'Reset Posisi' }],
      nextStatement: null,
      style: 'hat_myblock',
    },
    {
      type: 'sc_myblock_call',
      message0: '%1',
      args0: [{ type: 'field_input', name: 'NAME', text: 'Reset Posisi' }],
      previousStatement: null,
      nextStatement: null,
      colour: '#FF6680',
    },
  ]);

  registerPythonGenerators();
  registerJsGenerators();
}

function registerPythonGenerators() {
  const py = pythonGenerator.forBlock;

  py.sc_when_flag = () => '# Saat bendera hijau diklik\n';
  py.sc_when_key = (b) => `# Saat tombol '${b.getFieldValue('KEY')}' ditekan\n`;
  py.sc_move_steps = (b, g) => `sprite.move(${g.valueToCode(b, 'STEPS', PyOrder.NONE) || '10'})\n`;
  py.sc_change_x = (b, g) => `sprite.x += ${g.valueToCode(b, 'VAL', PyOrder.NONE) || '10'}\n`;
  py.sc_change_y = (b, g) => `sprite.y += ${g.valueToCode(b, 'VAL', PyOrder.NONE) || '10'}\n`;
  py.sc_set_x = (b, g) => `sprite.x = ${g.valueToCode(b, 'X', PyOrder.NONE) || '0'}\n`;
  py.sc_change_xy = (b, g) => `sprite.${b.getFieldValue('AXIS')} += ${g.valueToCode(b, 'VAL', PyOrder.NONE) || '10'}\n`;
  py.sc_set_y = (b, g) => `sprite.y = ${g.valueToCode(b, 'Y', PyOrder.NONE) || '0'}\n`;
  py.sc_goto_xy = (b, g) =>
    `sprite.goto(${g.valueToCode(b, 'X', PyOrder.NONE) || '0'}, ${g.valueToCode(b, 'Y', PyOrder.NONE) || '0'})\n`;
  py.sc_x_pos = () => ['sprite.x', PyOrder.ATOMIC];
  py.sc_y_pos = () => ['sprite.y', PyOrder.ATOMIC];
  py.sc_say_secs = (b, g) =>
    `print(${g.valueToCode(b, 'MSG', PyOrder.NONE) || "''"})  # ${g.valueToCode(b, 'SECS', PyOrder.NONE) || '2'}s\n`;
  py.sc_say = (b, g) => `print(${g.valueToCode(b, 'MSG', PyOrder.NONE) || "''"})\n`;
  py.sc_play_sound = (b) => `play_sound('${b.getFieldValue('SND')}')\n`;
  py.sc_forever = (b, g) => {
    const body = g.statementToCode(b, 'DO') || '  pass\n';
    return `while True:\n${body}`;
  };
  py.sc_repeat = (b, g) => {
    const n = g.valueToCode(b, 'TIMES', PyOrder.NONE) || '10';
    const body = g.statementToCode(b, 'DO') || '  pass\n';
    return `for _ in range(${n}):\n${body}`;
  };
  py.sc_repeat_until = (b, g) => {
    const c = g.valueToCode(b, 'COND', PyOrder.NONE) || 'True';
    const body = g.statementToCode(b, 'DO') || '  pass\n';
    return `while not (${c}):\n${body}`;
  };
  py.sc_wait = (b, g) => `time.sleep(${g.valueToCode(b, 'SECS', PyOrder.NONE) || '1'})\n`;
  py.sc_if_then = (b, g) => {
    const c = g.valueToCode(b, 'COND', PyOrder.NONE) || 'False';
    const body = g.statementToCode(b, 'DO') || '  pass\n';
    return `if ${c}:\n${body}`;
  };
  py.sc_if_else = (b, g) => {
    const c = g.valueToCode(b, 'COND', PyOrder.NONE) || 'False';
    const body = g.statementToCode(b, 'DO') || '  pass\n';
    const elseBody = g.statementToCode(b, 'ELSE') || '  pass\n';
    return `if ${c}:\n${body}else:\n${elseBody}`;
  };
  py.sc_touching = (b) => [`sprite.touching('${b.getFieldValue('TARGET')}')`, PyOrder.FUNCTION_CALL];
  py.sc_text = (b) => [JSON.stringify(b.getFieldValue('TEXT') ?? ''), PyOrder.ATOMIC];
  py.sc_and = (b, g) => [
    `${g.valueToCode(b, 'A', PyOrder.LOGICAL_AND) || 'False'} and ${g.valueToCode(b, 'B', PyOrder.LOGICAL_AND) || 'False'}`,
    PyOrder.LOGICAL_AND,
  ];
  py.sc_or = (b, g) => [
    `${g.valueToCode(b, 'A', PyOrder.LOGICAL_OR) || 'False'} or ${g.valueToCode(b, 'B', PyOrder.LOGICAL_OR) || 'False'}`,
    PyOrder.LOGICAL_OR,
  ];
  py.sc_not = (b, g) => [`not (${g.valueToCode(b, 'COND', PyOrder.LOGICAL_NOT) || 'False'})`, PyOrder.LOGICAL_NOT];
  py.sc_round = (b, g) => [`round(${g.valueToCode(b, 'NUM', PyOrder.NONE) || '0'})`, PyOrder.FUNCTION_CALL];
  py.sc_pick_random = (b, g) => [
    `random.randint(${g.valueToCode(b, 'FROM', PyOrder.NONE) || '1'}, ${g.valueToCode(b, 'TO', PyOrder.NONE) || '10'})`,
    PyOrder.FUNCTION_CALL,
  ];
  py.sc_math_op = (b, g) => {
    const opMap = { '+': '+', '-': '-', '*': '*', '/': '/', mod: '%' };
    const op = opMap[b.getFieldValue('OP')] || '+';
    const a = g.valueToCode(b, 'A', PyOrder.MULTIPLICATIVE) || '0';
    const bVal = g.valueToCode(b, 'B', PyOrder.MULTIPLICATIVE) || '0';
    return [`${a} ${op} ${bVal}`, PyOrder.MULTIPLICATIVE];
  };
  py.sc_compare = (b, g) => {
    const op = b.getFieldValue('OP') === '=' ? '==' : b.getFieldValue('OP');
    const a = g.valueToCode(b, 'A', PyOrder.RELATIONAL) || '0';
    const bVal = g.valueToCode(b, 'B', PyOrder.RELATIONAL) || '0';
    return [`${a} ${op} ${bVal}`, PyOrder.RELATIONAL];
  };
  py.sc_floor = (b, g) => [`math.floor(${g.valueToCode(b, 'NUM', PyOrder.NONE) || '0'})`, PyOrder.FUNCTION_CALL];
  py.sc_join = (b, g) => [
    `str(${g.valueToCode(b, 'A', PyOrder.NONE) || "''"}) + str(${g.valueToCode(b, 'B', PyOrder.NONE) || "''"})`,
    PyOrder.ADDITIVE,
  ];
  py.sc_set_var = (b, g) => `${b.getFieldValue('VAR')} = ${g.valueToCode(b, 'VAL', PyOrder.NONE) || '0'}\n`;
  py.sc_change_var = (b, g) => `${b.getFieldValue('VAR')} += ${g.valueToCode(b, 'VAL', PyOrder.NONE) || '1'}\n`;
  py.sc_get_var = (b) => [b.getFieldValue('VAR'), PyOrder.ATOMIC];
  py.sc_myblock_def = (b) => `def ${b.getFieldValue('NAME').replace(/\s+/g, '_')}():\n`;
  py.sc_myblock_call = (b) => `${b.getFieldValue('NAME').replace(/\s+/g, '_')}()\n`;
}

function registerJsGenerators() {
  const js = javascriptGenerator.forBlock;

  js.sc_when_flag = () => '// Saat bendera hijau diklik\n';
  js.sc_when_key = (b) => `// Saat tombol '${b.getFieldValue('KEY')}' ditekan\n`;
  js.sc_move_steps = (b, g) => `sprite.move(${g.valueToCode(b, 'STEPS', JsOrder.NONE) || '10'});\n`;
  js.sc_change_x = (b, g) => `sprite.x += ${g.valueToCode(b, 'VAL', JsOrder.NONE) || '10'};\n`;
  js.sc_change_y = (b, g) => `sprite.y += ${g.valueToCode(b, 'VAL', JsOrder.NONE) || '10'};\n`;
  js.sc_set_x = (b, g) => `sprite.x = ${g.valueToCode(b, 'X', JsOrder.NONE) || '0'};\n`;
  js.sc_change_xy = (b, g) => `sprite.${b.getFieldValue('AXIS')} += ${g.valueToCode(b, 'VAL', JsOrder.NONE) || '10'};\n`;
  js.sc_set_y = (b, g) => `sprite.y = ${g.valueToCode(b, 'Y', JsOrder.NONE) || '0'};\n`;
  js.sc_goto_xy = (b, g) =>
    `sprite.goto(${g.valueToCode(b, 'X', JsOrder.NONE) || '0'}, ${g.valueToCode(b, 'Y', JsOrder.NONE) || '0'});\n`;
  js.sc_x_pos = () => ['sprite.x', JsOrder.MEMBER];
  js.sc_y_pos = () => ['sprite.y', JsOrder.MEMBER];
  js.sc_say_secs = (b, g) => `console.log(${g.valueToCode(b, 'MSG', JsOrder.NONE) || "''"});\n`;
  js.sc_say = (b, g) => `console.log(${g.valueToCode(b, 'MSG', JsOrder.NONE) || "''"});\n`;
  js.sc_play_sound = (b) => `playSound('${b.getFieldValue('SND')}');\n`;
  js.sc_forever = (b, g) => `while (true) {\n${g.statementToCode(b, 'DO')}}\n`;
  js.sc_repeat = (b, g) =>
    `for (let i = 0; i < ${g.valueToCode(b, 'TIMES', JsOrder.NONE) || '10'}; i++) {\n${g.statementToCode(b, 'DO')}}\n`;
  js.sc_repeat_until = (b, g) =>
    `while (!(${g.valueToCode(b, 'COND', JsOrder.NONE) || 'true'})) {\n${g.statementToCode(b, 'DO')}}\n`;
  js.sc_wait = (b, g) => `await wait(${g.valueToCode(b, 'SECS', JsOrder.NONE) || '1'});\n`;
  js.sc_if_then = (b, g) =>
    `if (${g.valueToCode(b, 'COND', JsOrder.NONE) || 'false'}) {\n${g.statementToCode(b, 'DO')}}\n`;
  js.sc_if_else = (b, g) =>
    `if (${g.valueToCode(b, 'COND', JsOrder.NONE) || 'false'}) {\n${g.statementToCode(b, 'DO')}} else {\n${g.statementToCode(b, 'ELSE')}}\n`;
  js.sc_touching = (b) => [`sprite.touching('${b.getFieldValue('TARGET')}')`, JsOrder.FUNCTION_CALL];
  js.sc_text = (b) => [JSON.stringify(b.getFieldValue('TEXT') ?? ''), JsOrder.ATOMIC];
  js.sc_and = (b, g) => [
    `${g.valueToCode(b, 'A', JsOrder.LOGICAL_AND) || 'false'} && ${g.valueToCode(b, 'B', JsOrder.LOGICAL_AND) || 'false'}`,
    JsOrder.LOGICAL_AND,
  ];
  js.sc_or = (b, g) => [
    `${g.valueToCode(b, 'A', JsOrder.LOGICAL_OR) || 'false'} || ${g.valueToCode(b, 'B', JsOrder.LOGICAL_OR) || 'false'}`,
    JsOrder.LOGICAL_OR,
  ];
  js.sc_not = (b, g) => [`!(${g.valueToCode(b, 'COND', JsOrder.LOGICAL_NOT) || 'false'})`, JsOrder.LOGICAL_NOT];
  js.sc_round = (b, g) => [`Math.round(${g.valueToCode(b, 'NUM', JsOrder.NONE) || '0'})`, JsOrder.FUNCTION_CALL];
  js.sc_pick_random = (b, g) => [
    `randomInt(${g.valueToCode(b, 'FROM', JsOrder.NONE) || '1'}, ${g.valueToCode(b, 'TO', JsOrder.NONE) || '10'})`,
    JsOrder.FUNCTION_CALL,
  ];
  js.sc_math_op = (b, g) => {
    const op = b.getFieldValue('OP') === 'mod' ? '%' : b.getFieldValue('OP');
    const a = g.valueToCode(b, 'A', JsOrder.MULTIPLICATION) || '0';
    const bVal = g.valueToCode(b, 'B', JsOrder.MULTIPLICATION) || '0';
    return [`${a} ${op} ${bVal}`, JsOrder.MULTIPLICATION];
  };
  js.sc_compare = (b, g) => {
    const op = b.getFieldValue('OP') === '=' ? '===' : b.getFieldValue('OP');
    const a = g.valueToCode(b, 'A', JsOrder.RELATIONAL) || '0';
    const bVal = g.valueToCode(b, 'B', JsOrder.RELATIONAL) || '0';
    return [`${a} ${op} ${bVal}`, JsOrder.RELATIONAL];
  };
  js.sc_floor = (b, g) => [`Math.floor(${g.valueToCode(b, 'NUM', JsOrder.NONE) || '0'})`, JsOrder.FUNCTION_CALL];
  js.sc_join = (b, g) => [
    `String(${g.valueToCode(b, 'A', JsOrder.NONE) || "''"}) + String(${g.valueToCode(b, 'B', JsOrder.NONE) || "''"})`,
    JsOrder.ADDITION,
  ];
  js.sc_set_var = (b, g) => `${b.getFieldValue('VAR')} = ${g.valueToCode(b, 'VAL', JsOrder.NONE) || '0'};\n`;
  js.sc_change_var = (b, g) => `${b.getFieldValue('VAR')} += ${g.valueToCode(b, 'VAL', JsOrder.NONE) || '1'};\n`;
  js.sc_get_var = (b) => [b.getFieldValue('VAR'), JsOrder.ATOMIC];
  js.sc_myblock_def = (b) => `function ${b.getFieldValue('NAME').replace(/\s+/g, '_')}() {\n  // definisi prosedur\n}\n`;
  js.sc_myblock_call = (b) => `${b.getFieldValue('NAME').replace(/\s+/g, '_')}();\n`;
}

// Helper pembuat blok JSON ringkas & bebas kesalahan sintaks
const num = (v) => ({ block: { type: 'math_number', fields: { NUM: Number(v) } } });
const txt = (v) => ({ block: { type: 'text', fields: { TEXT: String(v) } } });
const scTxt = (v) => ({ block: { type: 'sc_text', fields: { TEXT: String(v) } } });
const vget = (id) => ({ block: { type: 'variables_get', fields: { VAR: { id } } } });
const scVar = (name) => ({ block: { type: 'sc_get_var', fields: { VAR: name } } });

function linkChain(blocks) {
  if (!blocks.length) return null;
  const root = structuredClone(blocks[0]);
  let cur = root;
  for (let i = 1; i < blocks.length; i += 1) {
    const nxt = structuredClone(blocks[i]);
    cur.next = { block: nxt };
    cur = nxt;
  }
  return root;
}

export function buildScratchBasicState(steps = 10, msg = 'Halo!') {
  return {
    blocks: {
      languageVersion: 0,
      blocks: [
        {
          ...linkChain([
            { type: 'sc_when_flag' },
            { type: 'sc_move_steps', inputs: { STEPS: num(steps) } },
            { type: 'sc_say_secs', inputs: { MSG: scTxt(msg), SECS: num(2) } },
          ]),
          x: 16,
          y: 16,
        },
      ],
    },
  };
}

export function buildBlocklyHelloState(msg = 'Halo!') {
  return {
    variables: [{ name: 'pesan', id: 'v_pesan' }],
    blocks: {
      languageVersion: 0,
      blocks: [
        {
          ...linkChain([
            { type: 'variables_set', fields: { VAR: { id: 'v_pesan' } }, inputs: { VALUE: txt(msg) } },
            { type: 'text_print', inputs: { TEXT: vget('v_pesan') } },
          ]),
          x: 16,
          y: 16,
        },
      ],
    },
  };
}

export function buildIfElseState(
  nilai = 80,
  kkm = 75,
  op = 'GTE',
  doText = 'Lulus',
  elseText = 'Belum Lulus'
) {
  return {
    variables: [{ name: 'nilai', id: 'v_nilai' }],
    blocks: {
      languageVersion: 0,
      blocks: [
        {
          ...linkChain([
            { type: 'variables_set', fields: { VAR: { id: 'v_nilai' } }, inputs: { VALUE: num(nilai) } },
            {
              type: 'controls_if',
              extraState: { hasElse: true },
              inputs: {
                IF0: {
                  block: {
                    type: 'logic_compare',
                    fields: { OP: op },
                    inputs: { A: vget('v_nilai'), B: num(kkm) },
                  },
                },
                DO0: { block: { type: 'text_print', inputs: { TEXT: txt(doText) } } },
                ELSE: { block: { type: 'text_print', inputs: { TEXT: txt(elseText) } } },
              },
            },
          ]),
          x: 16,
          y: 16,
        },
      ],
    },
  };
}

export function buildAverageBlocklyState(n1 = 80, n2 = 90, n3 = 85, useTotal = true) {
  const avgExpr = useTotal
    ? {
        type: 'math_arithmetic',
        fields: { OP: 'DIVIDE' },
        inputs: { A: vget('v_tot'), B: num(3) },
      }
    : {
        type: 'math_arithmetic',
        fields: { OP: 'ADD' },
        inputs: {
          A: vget('v_n1'),
          B: {
            type: 'math_arithmetic',
            fields: { OP: 'ADD' },
            inputs: {
              A: vget('v_n2'),
              B: {
                type: 'math_arithmetic',
                fields: { OP: 'DIVIDE' },
                inputs: { A: vget('v_n3'), B: num(3) },
              },
            },
          },
        },
      };

  return {
    variables: [
      { name: 'nilai1', id: 'v_n1' },
      { name: 'nilai2', id: 'v_n2' },
      { name: 'nilai3', id: 'v_n3' },
      { name: 'total', id: 'v_tot' },
      { name: 'rataRata', id: 'v_avg' },
    ],
    blocks: {
      languageVersion: 0,
      blocks: [
        {
          ...linkChain([
            { type: 'variables_set', fields: { VAR: { id: 'v_n1' } }, inputs: { VALUE: num(n1) } },
            { type: 'variables_set', fields: { VAR: { id: 'v_n2' } }, inputs: { VALUE: num(n2) } },
            { type: 'variables_set', fields: { VAR: { id: 'v_n3' } }, inputs: { VALUE: num(n3) } },
            ...(useTotal
              ? [
                  {
                    type: 'variables_set',
                    fields: { VAR: { id: 'v_tot' } },
                    inputs: {
                      VALUE: {
                        block: {
                          type: 'math_arithmetic',
                          fields: { OP: 'ADD' },
                          inputs: {
                            A: vget('v_n1'),
                            B: {
                              block: {
                                type: 'math_arithmetic',
                                fields: { OP: 'ADD' },
                                inputs: { A: vget('v_n2'), B: vget('v_n3') },
                              },
                            },
                          },
                        },
                      },
                    },
                  },
                ]
              : []),
            {
              type: 'variables_set',
              fields: { VAR: { id: 'v_avg' } },
              inputs: { VALUE: { block: avgExpr } },
            },
            { type: 'text_print', inputs: { TEXT: vget('v_avg') } },
          ]),
          x: 16,
          y: 16,
        },
      ],
    },
  };
}

export function buildFuncLuasState(p = 10, l = 5, op = 'MULTIPLY') {
  return {
    variables: [
      { name: 'panjang', id: 'v_panjang' },
      { name: 'lebar', id: 'v_lebar' },
      { name: 'hasil', id: 'v_hasil' },
    ],
    blocks: {
      languageVersion: 0,
      blocks: [
        {
          type: 'procedures_defreturn',
          fields: { NAME: 'hitungLuas' },
          extraState: {
            params: [
              { name: 'panjang', id: 'v_panjang' },
              { name: 'lebar', id: 'v_lebar' },
            ],
          },
          inputs: {
            RETURN: {
              block: {
                type: 'math_arithmetic',
                fields: { OP: op },
                inputs: { A: vget('v_panjang'), B: vget('v_lebar') },
              },
            },
          },
          x: 16,
          y: 16,
        },
        {
          ...linkChain([
            {
              type: 'variables_set',
              fields: { VAR: { id: 'v_hasil' } },
              inputs: {
                VALUE: {
                  block: {
                    type: 'procedures_callreturn',
                    extraState: { name: 'hitungLuas', params: ['panjang', 'lebar'] },
                    inputs: { ARG0: num(p), ARG1: num(l) },
                  },
                },
              },
            },
            { type: 'text_print', inputs: { TEXT: vget('v_hasil') } },
          ]),
          x: 16,
          y: 185,
        },
      ],
    },
  };
}

export function buildGravityScratchState(gravity = 0.55, bounce = 0.8) {
  const gSigned = -Math.abs(Number(gravity) || 0.55);
  const bSigned = -Math.abs(Number(bounce) || 0.8);
  return {
    blocks: {
      languageVersion: 0,
      blocks: [
        {
          ...linkChain([
            { type: 'sc_when_flag' },
            { type: 'sc_set_var', fields: { VAR: 'gravitasi' }, inputs: { VAL: num(gSigned) } },
            { type: 'sc_set_var', fields: { VAR: 'kecepatanY' }, inputs: { VAL: num(0) } },
            { type: 'sc_goto_xy', inputs: { X: num(0), Y: num(120) } },
            {
              type: 'sc_repeat',
              inputs: {
                TIMES: num(100),
                DO: {
                  block: linkChain([
                    { type: 'sc_change_var', fields: { VAR: 'kecepatanY' }, inputs: { VAL: scVar('gravitasi') } },
                    { type: 'sc_change_y', inputs: { VAL: scVar('kecepatanY') } },
                    {
                      type: 'sc_if_then',
                      inputs: {
                        COND: {
                          block: {
                            type: 'sc_compare',
                            fields: { OP: '<' },
                            inputs: { A: { block: { type: 'sc_y_pos' } }, B: num(-110) },
                          },
                        },
                        DO: {
                          block: linkChain([
                            { type: 'sc_set_y', inputs: { Y: num(-110) } },
                            {
                              type: 'sc_set_var',
                              fields: { VAR: 'kecepatanY' },
                              inputs: {
                                VAL: {
                                  block: {
                                    type: 'sc_math_op',
                                    fields: { OP: '*' },
                                    inputs: { A: scVar('kecepatanY'), B: num(bSigned) },
                                  },
                                },
                              },
                            },
                          ]),
                        },
                      },
                    },
                  ]),
                },
              },
            },
          ]),
          x: 16,
          y: 16,
        },
      ],
    },
  };
}

export function buildTempBlocklyState(celsius = 30, ratioNum = 9, ratioDen = 5, sign = 'ADD') {
  return {
    variables: [
      { name: 'C', id: 'v_c' },
      { name: 'F', id: 'v_f' },
    ],
    blocks: {
      languageVersion: 0,
      blocks: [
        {
          ...linkChain([
            { type: 'variables_set', fields: { VAR: { id: 'v_c' } }, inputs: { VALUE: num(celsius) } },
            {
              type: 'variables_set',
              fields: { VAR: { id: 'v_f' } },
              inputs: {
                VALUE: {
                  block: {
                    type: 'math_arithmetic',
                    fields: { OP: sign },
                    inputs: {
                      A: {
                        block: {
                          type: 'math_arithmetic',
                          fields: { OP: 'MULTIPLY' },
                          inputs: {
                            A: vget('v_c'),
                            B: {
                              block: {
                                type: 'math_arithmetic',
                                fields: { OP: 'DIVIDE' },
                                inputs: { A: num(ratioNum), B: num(ratioDen) },
                              },
                            },
                          },
                        },
                      },
                      B: num(32),
                    },
                  },
                },
              },
            },
            { type: 'text_print', inputs: { TEXT: vget('v_f') } },
          ]),
          x: 16,
          y: 16,
        },
      ],
    },
  };
}

export function buildConverterBlocklyState(angka = 13, base = 2, reverseJoin = false) {
  return {
    variables: [
      { name: 'angka', id: 'v_num' },
      { name: 'biner', id: 'v_bin' },
      { name: 'sisa', id: 'v_rem' },
    ],
    blocks: {
      languageVersion: 0,
      blocks: [
        {
          ...linkChain([
            { type: 'variables_set', fields: { VAR: { id: 'v_num' } }, inputs: { VALUE: num(angka) } },
            { type: 'variables_set', fields: { VAR: { id: 'v_bin' } }, inputs: { VALUE: txt('') } },
            {
              type: 'controls_whileUntil',
              fields: { MODE: 'WHILE' },
              inputs: {
                BOOL: {
                  block: {
                    type: 'logic_compare',
                    fields: { OP: 'GT' },
                    inputs: { A: vget('v_num'), B: num(0) },
                  },
                },
                DO: {
                  block: linkChain([
                    {
                      type: 'variables_set',
                      fields: { VAR: { id: 'v_rem' } },
                      inputs: {
                        VALUE: {
                          block: { type: 'math_modulo', inputs: { DIVIDEND: vget('v_num'), DIVISOR: num(base) } },
                        },
                      },
                    },
                    {
                      type: 'variables_set',
                      fields: { VAR: { id: 'v_bin' } },
                      inputs: {
                        VALUE: {
                          block: {
                            type: 'text_join',
                            extraState: { itemCount: 2 },
                            inputs: reverseJoin
                              ? { ADD0: vget('v_bin'), ADD1: vget('v_rem') }
                              : { ADD0: vget('v_rem'), ADD1: vget('v_bin') },
                          },
                        },
                      },
                    },
                    {
                      type: 'variables_set',
                      fields: { VAR: { id: 'v_num' } },
                      inputs: {
                        VALUE: {
                          block: {
                            type: 'math_round',
                            fields: { OP: 'ROUNDDOWN' },
                            inputs: {
                              NUM: {
                                block: {
                                  type: 'math_arithmetic',
                                  fields: { OP: 'DIVIDE' },
                                  inputs: { A: vget('v_num'), B: num(base) },
                                },
                              },
                            },
                          },
                        },
                      },
                    },
                  ]),
                },
              },
            },
            { type: 'text_print', inputs: { TEXT: vget('v_bin') } },
          ]),
          x: 16,
          y: 16,
        },
      ],
    },
  };
}

export function buildConverterScratchState(angka = 13, base = 2) {
  return {
    blocks: {
      languageVersion: 0,
      blocks: [
        {
          ...linkChain([
            { type: 'sc_when_flag' },
            { type: 'sc_set_var', fields: { VAR: 'angka' }, inputs: { VAL: num(angka) } },
            { type: 'sc_set_var', fields: { VAR: 'biner' }, inputs: { VAL: scTxt('') } },
            {
              type: 'sc_repeat_until',
              inputs: {
                COND: {
                  block: {
                    type: 'sc_compare',
                    fields: { OP: '=' },
                    inputs: { A: scVar('angka'), B: num(0) },
                  },
                },
                DO: {
                  block: linkChain([
                    {
                      type: 'sc_set_var',
                      fields: { VAR: 'sisa' },
                      inputs: {
                        VAL: {
                          block: {
                            type: 'sc_math_op',
                            fields: { OP: 'mod' },
                            inputs: { A: scVar('angka'), B: num(base) },
                          },
                        },
                      },
                    },
                    {
                      type: 'sc_set_var',
                      fields: { VAR: 'biner' },
                      inputs: {
                        VAL: { block: { type: 'sc_join', inputs: { A: scVar('sisa'), B: scVar('biner') } } },
                      },
                    },
                    {
                      type: 'sc_set_var',
                      fields: { VAR: 'angka' },
                      inputs: {
                        VAL: {
                          block: {
                            type: 'sc_floor',
                            inputs: {
                              NUM: {
                                block: {
                                  type: 'sc_math_op',
                                  fields: { OP: '/' },
                                  inputs: { A: scVar('angka'), B: num(base) },
                                },
                              },
                            },
                          },
                        },
                      },
                    },
                  ]),
                },
              },
            },
            { type: 'sc_say', inputs: { MSG: scVar('biner') } },
          ]),
          x: 16,
          y: 16,
        },
      ],
    },
  };
}

export const BLOCK_PRESETS = {
  'k1-basic': {
    id: 'k1-basic',
    shortTitle: 'Gerak & Sapa (Scratch)',
    title: 'Program Dasar Scratch (Gerak & Sapa)',
    platform: 'scratch',
    desc: 'Program awal Scratch ketika bendera hijau diklik: bergerak 10 langkah lalu menyapa selama 2 detik.',
    state: buildScratchBasicState(10, 'Halo!'),
  },
  'k1-blockly-hello': {
    id: 'k1-blockly-hello',
    shortTitle: 'Variabel & Print (Blockly)',
    title: 'Program Dasar Google Blockly (Variabel & Print)',
    platform: 'blockly',
    desc: 'Program dasar Google Blockly: menyimpan teks ke variabel "pesan" lalu mencetaknya sekaligus menerjemahkan ke Python/JavaScript.',
    state: buildBlocklyHelloState('Halo!'),
  },
  'k1-minigame': {
    id: 'k1-minigame',
    shortTitle: 'Kejar Bintang (Scratch)',
    title: 'Kerangka Gim Mini "Kejar Bintang" (Scratch Lengkap)',
    platform: 'scratch',
    desc: 'Melengkapi aktivitas kelompok: memakai My Block (Reset Posisi), Events (bendera & panah), Control (forever & repeat until), Variables (skor & waktu), serta Operators (pick random).',
    state: {
      blocks: {
        languageVersion: 0,
        blocks: [
          {
            ...linkChain([
              { type: 'sc_myblock_def', fields: { NAME: 'Reset Posisi' } },
              {
                type: 'sc_goto_xy',
                inputs: {
                  X: { block: { type: 'sc_pick_random', inputs: { FROM: num(-200), TO: num(200) } } },
                  Y: { block: { type: 'sc_pick_random', inputs: { FROM: num(-140), TO: num(140) } } },
                },
              },
            ]),
            x: 16,
            y: 16,
          },
          {
            ...linkChain([
              { type: 'sc_when_flag' },
              { type: 'sc_set_var', fields: { VAR: 'skor' }, inputs: { VAL: num(0) } },
              { type: 'sc_set_var', fields: { VAR: 'waktu' }, inputs: { VAL: num(30) } },
              { type: 'sc_myblock_call', fields: { NAME: 'Reset Posisi' } },
              {
                type: 'sc_forever',
                inputs: {
                  DO: {
                    block: {
                      type: 'sc_if_then',
                      inputs: {
                        COND: { block: { type: 'sc_touching', fields: { TARGET: 'bintang' } } },
                        DO: {
                          block: linkChain([
                            { type: 'sc_change_var', fields: { VAR: 'skor' }, inputs: { VAL: num(1) } },
                            { type: 'sc_play_sound', fields: { SND: 'Pop' } },
                            { type: 'sc_myblock_call', fields: { NAME: 'Reset Posisi' } },
                          ]),
                        },
                      },
                    },
                  },
                },
              },
            ]),
            x: 16,
            y: 150,
          },
          {
            ...linkChain([
              { type: 'sc_when_key', fields: { KEY: 'right arrow' } },
              { type: 'sc_change_x', inputs: { VAL: num(15) } },
            ]),
            x: 420,
            y: 16,
          },
          {
            ...linkChain([
              { type: 'sc_when_flag' },
              {
                type: 'sc_repeat_until',
                inputs: {
                  COND: {
                    block: {
                      type: 'sc_compare',
                      fields: { OP: '=' },
                      inputs: { A: scVar('waktu'), B: num(0) },
                    },
                  },
                  DO: {
                    block: linkChain([
                      { type: 'sc_wait', inputs: { SECS: num(1) } },
                      { type: 'sc_change_var', fields: { VAR: 'waktu' }, inputs: { VAL: num(-1) } },
                    ]),
                  },
                },
              },
              {
                type: 'sc_say',
                inputs: {
                  MSG: { block: { type: 'sc_join', inputs: { A: scTxt('Skor akhir: '), B: scVar('skor') } } },
                },
              },
            ]),
            x: 420,
            y: 150,
          },
        ],
      },
    },
  },
  'k2-blockly-ifelse': {
    id: 'k2-blockly-ifelse',
    shortTitle: 'If–Else (Blockly)',
    title: 'Program Kelulusan Blockly (If–Else)',
    platform: 'blockly',
    desc: 'Blok oranye set nilai = 80, blok kuning if nilai >= 75, blok hijau print "Lulus", dan blok else print "Belum Lulus".',
    state: buildIfElseState(80, 75),
  },
  'k3a-mod-blockly': {
    id: 'k3a-mod-blockly',
    shortTitle: 'Modulus 9 mod 2',
    title: 'Operasi Aritmatika & Modulus (9 mod 2)',
    platform: 'blockly',
    desc: 'Menghitung penjumlahan a + b serta sisa hasil bagi menggunakan operator modulus (remainder).',
    state: {
      variables: [
        { name: 'a', id: 'v_a' },
        { name: 'b', id: 'v_b' },
        { name: 'jumlah', id: 'v_jumlah' },
        { name: 'sisa', id: 'v_sisa' },
      ],
      blocks: {
        languageVersion: 0,
        blocks: [
          {
            ...linkChain([
              { type: 'variables_set', fields: { VAR: { id: 'v_a' } }, inputs: { VALUE: num(15) } },
              { type: 'variables_set', fields: { VAR: { id: 'v_b' } }, inputs: { VALUE: num(7) } },
              {
                type: 'variables_set',
                fields: { VAR: { id: 'v_jumlah' } },
                inputs: {
                  VALUE: {
                    block: {
                      type: 'math_arithmetic',
                      fields: { OP: 'ADD' },
                      inputs: { A: vget('v_a'), B: vget('v_b') },
                    },
                  },
                },
              },
              {
                type: 'variables_set',
                fields: { VAR: { id: 'v_sisa' } },
                inputs: {
                  VALUE: {
                    block: {
                      type: 'math_modulo',
                      inputs: { DIVIDEND: num(9), DIVISOR: num(2) },
                    },
                  },
                },
              },
              { type: 'text_print', inputs: { TEXT: vget('v_sisa') } },
            ]),
            x: 16,
            y: 16,
          },
        ],
      },
    },
  },
  'k3b-average-blockly': {
    id: 'k3b-average-blockly',
    shortTitle: 'Rata-Rata (Blockly)',
    title: 'Program Menghitung Rata-Rata Nilai',
    platform: 'blockly',
    desc: 'Menjumlahkan nilai1 (80), nilai2 (90), nilai3 (85) ke dalam total lalu membagi dengan 3.',
    state: {
      variables: [
        { name: 'nilai1', id: 'v_n1' },
        { name: 'nilai2', id: 'v_n2' },
        { name: 'nilai3', id: 'v_n3' },
        { name: 'total', id: 'v_tot' },
        { name: 'rataRata', id: 'v_avg' },
      ],
      blocks: {
        languageVersion: 0,
        blocks: [
          {
            ...linkChain([
              { type: 'variables_set', fields: { VAR: { id: 'v_n1' } }, inputs: { VALUE: num(80) } },
              { type: 'variables_set', fields: { VAR: { id: 'v_n2' } }, inputs: { VALUE: num(90) } },
              { type: 'variables_set', fields: { VAR: { id: 'v_n3' } }, inputs: { VALUE: num(85) } },
              {
                type: 'variables_set',
                fields: { VAR: { id: 'v_tot' } },
                inputs: {
                  VALUE: {
                    block: {
                      type: 'math_arithmetic',
                      fields: { OP: 'ADD' },
                      inputs: {
                        A: vget('v_n1'),
                        B: {
                          block: {
                            type: 'math_arithmetic',
                            fields: { OP: 'ADD' },
                            inputs: { A: vget('v_n2'), B: vget('v_n3') },
                          },
                        },
                      },
                    },
                  },
                },
              },
              {
                type: 'variables_set',
                fields: { VAR: { id: 'v_avg' } },
                inputs: {
                  VALUE: {
                    block: {
                      type: 'math_arithmetic',
                      fields: { OP: 'DIVIDE' },
                      inputs: { A: vget('v_tot'), B: num(3) },
                    },
                  },
                },
              },
              { type: 'text_print', inputs: { TEXT: vget('v_avg') } },
            ]),
            x: 16,
            y: 16,
          },
        ],
      },
    },
  },
  'k3b-average-scratch': {
    id: 'k3b-average-scratch',
    shortTitle: 'Rata-Rata (Scratch)',
    title: 'Rata-Rata Nilai (Versi Scratch)',
    platform: 'scratch',
    desc: 'Versi Scratch menggunakan blok set variabel dan operator matematika penjumlahan & pembagian.',
    state: {
      blocks: {
        languageVersion: 0,
        blocks: [
          {
            ...linkChain([
              { type: 'sc_when_flag' },
              { type: 'sc_set_var', fields: { VAR: 'nilai1' }, inputs: { VAL: num(80) } },
              { type: 'sc_set_var', fields: { VAR: 'nilai2' }, inputs: { VAL: num(90) } },
              { type: 'sc_set_var', fields: { VAR: 'nilai3' }, inputs: { VAL: num(85) } },
              {
                type: 'sc_set_var',
                fields: { VAR: 'total' },
                inputs: {
                  VAL: {
                    block: {
                      type: 'sc_math_op',
                      fields: { OP: '+' },
                      inputs: {
                        A: scVar('nilai1'),
                        B: {
                          block: {
                            type: 'sc_math_op',
                            fields: { OP: '+' },
                            inputs: { A: scVar('nilai2'), B: scVar('nilai3') },
                          },
                        },
                      },
                    },
                  },
                },
              },
              {
                type: 'sc_set_var',
                fields: { VAR: 'rataRata' },
                inputs: {
                  VAL: {
                    block: {
                      type: 'sc_math_op',
                      fields: { OP: '/' },
                      inputs: { A: scVar('total'), B: num(3) },
                    },
                  },
                },
              },
              { type: 'sc_say', inputs: { MSG: scVar('rataRata') } },
            ]),
            x: 16,
            y: 16,
          },
        ],
      },
    },
  },
  'k4a-func-rect': {
    id: 'k4a-func-rect',
    shortTitle: 'Fungsi Luas (2 Param)',
    title: 'Fungsi Modular: hitungLuas(panjang, lebar)',
    platform: 'blockly',
    desc: 'Mendefinisikan fungsi (dengan nilai return) dua parameter lalu memanggilnya untuk panjang = 10 dan lebar = 5.',
    state: {
      variables: [
        { name: 'panjang', id: 'v_panjang' },
        { name: 'lebar', id: 'v_lebar' },
        { name: 'hasil', id: 'v_hasil' },
      ],
      blocks: {
        languageVersion: 0,
        blocks: [
          {
            type: 'procedures_defreturn',
            fields: { NAME: 'hitungLuas' },
            extraState: {
              params: [
                { name: 'panjang', id: 'v_panjang' },
                { name: 'lebar', id: 'v_lebar' },
              ],
            },
            inputs: {
              RETURN: {
                block: {
                  type: 'math_arithmetic',
                  fields: { OP: 'MULTIPLY' },
                  inputs: {
                    A: vget('v_panjang'),
                    B: vget('v_lebar'),
                  },
                },
              },
            },
            x: 16,
            y: 16,
          },
          {
            ...linkChain([
              {
                type: 'variables_set',
                fields: { VAR: { id: 'v_hasil' } },
                inputs: {
                  VALUE: {
                    block: {
                      type: 'procedures_callreturn',
                      extraState: { name: 'hitungLuas', params: ['panjang', 'lebar'] },
                      inputs: { ARG0: num(10), ARG1: num(5) },
                    },
                  },
                },
              },
              { type: 'text_print', inputs: { TEXT: vget('v_hasil') } },
            ]),
            x: 16,
            y: 185,
          },
        ],
      },
    },
  },
  'k4b-func-square': {
    id: 'k4b-func-square',
    shortTitle: 'Fungsi Persegi (1 Param)',
    title: 'Fungsi Luas Persegi: hitungLuasPersegi(sisi)',
    platform: 'blockly',
    desc: 'Membuat fungsi berparameter sisi dengan blok return untuk menghitung luas persegi (sisi × sisi), argumen 4 → 16.',
    state: {
      variables: [{ name: 'sisi', id: 'v_sisi' }],
      blocks: {
        languageVersion: 0,
        blocks: [
          {
            type: 'procedures_defreturn',
            fields: { NAME: 'hitungLuasPersegi' },
            extraState: {
              params: [{ name: 'sisi', id: 'v_sisi' }],
            },
            inputs: {
              RETURN: {
                block: {
                  type: 'math_arithmetic',
                  fields: { OP: 'MULTIPLY' },
                  inputs: {
                    A: vget('v_sisi'),
                    B: vget('v_sisi'),
                  },
                },
              },
            },
            x: 16,
            y: 16,
          },
          {
            type: 'text_print',
            inputs: {
              TEXT: {
                block: {
                  type: 'procedures_callreturn',
                  extraState: { name: 'hitungLuasPersegi', params: ['sisi'] },
                  inputs: { ARG0: num(4) },
                },
              },
            },
            x: 16,
            y: 185,
          },
        ],
      },
    },
  },
  'k4d-proc-blockly': {
    id: 'k4d-proc-blockly',
    shortTitle: 'Prosedur Blockly (No Return)',
    title: 'Prosedur Blockly: cetakSapaan(nama) Tanpa Return',
    platform: 'blockly',
    desc: 'Prosedur (tanpa return) menjalankan perintah di dalam blok "do". Blok pemanggilnya bertakik atas–bawah, bukan keluaran angka.',
    state: {
      variables: [{ name: 'nama', id: 'v_nama' }],
      blocks: {
        languageVersion: 0,
        blocks: [
          {
            type: 'procedures_defnoreturn',
            fields: { NAME: 'cetakSapaan' },
            extraState: {
              params: [{ name: 'nama', id: 'v_nama' }],
            },
            inputs: {
              STACK: {
                block: {
                  type: 'text_print',
                  inputs: {
                    TEXT: {
                      block: {
                        type: 'text_join',
                        extraState: { itemCount: 2 },
                        inputs: {
                          ADD0: txt('Halo, '),
                          ADD1: vget('v_nama'),
                        },
                      },
                    },
                  },
                },
              },
            },
            x: 16,
            y: 16,
          },
          {
            ...linkChain([
              {
                type: 'procedures_callnoreturn',
                extraState: { name: 'cetakSapaan', params: ['nama'] },
                inputs: { ARG0: txt('Andi') },
              },
              {
                type: 'procedures_callnoreturn',
                extraState: { name: 'cetakSapaan', params: ['nama'] },
                inputs: { ARG0: txt('Budi') },
              },
            ]),
            x: 16,
            y: 185,
          },
        ],
      },
    },
  },
  'k4c-proc-scratch': {
    id: 'k4c-proc-scratch',
    shortTitle: 'Prosedur My Blocks',
    title: 'Prosedur Scratch: My Blocks (Tanpa Return)',
    platform: 'scratch',
    desc: 'Membungkus perintah bergerak dan suara ke dalam My Block agar bisa dipanggil berulang tanpa duplikasi.',
    state: {
      blocks: {
        languageVersion: 0,
        blocks: [
          {
            ...linkChain([
              { type: 'sc_myblock_def', fields: { NAME: 'gerakkanSprite' } },
              { type: 'sc_move_steps', inputs: { STEPS: num(10) } },
              { type: 'sc_play_sound', fields: { SND: 'Pop' } },
            ]),
            x: 16,
            y: 16,
          },
          {
            ...linkChain([
              { type: 'sc_when_flag' },
              {
                type: 'sc_repeat',
                inputs: {
                  TIMES: num(5),
                  DO: { block: { type: 'sc_myblock_call', fields: { NAME: 'gerakkanSprite' } } },
                },
              },
            ]),
            x: 300,
            y: 16,
          },
        ],
      },
    },
  },
  'k5a-gravity-scratch': {
    id: 'k5a-gravity-scratch',
    shortTitle: 'Gravitasi Pantul (Scratch)',
    title: 'Simulasi Sains: Gerak Jatuh & Pantulan Gravitasi',
    platform: 'scratch',
    desc: 'Rekonstruksi blok simulasi gravitasi: kecepatanY berubah oleh gravitasi setiap iterasi dan memantul di lantai.',
    state: buildGravityScratchState(0.55, 0.8),
  },
  'k5b-temp-blockly': {
    id: 'k5b-temp-blockly',
    shortTitle: 'Konversi Suhu (Blockly)',
    title: 'Proyek Sains: Konversi Suhu Celsius ke Fahrenheit',
    platform: 'blockly',
    desc: 'Mengimplementasikan rumus F = (C × 9 ÷ 5) + 32 untuk input C = 30°C (menghasilkan 86°F).',
    state: buildTempBlocklyState(30),
  },
  'k6a-bin-blockly': {
    id: 'k6a-bin-blockly',
    shortTitle: 'Desimal → Biner (Blockly)',
    title: 'Konverter Desimal ke Biner (Blockly Loop)',
    platform: 'blockly',
    desc: 'Pembagian berulang selama angka > 0: ambil sisa (mod 2), tempelkan di depan teks biner, lalu bulatkan ke bawah (angka ÷ 2).',
    state: buildConverterBlocklyState(13, 2),
  },
  'k6a-bin-scratch': {
    id: 'k6a-bin-scratch',
    shortTitle: 'Desimal → Biner (Scratch)',
    title: 'Konverter Desimal ke Biner (Versi Scratch)',
    platform: 'scratch',
    desc: 'Versi Scratch memakai blok repeat until (angka = 0), operator mod 2, join, dan floor of.',
    state: buildConverterScratchState(13, 2),
  },
  'k7-pg13': {
    id: 'k7-pg13',
    title: 'Blok Uji Syarat Ketat (> 75)',
    platform: 'blockly',
    desc: 'Menguji perbedaan operator ">" vs ">=" saat nilai tepat 75.',
    state: {
      variables: [{ name: 'nilai', id: 'v_nilai' }],
      blocks: {
        languageVersion: 0,
        blocks: [
          {
            ...linkChain([
              { type: 'variables_set', fields: { VAR: { id: 'v_nilai' } }, inputs: { VALUE: num(75) } },
              {
                type: 'controls_if',
                extraState: { hasElse: true },
                inputs: {
                  IF0: {
                    block: {
                      type: 'logic_compare',
                      fields: { OP: 'GT' },
                      inputs: { A: vget('v_nilai'), B: num(75) },
                    },
                  },
                  DO0: { block: { type: 'text_print', inputs: { TEXT: txt('Lulus') } } },
                  ELSE: { block: { type: 'text_print', inputs: { TEXT: txt('Remidi') } } },
                },
              },
            ]),
            x: 16,
            y: 16,
          },
        ],
      },
    },
  },
  'k7-pg14': {
    id: 'k7-pg14',
    title: 'Blok Akumulator Perulangan (Total 1..3)',
    platform: 'blockly',
    desc: 'Menjumlahkan i dari 1 sampai 3 ke dalam variabel Total.',
    state: {
      variables: [
        { name: 'Total', id: 'v_tot' },
        { name: 'i', id: 'v_i' },
      ],
      blocks: {
        languageVersion: 0,
        blocks: [
          {
            ...linkChain([
              { type: 'variables_set', fields: { VAR: { id: 'v_tot' } }, inputs: { VALUE: num(0) } },
              {
                type: 'controls_for',
                fields: { VAR: { id: 'v_i' } },
                inputs: {
                  FROM: num(1),
                  TO: num(3),
                  BY: num(1),
                  DO: {
                    block: {
                      type: 'variables_set',
                      fields: { VAR: { id: 'v_tot' } },
                      inputs: {
                        VALUE: {
                          block: {
                            type: 'math_arithmetic',
                            fields: { OP: 'ADD' },
                            inputs: { A: vget('v_tot'), B: vget('v_i') },
                          },
                        },
                      },
                    },
                  },
                },
              },
              { type: 'text_print', inputs: { TEXT: vget('v_tot') } },
            ]),
            x: 16,
            y: 16,
          },
        ],
      },
    },
  },
  'k7-pgk2': {
    id: 'k7-pgk2',
    title: 'Blok Scratch: Sentuh Bintang (+5 Skor & Pindah Acak)',
    platform: 'scratch',
    desc: 'Skrip interaktif Scratch saat sprite menyentuh bintang.',
    state: {
      blocks: {
        languageVersion: 0,
        blocks: [
          {
            ...linkChain([
              { type: 'sc_when_flag' },
              { type: 'sc_set_var', fields: { VAR: 'skor' }, inputs: { VAL: num(0) } },
              {
                type: 'sc_forever',
                inputs: {
                  DO: {
                    block: {
                      type: 'sc_if_then',
                      inputs: {
                        COND: { block: { type: 'sc_touching', fields: { TARGET: 'bintang' } } },
                        DO: {
                          block: linkChain([
                            { type: 'sc_change_var', fields: { VAR: 'skor' }, inputs: { VAL: num(5) } },
                            {
                              type: 'sc_goto_xy',
                              inputs: {
                                X: { block: { type: 'sc_pick_random', inputs: { FROM: num(-200), TO: num(200) } } },
                                Y: { block: { type: 'sc_pick_random', inputs: { FROM: num(-150), TO: num(150) } } },
                              },
                            },
                          ]),
                        },
                      },
                    },
                  },
                },
              },
            ]),
            x: 16,
            y: 16,
          },
        ],
      },
    },
  },
  'bug-a-gt75': {
    id: 'bug-a-gt75',
    shortTitle: 'Uji Bug: Batas > vs >=',
    title: 'Detektif Bug: Batas KKM (> 75 vs >= 75)',
    platform: 'blockly',
    desc: 'Program ini gagal meluluskan nilai tepat 75 karena memakai operator ">". Ubah simbol ">" pada blok kuning menjadi "≥" (>=).',
    state: {
      variables: [{ name: 'nilai', id: 'v_nilai' }],
      blocks: {
        languageVersion: 0,
        blocks: [
          {
            ...linkChain([
              { type: 'variables_set', fields: { VAR: { id: 'v_nilai' } }, inputs: { VALUE: num(75) } },
              {
                type: 'controls_if',
                extraState: { hasElse: true },
                inputs: {
                  IF0: {
                    block: {
                      type: 'logic_compare',
                      fields: { OP: 'GT' },
                      inputs: { A: vget('v_nilai'), B: num(75) },
                    },
                  },
                  DO0: { block: { type: 'text_print', inputs: { TEXT: txt('Lulus') } } },
                  ELSE: { block: { type: 'text_print', inputs: { TEXT: txt('Belum Lulus') } } },
                },
              },
            ]),
            x: 16,
            y: 16,
          },
        ],
      },
    },
  },
  'bug-b-avg-order': {
    id: 'bug-b-avg-order',
    shortTitle: 'Uji Bug: Prioritas Rata-Rata',
    title: 'Detektif Bug: Rata-Rata Nilai (80 + 90 + 85 ÷ 3)',
    platform: 'blockly',
    desc: 'Karena ÷ dihitung dulu sebelum +, hasilnya jadi 198.33! Blok "total" dan pecahan siap pakai "(total ÷ 3)" sudah tersedia — cukup seret "(total ÷ 3)" menggantikan perhitungan salah pada "rataRata".',
    state: {
      variables: [
        { name: 'nilai1', id: 'v_n1' },
        { name: 'nilai2', id: 'v_n2' },
        { name: 'nilai3', id: 'v_n3' },
        { name: 'total', id: 'v_tot' },
        { name: 'rataRata', id: 'v_avg' },
      ],
      blocks: {
        languageVersion: 0,
        blocks: [
          {
            ...linkChain([
              { type: 'variables_set', fields: { VAR: { id: 'v_n1' } }, inputs: { VALUE: num(80) } },
              { type: 'variables_set', fields: { VAR: { id: 'v_n2' } }, inputs: { VALUE: num(90) } },
              { type: 'variables_set', fields: { VAR: { id: 'v_n3' } }, inputs: { VALUE: num(85) } },
              {
                type: 'variables_set',
                fields: { VAR: { id: 'v_tot' } },
                inputs: {
                  VALUE: {
                    block: {
                      type: 'math_arithmetic',
                      fields: { OP: 'ADD' },
                      inputs: {
                        A: vget('v_n1'),
                        B: {
                          block: {
                            type: 'math_arithmetic',
                            fields: { OP: 'ADD' },
                            inputs: { A: vget('v_n2'), B: vget('v_n3') },
                          },
                        },
                      },
                    },
                  },
                },
              },
              {
                type: 'variables_set',
                fields: { VAR: { id: 'v_avg' } },
                inputs: {
                  VALUE: {
                    block: {
                      type: 'math_arithmetic',
                      fields: { OP: 'ADD' },
                      inputs: {
                        A: vget('v_n1'),
                        B: {
                          block: {
                            type: 'math_arithmetic',
                            fields: { OP: 'ADD' },
                            inputs: {
                              A: vget('v_n2'),
                              B: {
                                block: {
                                  type: 'math_arithmetic',
                                  fields: { OP: 'DIVIDE' },
                                  inputs: { A: vget('v_n3'), B: num(3) },
                                },
                              },
                            },
                          },
                        },
                      },
                    },
                  },
                },
              },
              { type: 'text_print', inputs: { TEXT: vget('v_avg') } },
            ]),
            x: 16,
            y: 16,
          },
          {
            type: 'math_arithmetic',
            fields: { OP: 'DIVIDE' },
            inputs: { A: vget('v_tot'), B: num(3) },
            x: 16,
            y: 255,
          },
        ],
      },
    },
  },
  'bug-c-func-op': {
    id: 'bug-c-func-op',
    shortTitle: 'Uji Bug: Operator Fungsi',
    title: 'Detektif Bug: Operator Fungsi hitungLuas(panjang, lebar)',
    platform: 'blockly',
    desc: 'Definisi fungsi ini keliru memakai "+" alih-alih "×". Ubah simbol "+" di dalam blok return fungsi menjadi "×" agar semua ukuran benar.',
    state: {
      variables: [
        { name: 'panjang', id: 'v_panjang' },
        { name: 'lebar', id: 'v_lebar' },
        { name: 'hasil', id: 'v_hasil' },
      ],
      blocks: {
        languageVersion: 0,
        blocks: [
          {
            type: 'procedures_defreturn',
            fields: { NAME: 'hitungLuas' },
            extraState: {
              params: [
                { name: 'panjang', id: 'v_panjang' },
                { name: 'lebar', id: 'v_lebar' },
              ],
            },
            inputs: {
              RETURN: {
                block: {
                  type: 'math_arithmetic',
                  fields: { OP: 'ADD' },
                  inputs: {
                    A: vget('v_panjang'),
                    B: vget('v_lebar'),
                  },
                },
              },
            },
            x: 16,
            y: 16,
          },
          {
            ...linkChain([
              {
                type: 'variables_set',
                fields: { VAR: { id: 'v_hasil' } },
                inputs: {
                  VALUE: {
                    block: {
                      type: 'procedures_callreturn',
                      extraState: { name: 'hitungLuas', params: ['panjang', 'lebar'] },
                      inputs: { ARG0: num(10), ARG1: num(5) },
                    },
                  },
                },
              },
              { type: 'text_print', inputs: { TEXT: vget('v_hasil') } },
            ]),
            x: 16,
            y: 185,
          },
        ],
      },
    },
  },
  'bug-d-temp-ratio': {
    id: 'bug-d-temp-ratio',
    shortTitle: 'Uji Bug: Rasio Suhu C→F',
    title: 'Detektif Bug: Rasio Terbalik (5 ÷ 9 vs 9 ÷ 5)',
    platform: 'blockly',
    desc: 'Konversi Celsius ke Fahrenheit ini keliru memakai rasio 5 ÷ 9 (milik F → C). Tukar angka 5 dan 9 pada pecahan pengali menjadi 9 ÷ 5.',
    state: {
      variables: [
        { name: 'C', id: 'v_c' },
        { name: 'F', id: 'v_f' },
      ],
      blocks: {
        languageVersion: 0,
        blocks: [
          {
            ...linkChain([
              { type: 'variables_set', fields: { VAR: { id: 'v_c' } }, inputs: { VALUE: num(30) } },
              {
                type: 'variables_set',
                fields: { VAR: { id: 'v_f' } },
                inputs: {
                  VALUE: {
                    block: {
                      type: 'math_arithmetic',
                      fields: { OP: 'ADD' },
                      inputs: {
                        A: {
                          block: {
                            type: 'math_arithmetic',
                            fields: { OP: 'MULTIPLY' },
                            inputs: {
                              A: vget('v_c'),
                              B: {
                                block: {
                                  type: 'math_arithmetic',
                                  fields: { OP: 'DIVIDE' },
                                  inputs: { A: num(5), B: num(9) },
                                },
                              },
                            },
                          },
                        },
                        B: num(32),
                      },
                    },
                  },
                },
              },
              { type: 'text_print', inputs: { TEXT: vget('v_f') } },
            ]),
            x: 16,
            y: 16,
          },
        ],
      },
    },
  },
  'bug-e-bin-reverse': {
    id: 'bug-e-bin-reverse',
    shortTitle: 'Uji Bug: Urutan Bit Terbalik',
    title: 'Detektif Bug: Urutan Penggabungan Digit Biner',
    platform: 'blockly',
    desc: 'Blok join menyambung "biner" + "sisa" sehingga digit 13 tercetak terbalik ("1011"). Tukar kedua variabel di blok join menjadi "sisa" + "biner".',
    state: {
      variables: [
        { name: 'angka', id: 'v_num' },
        { name: 'biner', id: 'v_bin' },
        { name: 'sisa', id: 'v_rem' },
      ],
      blocks: {
        languageVersion: 0,
        blocks: [
          {
            ...linkChain([
              { type: 'variables_set', fields: { VAR: { id: 'v_num' } }, inputs: { VALUE: num(13) } },
              { type: 'variables_set', fields: { VAR: { id: 'v_bin' } }, inputs: { VALUE: txt('') } },
              {
                type: 'controls_whileUntil',
                fields: { MODE: 'WHILE' },
                inputs: {
                  BOOL: {
                    block: {
                      type: 'logic_compare',
                      fields: { OP: 'GT' },
                      inputs: { A: vget('v_num'), B: num(0) },
                    },
                  },
                  DO: {
                    block: linkChain([
                      {
                        type: 'variables_set',
                        fields: { VAR: { id: 'v_rem' } },
                        inputs: {
                          VALUE: {
                            block: { type: 'math_modulo', inputs: { DIVIDEND: vget('v_num'), DIVISOR: num(2) } },
                          },
                        },
                      },
                      {
                        type: 'variables_set',
                        fields: { VAR: { id: 'v_bin' } },
                        inputs: {
                          VALUE: {
                            block: {
                              type: 'text_join',
                              extraState: { itemCount: 2 },
                              inputs: { ADD0: vget('v_bin'), ADD1: vget('v_rem') },
                            },
                          },
                        },
                      },
                      {
                        type: 'variables_set',
                        fields: { VAR: { id: 'v_num' } },
                        inputs: {
                          VALUE: {
                            block: {
                              type: 'math_round',
                              fields: { OP: 'ROUNDDOWN' },
                              inputs: {
                                NUM: {
                                  block: {
                                    type: 'math_arithmetic',
                                    fields: { OP: 'DIVIDE' },
                                    inputs: { A: vget('v_num'), B: num(2) },
                                  },
                                },
                              },
                            },
                          },
                        },
                      },
                    ]),
                  },
                },
              },
              { type: 'text_print', inputs: { TEXT: vget('v_bin') } },
            ]),
            x: 16,
            y: 16,
          },
        ],
      },
    },
  },
};

export function buildModBlocklyState(dividend = 17, divisor = 5) {
  return {
    variables: [
      { name: 'pemain', id: 'v_pemain' },
      { name: 'ukuranTim', id: 'v_tim' },
      { name: 'sisa', id: 'v_sisa' },
    ],
    blocks: {
      languageVersion: 0,
      blocks: [
        {
          ...linkChain([
            { type: 'variables_set', fields: { VAR: { id: 'v_pemain' } }, inputs: { VALUE: num(dividend) } },
            { type: 'variables_set', fields: { VAR: { id: 'v_tim' } }, inputs: { VALUE: num(divisor) } },
            {
              type: 'variables_set',
              fields: { VAR: { id: 'v_sisa' } },
              inputs: {
                VALUE: {
                  block: { type: 'math_modulo', inputs: { DIVIDEND: vget('v_pemain'), DIVISOR: vget('v_tim') } },
                },
              },
            },
            { type: 'text_print', inputs: { TEXT: vget('v_sisa') } },
          ]),
          x: 16,
          y: 16,
        },
      ],
    },
  };
}

export function buildProcBlocklyState(name1 = 'Andi', name2 = 'Budi') {
  return {
    variables: [{ name: 'nama', id: 'v_nama' }],
    blocks: {
      languageVersion: 0,
      blocks: [
        {
          type: 'procedures_defnoreturn',
          fields: { NAME: 'cetakSapaan' },
          extraState: { params: [{ name: 'nama', id: 'v_nama' }] },
          inputs: {
            STACK: {
              block: {
                type: 'text_print',
                inputs: {
                  TEXT: {
                    block: {
                      type: 'text_join',
                      extraState: { itemCount: 2 },
                      inputs: { ADD0: txt('Halo, '), ADD1: vget('v_nama') },
                    },
                  },
                },
              },
            },
          },
          x: 16,
          y: 16,
        },
        {
          ...linkChain([
            {
              type: 'procedures_callnoreturn',
              extraState: { name: 'cetakSapaan', params: ['nama'] },
              inputs: { ARG0: txt(name1) },
            },
            {
              type: 'procedures_callnoreturn',
              extraState: { name: 'cetakSapaan', params: ['nama'] },
              inputs: { ARG0: txt(name2) },
            },
          ]),
          x: 16,
          y: 185,
        },
      ],
    },
  };
}
