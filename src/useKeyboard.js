import { useEffect, useRef, useState } from 'react';
import { listen } from './listen.js';

const TEXT_INPUT_TYPES = ['text', 'search', 'email', 'url', 'tel', 'password', 'number'];

function isTextField(node) {
  if (!node || node.readOnly || node.disabled || node.inputMode === 'none') return false;
  return node.isContentEditable || node.type === 'textarea' || TEXT_INPUT_TYPES.includes(node.type);
}

function findTextField(page) {
  const candidates = page?.querySelectorAll('input, textarea, [contenteditable]') ?? [];
  return Array.from(candidates).find((node) => isTextField(node) && node.checkVisibility());
}

function useFocusedField(page) {
  const [field, setField] = useState(null);

  useEffect(() => {
    if (!page) return undefined;
    const sync = () => {
      const movedToHost = document.hasFocus() && !page.hasFocus();
      setField(!movedToHost && isTextField(page.activeElement) ? page.activeElement : null);
    };
    const observer = new MutationObserver(sync);
    observer.observe(page.body, { childList: true, subtree: true });
    const stopListening = listen(page, ['focusin', 'focusout'], () => setTimeout(sync));
    return () => {
      observer.disconnect();
      stopListening();
      setField(null);
    };
  }, [page]);

  return field;
}

export function useKeyboard(page) {
  const lastFieldRef = useRef(null);
  const [isPinned, setIsPinned] = useState(false);
  const field = useFocusedField(page);
  const isOpen = isPinned || field !== null;

  const hide = () => {
    lastFieldRef.current = field;
    field?.blur();
    setIsPinned(false);
  };

  const show = () => {
    const lastField = lastFieldRef.current;
    const target = page?.contains(lastField) ? lastField : findTextField(page);
    page?.defaultView.focus();
    if (target) target.focus();
    else setIsPinned(true);
  };

  return { field, isOpen, hide, show };
}
