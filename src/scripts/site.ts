// The site's only behaviour: things rise into view, the logo's moods can be tried, the footer's monk wakes when the
// visitor reaches him, and a ring turns over a tour video while it is really loading. The hero's launch is CSS.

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

// The moods: shown once by themselves when the stage comes into view (1.2 s each, so it is over within 5 s), then
// only as the visitor picks them. Any touch, click or focus on the stage stops the tour at once.
const stage = document.querySelector<HTMLElement>('[data-stage]');
if (stage) {
  const monk = stage.querySelector<SVGElement>('.monk')!;
  const name = monk.getAttribute('aria-label');
  const buttons = [...stage.querySelectorAll<HTMLButtonElement>('[data-mood-button]')];
  let timer = 0;
  let toured = false;
  const show = (i: number) => {
    const button = buttons[i]!;
    monk.dataset.mood = button.dataset.moodButton;
    monk.setAttribute('aria-label', `${name}: ${button.textContent!.trim()}`);
    buttons.forEach((b, j) => b.setAttribute('aria-pressed', String(j === i)));
  };
  const stop = () => {
    toured = true;
    clearTimeout(timer);
  };
  buttons.forEach((b, i) => b.addEventListener('click', () => (stop(), show(i))));
  for (const event of ['pointerdown', 'focusin']) stage.addEventListener(event, stop);
  show(0);
  if (!reduced)
    seen(stage, (on) => {
      if (!on || toured) return;
      toured = true;
      const step = (i: number) => {
        show(i);
        if (i < buttons.length - 1) timer = window.setTimeout(() => step(i + 1), 1200);
      };
      timer = window.setTimeout(() => step(1), 600);
    });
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

// The ring means loading and nothing else: it goes once the video plays, can play or fails, and at once where it
// will not start by itself (reduced motion, or autoplay held back by the system, as in Low Power Mode).
document.querySelectorAll<HTMLVideoElement>('.tour video').forEach((video) => {
  const ring = video.parentElement!.querySelector('.loading');
  const done = () => ring?.remove();
  if (reduced) {
    video.removeAttribute('autoplay');
    video.pause();
    done();
    return;
  }
  for (const event of ['canplay', 'playing', 'error']) video.addEventListener(event, done);
  if (video.readyState >= 3 || video.error) done();
  else video.play().then(done, done);
});
