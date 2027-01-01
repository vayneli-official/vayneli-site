"use strict";
for (const details of document.querySelectorAll(".release-preview")) {
  details.addEventListener("toggle", () => {
    const slot = details.querySelector(".preview-slot");
    if (details.open && !slot.querySelector("iframe")) {
      const frame = document.createElement("iframe");
      frame.src = details.dataset.player;
      frame.title = details.dataset.title + " – " + (window.VAYNELI_I18N?.translate("Spotify preview") ?? "Spotify preview");
      frame.width = "100%";
      frame.height = "152";
      frame.allow = "autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture";
      frame.allowFullscreen = true;
      frame.loading = "lazy";
      frame.referrerPolicy = "strict-origin-when-cross-origin";
      slot.prepend(frame);
    } else if (!details.open) {
      // Removing the player also stops playback when the preview is closed.
      slot.querySelector("iframe")?.remove();
    }
  });
}

document.addEventListener("vayneli:languagechange", () => {
  for (const details of document.querySelectorAll(".release-preview")) {
    const frame = details.querySelector("iframe");
    if (frame) frame.title = details.dataset.title + " – " + (window.VAYNELI_I18N?.translate("Spotify preview") ?? "Spotify preview");
  }
});
