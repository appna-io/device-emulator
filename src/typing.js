const KEY_CODES = { Backspace: 8, Enter: 13 };
const CARET_MARGIN = 16;

function getCaretElement(field) {
  const { focusNode } = field.ownerDocument.getSelection();
  if (!field.isContentEditable || !field.contains(focusNode)) return field;
  return focusNode.nodeType === Node.TEXT_NODE ? focusNode.parentElement : focusNode;
}

export function revealCaret(field) {
  const view = field.ownerDocument.defaultView;
  const viewport = view.frameElement.parentElement;
  const { top, bottom } = getCaretElement(field).getBoundingClientRect();
  const lowest = bottom + CARET_MARGIN - viewport.clientHeight;
  const target = Math.min(Math.max(viewport.scrollTop, lowest), top - CARET_MARGIN);
  viewport.scrollTop = target;
  view.scrollBy({ top: target - viewport.scrollTop, behavior: 'instant' });
}

function scrollFieldToEnd(field) {
  if (!field.value || ![null, field.value.length].includes(field.selectionEnd)) return;
  field.scrollLeft = field.scrollWidth;
  field.scrollTop = field.scrollHeight;
}

function sendKey(field, key, applyDefault) {
  const page = field.ownerDocument;
  const { KeyboardEvent } = page.defaultView;
  const options = { key, keyCode: KEY_CODES[key], bubbles: true, cancelable: true };
  field.focus({ preventScroll: true });
  if (field.dispatchEvent(new KeyboardEvent('keydown', options))) applyDefault();
  page.activeElement.dispatchEvent(new KeyboardEvent('keyup', options));
}

function edit(field, command, inputType, data = null) {
  const page = field.ownerDocument;
  const { InputEvent } = page.defaultView;
  const options = { inputType, data, bubbles: true, cancelable: true };
  if (!field.dispatchEvent(new InputEvent('beforeinput', options))) return;
  page.execCommand(command, false, data);
  scrollFieldToEnd(field);
  revealCaret(field);
}

function submitForm(form) {
  if (!form) return;
  const submitter = Array.from(form.elements).find(({ type }) => type === 'submit');
  if (submitter) submitter.click();
  else form.requestSubmit();
}

export function typeText(field, text) {
  sendKey(field, text, () => edit(field, 'insertText', 'insertText', text));
}

export function deleteText(field) {
  sendKey(field, 'Backspace', () => edit(field, 'delete', 'deleteContentBackward'));
}

export function pressEnter(field) {
  sendKey(field, 'Enter', () => {
    if (field.isContentEditable) edit(field, 'insertParagraph', 'insertParagraph');
    else if (field.type === 'textarea') edit(field, 'insertText', 'insertLineBreak', '\n');
    else submitForm(field.form);
  });
}
