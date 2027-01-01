"use strict";
for (const trigger of document.querySelectorAll("[data-platform-dialog]")) {
  const dialog = document.getElementById(trigger.dataset.platformDialog);
  if (!dialog || typeof dialog.showModal !== "function") continue;
  trigger.addEventListener("click", () => {
    if (!dialog.open) dialog.showModal();
  });
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener("close", () => {
    trigger.focus({ preventScroll: true });
  });
}
