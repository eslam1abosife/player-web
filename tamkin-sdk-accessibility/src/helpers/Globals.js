export function notSelectChildTamkin(elements) {
  return Array.from(elements).filter(el => !el.closest('.tamkin-widget'));
}
