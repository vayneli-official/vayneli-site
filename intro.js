'use strict';
// Opening screen. The logo spins, then its V flies to its place in the page's own logo.
// A tap, click or key press skips it. Afterwards it is removed from the page.
(() => {
  const root = document.documentElement;
  const intro = document.querySelector('.intro');
  if (!intro) return;
  if (!root.classList.contains('intro-on')) { intro.remove(); return; }

  const TAKEOFF = 1850, FLIGHT = 850; // ms; the spin itself is timed in intro.css
  const part = name => intro.querySelector('.intro-' + name);
  const wait = ms => new Promise(resolve => setTimeout(resolve, ms));

  function finish() {
    if (!intro.isConnected) return;
    document.removeEventListener('keydown', skip);
    root.classList.remove('intro-on', 'intro-skip', 'intro-fly', 'intro-air', 'intro-landed');
    intro.remove();
  }
  function skip() { root.classList.add('intro-skip', 'intro-landed'); setTimeout(finish, 300); }
  intro.addEventListener('click', skip, {once: true});
  document.addEventListener('keydown', skip, {once: true});
  intro.addEventListener('animationend', event => { if (event.target === intro) finish(); });
  setTimeout(finish, 9000); // last resort

  // Where the V belongs on this page, in viewport pixels.
  function findTarget() {
    const lockup = document.querySelector('.hero-brand-lockup');
    if (lockup) {
      const box = lockup.getBoundingClientRect();
      // Position of the same V inside the 680 x 144 lockup, measured from the artwork.
      const k = box.width / 680;
      return {lockup, left: box.left + 46 * k, top: box.top + 20 * k, width: 115 * k};
    }
    // No large logo here (MUSIC): the V lands on the first letter of the header name.
    const text = document.querySelector('.site-header .wordmark')?.firstChild;
    if (!text) return null;
    const range = document.createRange();
    range.setStart(text, 0); range.setEnd(text, 1);
    const box = range.getBoundingClientRect();
    const size = parseFloat(getComputedStyle(text.parentElement).fontSize);
    const width = size * .8;
    return {left: box.left + size * .36 - width / 2, top: box.top + box.height / 2 - width * .45, width};
  }

  async function fly() {
    // From here the overlay scrolls with the page, so the V cannot miss its place.
    const top = scrollY;
    root.classList.add('intro-air');
    intro.style.top = top + 'px';
    intro.style.height = innerHeight + 'px';
    const stage = part('stage');
    const from = stage.getBoundingClientRect();
    const to = findTarget();
    const visible = to && to.width > 4 && to.top > -20 && to.top + to.width < innerHeight;
    if (!visible) { // e.g. a link straight to #about: just open the page
      stage.animate([{opacity: 1}, {transform: 'scale(2.6)', opacity: 0}], {duration: 550, easing: 'ease-in', fill: 'forwards'});
      part('bg').animate([{opacity: 1}, {opacity: 0}], {duration: 550, fill: 'forwards'});
      root.classList.add('intro-landed');
      await wait(560);
      return finish();
    }
    const scale = to.width / from.width;
    const dx = to.left + to.width / 2 - (from.left + from.width / 2);
    const dy = to.top + from.height * scale / 2 - (from.top + from.height / 2);
    const at = (x, y, s) => `translate(${x}px,${y}px) scale(${s})`;
    const fill = 'forwards';
    // A short wind-up, then one smooth dive into place.
    stage.animate([
      {transform: at(0, 0, 1), easing: 'cubic-bezier(.3,0,.5,1)'},
      {transform: at(-dx * .05, -dy * .05 - 8, 1.13), offset: .24, easing: 'cubic-bezier(.6,0,.15,1)'},
      {transform: at(dx, dy, scale)}
    ], {duration: FLIGHT, fill});
    part('mark').animate([{transform: 'rotateY(0deg)'}, {transform: 'rotateY(360deg)'}],
      {duration: FLIGHT, easing: 'cubic-bezier(.5,0,.15,1)', fill});
    part('bg').animate([{opacity: 1}, {opacity: 0}], {duration: FLIGHT * .75, delay: FLIGHT * .12, easing: 'ease-in-out', fill});
    part('ring').animate([{opacity: .55, transform: 'rotate(400deg) scale(1)'}, {opacity: 0, transform: 'rotate(460deg) scale(2.1)'}],
      {duration: FLIGHT * .6, easing: 'ease-out', fill});
    await wait(FLIGHT);
    // The large logo may still be downloading: the V waits in place for it, but not for long.
    for (let i = 0; to.lockup && i < 40 && !to.lockup.classList.contains('brand-ready'); i++) await wait(75);
    root.classList.add('intro-landed');
    part('glow').animate([{opacity: 1, transform: 'scale(1.2)'}, {opacity: 1, transform: 'scale(2)', offset: .3}, {opacity: 0, transform: 'scale(2.5)'}],
      {duration: 480, easing: 'ease-out', fill});
    part('mark').animate([{opacity: 1}, {opacity: 0}], {duration: 300, delay: 60, fill});
    await wait(490);
    finish();
  }

  // If the page was slow and the screen is already closing, leave it to the CSS timeline.
  const played = intro.getAnimations?.()[0]?.currentTime;
  if (typeof played !== 'number' || played > TAKEOFF || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  root.classList.add('intro-fly');
  setTimeout(() => { if (intro.isConnected && !root.classList.contains('intro-skip')) fly().catch(finish); }, TAKEOFF - played);
})();
