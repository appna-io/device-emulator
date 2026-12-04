const LETTER_ROWS = ['q w e r t y u i o p', 'a s d f g h j k l', 'shift z x c v b n m backspace'];
const DIGIT_ROWS = ['1 2 3', '4 5 6', '7 8 9'];

export const KEYBOARD_LAYOUTS = {
  letters: [...LETTER_ROWS, 'numbers space enter'],
  sentences: [...LETTER_ROWS, 'numbers , space . enter'],
  email: [...LETTER_ROWS, 'numbers @ space . enter'],
  url: [...LETTER_ROWS, 'numbers / space . enter'],
  numbers: [
    '1 2 3 4 5 6 7 8 9 0',
    '- / : ; ( ) $ & @ "',
    "symbols . , ? ! ' backspace",
    'letters space enter',
  ],
  symbols: [
    '[ ] { } # % ^ * + =',
    '_ \\ | ~ < > € £ ¥ •',
    "numbers . , ? ! ' backspace",
    'letters space enter',
  ],
  phone: [...DIGIT_ROWS, '+ 0 backspace'],
  decimal: [...DIGIT_ROWS, '. 0 backspace'],
};

export const TEXT_LAYOUTS = { ios: 'letters', android: 'sentences' };

const FIELD_LAYOUTS = {
  email: 'email',
  url: 'url',
  tel: 'phone',
  number: 'decimal',
  numeric: 'decimal',
  decimal: 'decimal',
};

export const FUNCTION_KEYS = {
  shift: { icon: 'shift', span: 1.5 },
  backspace: { icon: 'backspace', span: 1.5, repeats: true },
  symbols: { label: '#+=', span: 1.5 },
  numbers: { label: '123', span: 2 },
  letters: { label: 'ABC', span: 2 },
  space: { label: 'space', span: 5 },
  enter: { span: 2 },
};

export const ENTER_LABELS = { ios: 'return', android: '↵' };

export function getFieldLayout(field, platform) {
  return FIELD_LAYOUTS[field?.inputMode] ?? FIELD_LAYOUTS[field?.type] ?? TEXT_LAYOUTS[platform];
}
