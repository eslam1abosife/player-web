export function notSelectChildTamkin(elements) {
  if (elements instanceof Element) {
    return elements.closest('.tamkin-widget') ? null : elements;
  } else {
    return Array.from(elements).filter(el => !el.closest('.tamkin-widget'));
  } 
}
