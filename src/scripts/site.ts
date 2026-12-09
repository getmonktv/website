// The site's only behaviour: things rise into view, the monk blinks only while seen, the logo's moods can be tried,
// the footer's monk wakes when the visitor reaches him, and the tour's ring turns until its video can play.

const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

const seen = (el: Element, onSeen: (seen: boolean) => void, margin = '0px') =>
  new IntersectionObserver(([entry]) => onSeen(entry!.isIntersecting), { rootMargin: margin }).observe(el);

const rise = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('in');
      rise.unobserve(entry.target);
    }
  },
  { rootMargin: '0px 0px -8% 0px' },
);
document.querySelectorAll('.reveal').forEach((el) => rise.observe(el));

const hero = document.querySelector('.launch');
if (hero) seen(hero, (on) => hero.classList.toggle('paused', !on));

const stage = document.querySelector<HTMLElement>('[data-stage]');
if (stage) {
  const monk = stage.querySelector<SVGElement>('.monk')!;
  const buttons = [...stage.querySelectorAll<HTMLButtonElement>('[data-mood-button]')];
  let at = 0;
  let timer = 0;
  const show = (i: number) => {
    at = i;
    monk.dataset.mood = buttons[i]!.dataset.moodButton;
    buttons.forEach((b, j) => b.setAttribute('aria-pressed', String(j === i)));
  };
  const stop = () => clearInterval(timer);
  const play = () => {
    stop();
    timer = window.setInterval(() => show((at + 1) % buttons.length), 2400);
  };
  let chosen = false;
  buttons.forEach((b, i) =>
    b.addEventListener('click', () => {
      chosen = true;
      stop();
      show(i);
    }),
  );
  if (!reduced) {
    let inView = false;
    const update = () => (inView && !chosen && !document.hidden ? play() : stop());
    seen(stage, (on) => ((inView = on), update()));
    document.addEventListener('visibilitychange', update);
  }
}

const footMonk = document.querySelector<SVGElement>('[data-wake]');
if (footMonk)
  seen(
    footMonk,
    (on) => {
      if (on) setTimeout(() => (footMonk.dataset.mood = 'awake'), 400);
    },
    '0px 0px -40px 0px',
  );

document.querySelectorAll<HTMLVideoElement>('.tour video').forEach((video) => {
  const ring = video.parentElement!.querySelector('.loading');
  const done = () => ring?.remove();
  if (reduced) {
    video.removeAttribute('autoplay');
    video.pause();
  }
  // Ready to play, even where the system holds autoplay back (Low Power Mode): the ring means loading, nothing else.
  for (const event of ['canplay', 'playing', 'error']) video.addEventListener(event, done);
  if (video.readyState >= 3 || video.error) done();
});
