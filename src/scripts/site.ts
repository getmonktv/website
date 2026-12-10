// The site's only behaviour: things rise into view, the logo's moods can be tried, the footer's monk wakes when the
// visitor reaches him, and the tour videos play once in view, with a ring while they load. The hero's launch is CSS.

const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Runs `then` the first time `el` comes into view. */
const once = (el: Element, then: () => void, rootMargin = '0px') => {
  const observer = new IntersectionObserver(([entry]) => {
    if (!entry!.isIntersecting) return;
    observer.disconnect();
    then();
  }, { rootMargin });
  observer.observe(el);
};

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
    once(stage, () => {
      if (toured) return;
      toured = true;
      const step = (i: number) => {
        show(i);
        if (i < buttons.length - 1) timer = window.setTimeout(() => step(i + 1), 1200);
      };
      timer = window.setTimeout(() => step(1), 600);
    });
}

const footMonk = document.querySelector<SVGElement>('.foot-monk');
if (footMonk) once(footMonk, () => setTimeout(() => (footMonk.dataset.mood = 'awake'), 400), '0px 0px -40px 0px');

// The ring means loading and nothing else: it goes once a video plays or fails, or cannot start by itself (autoplay
// held back by the system, as in Low Power Mode), and at once with reduced motion, where the tours wait for Play.
document.querySelectorAll<HTMLVideoElement>('.tour video').forEach((video) => {
  const done = () => video.parentElement!.querySelector('.loading')?.remove();
  if (reduced) return done();
  video.addEventListener('error', done);
  once(video, () => video.play().then(done, done));
});
