'use strict';
// Opening screen: a tap, click or key press skips it; then it is removed from the page.
(() => {
  const root = document.documentElement;
  const intro = document.querySelector('.intro');
  if (!intro) return;
  const finish = () => { if (!intro.isConnected) return; root.classList.remove('intro-on', 'intro-skip'); intro.remove(); };
  if (!root.classList.contains('intro-on')) { intro.remove(); return; }
  const skip = () => { root.classList.add('intro-skip'); setTimeout(finish, 300); };
  intro.addEventListener('click', skip, {once: true});
  document.addEventListener('keydown', skip, {once: true});
  intro.addEventListener('animationend', event => { if (event.target === intro) finish(); });
  setTimeout(finish, 4000);
})();
