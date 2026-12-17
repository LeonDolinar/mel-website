export function initMenu() {
  const menu = document.querySelector<HTMLElement>('[data-menu]')!;
  const toggle = menu.querySelector<HTMLButtonElement>('.menu-toggle')!;
  const links = [...menu.querySelectorAll<HTMLAnchorElement>('nav a')];
  const sections = links.map((link) => document.querySelector<HTMLElement>(link.hash)!);
  const toTop = document.querySelector('.to-top')!;

  const setOpen = (open: boolean) => {
    menu.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
  };

  toggle.addEventListener('click', () => setOpen(!menu.classList.contains('open')));
  links.forEach((link) => link.addEventListener('click', () => setOpen(false)));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menu.classList.contains('open')) {
      setOpen(false);
      toggle.focus();
    }
  });

  const update = () => {
    menu.classList.toggle('scrolled', scrollY > 50);
    toTop.classList.toggle('visible', scrollY > 300);

    const atBottom = innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
    const current = atBottom
      ? sections.length - 1
      : sections.findLastIndex((section) => section.getBoundingClientRect().top <= innerHeight / 3);
    links.forEach((link, i) => {
      if (i === Math.max(current, 0)) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
  };
  addEventListener('scroll', update, { passive: true });
  addEventListener('resize', update);
  update();
}
