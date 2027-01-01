"use strict";
const teasers = Array.from(document.querySelectorAll(".teaser-video"));
for (const video of teasers) {
  video.addEventListener("play", () => {
    for (const other of teasers) if (other !== video) other.pause();
  });
}
