'use strict';
(() => {
  const hero = document.querySelector('.hero');
  const button = document.querySelector('.motion-control');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  if (hero && button) {
    let paused = false;
    function updateMotion() {
      document.documentElement.classList.toggle('motion-ready', !reduce.matches);
      button.hidden = reduce.matches;
      hero.classList.toggle('motion-paused', paused || reduce.matches);
      button.setAttribute('aria-pressed', String(paused));
      const sourceLabel = paused ? 'Resume background motion' : 'Pause background motion';
      const label = window.VAYNELI_I18N?.translate(sourceLabel) ?? sourceLabel;
      button.setAttribute('aria-label', label);
      button.title = label;
    }
    button.addEventListener('click', () => { paused = !paused; updateMotion(); });
    reduce.addEventListener('change', updateMotion);
    updateMotion();
    document.addEventListener('vayneli:languagechange', updateMotion);
    if ('IntersectionObserver' in window) new IntersectionObserver(([entry]) => {
      hero.classList.toggle('hero-outside', !entry.isIntersecting);
    }).observe(hero);
  }
  if ('IntersectionObserver' in window && !reduce.matches) {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) {
        entry.target.classList.add('motion-reveal'); observer.unobserve(entry.target);
      }
    }, {threshold: .10});
    document.querySelectorAll('.teaser-feature, .about-inner, .contact').forEach(el => observer.observe(el));
  }
  // Playback indicator only. It displays the playback state, not measured audio frequencies.
  for (const video of document.querySelectorAll('.teaser-video')) {
    const media = video.closest('.teaser-media');
    if (!media) continue;
    const meter = document.createElement('span');
    meter.className = 'playing-meter'; meter.setAttribute('aria-hidden', 'true');
    for (let i=0;i<4;i++) meter.append(document.createElement('i'));
    media.append(meter);
    const set = state => media.classList.toggle('is-playing', state);
    video.addEventListener('playing', () => set(true));
    for (const event of ['pause','ended','waiting','error','emptied']) video.addEventListener(event, () => set(false));
  }
  // Day-level release countdown, derived from official teaser dates. Avoid claiming a platform's exact release time.
  const heading = document.querySelector('#teaser-title');
  if (!heading) return;
  const items = [...document.querySelectorAll('.teaser-feature')].flatMap(card => {
    const date = card.querySelector('time[datetime]')?.getAttribute('datetime');
    const title = card.querySelector('h3')?.childNodes[0]?.textContent?.trim();
    return date && /^\d{4}-\d{2}-\d{2}$/.test(date) && title ? [{date,title}] : [];
  });
  const next = document.createElement('p'); next.className = 'next-release';
  function refresh() {
    const now = new Date();
    const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
    const future = items.map(item => ({...item,days:Math.round((Date.parse(item.date)-today)/86400000)})).filter(item => item.days > 0).sort((a,b) => a.days-b.days)[0];
    next.replaceChildren();
    if (!future) { next.remove(); return; }
    const title = document.createElement('strong'); title.textContent = future.title;
    const [prefix,suffix] = window.VAYNELI_I18N?.nextReleaseParts(future.days) ?? ['Next release · ',` · in ${future.days} ${future.days === 1 ? 'day' : 'days'}`];
    next.append(prefix,title,suffix);
    if (!next.isConnected) heading.after(next);
  }
  refresh(); document.addEventListener('vayneli:languagechange', refresh); window.setInterval(refresh, 60_000);
})();
