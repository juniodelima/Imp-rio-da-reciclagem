const EDITABLE_SELECTOR = 'input, textarea, select, [contenteditable="true"]';

const isEditableTarget = (target: EventTarget | null): boolean =>
  target instanceof Element && target.closest(EDITABLE_SELECTOR) !== null;

// Ctrl/Cmd + Copiar, Selecionar tudo, Recortar, Salvar, Imprimir, Ver código-fonte
const BLOCKED = new Set(["c", "a", "x", "s", "p", "u"]);

let initialized = false;

export const initContentProtection = () => {
  if (initialized) return;
  initialized = true;
  const block = (e: Event) => {
    if (!isEditableTarget(e.target)) e.preventDefault();
  };
  ["contextmenu", "copy", "cut", "selectstart", "dragstart"].forEach((ev) => document.addEventListener(ev, block));
  document.addEventListener("keydown", (e) => {
    if (isEditableTarget(e.target)) return;
    if ((e.ctrlKey || e.metaKey) && BLOCKED.has(e.key.toLowerCase())) e.preventDefault();
  });
};
