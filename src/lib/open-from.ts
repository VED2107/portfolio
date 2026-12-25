/** Opens a dialog so that it grows out of the thing that was pressed, and shrinks back to it. */
export function openFrom(dialog: HTMLDialogElement, from: HTMLElement) {
  const r = from.getBoundingClientRect();
  dialog.style.setProperty("--dx", `${r.left + r.width / 2 - innerWidth / 2}px`);
  dialog.style.setProperty("--dy", `${r.top + r.height / 2 - innerHeight / 2}px`);
  dialog.style.setProperty("--ds", String(Math.min(0.9, Math.max(0.25, r.width / innerWidth))));
  dialog.showModal();
}
