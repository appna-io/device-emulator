export function listen(target, types, handler, capture = false) {
  types.forEach((type) => target.addEventListener(type, handler, capture));
  return () => types.forEach((type) => target.removeEventListener(type, handler, capture));
}
