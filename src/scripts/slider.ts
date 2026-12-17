const INTERVAL = 4000;

export function initSlider() {
  const slider = document.querySelector<HTMLElement>('[data-slider]')!;
  const slides = [...slider.querySelectorAll('.slide')];
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let current = 0;
  let timer = 0;

  const move = (step: number) => {
    slides[current].classList.remove('active');
    current = (current + step + slides.length) % slides.length;
    slides[current].classList.add('active');
  };

  // Restarted after a click, so the chosen photo stays up for the full interval.
  const start = () => {
    clearInterval(timer);
    timer = window.setInterval(() => {
      if (!reducedMotion.matches) move(1);
    }, INTERVAL);
  };

  slider.querySelectorAll<HTMLButtonElement>('[data-step]').forEach((button) =>
    button.addEventListener('click', () => {
      move(Number(button.dataset.step));
      start();
    }),
  );
  start();
}
