export const emit = (name, detail = null) => {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent(name, { detail }));
}

export const on = (name, handler) => {
  if (typeof window === 'undefined') return;
  window.addEventListener(name, handler);
}

export const off = (name, handler) => {
  if (typeof window === 'undefined') return;
  window.removeEventListener(name, handler);
}
