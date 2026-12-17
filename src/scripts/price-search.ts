/** Filters all price tables by code or type. While searching, matches from every category are shown. */
export function initPriceSearch() {
  const section = document.getElementById('cjenik')!;
  const input = section.querySelector<HTMLInputElement>('.price-search')!;
  const tabs = section.querySelector<HTMLElement>('[data-tablist]')!;
  const empty = section.querySelector('.price-empty')!;
  const panels = [...section.querySelectorAll<HTMLElement>('[data-panel]')];

  input.addEventListener('input', () => {
    const words = input.value.toLowerCase().split(/\s+/).filter(Boolean);
    const searching = words.length > 0;
    let found = false;

    for (const panel of panels) {
      let matches = false;
      for (const row of panel.querySelectorAll<HTMLElement>('[data-search]')) {
        const match = words.every((word) => row.dataset.search!.includes(word));
        row.hidden = !match;
        matches ||= match;
      }
      panel.classList.toggle('filtering', searching);
      panel.classList.toggle('active', searching ? matches : isSelected(panel));
      found ||= matches;
    }
    tabs.hidden = searching;
    empty.textContent = found ? '' : 'Nema rezultata';
  });

  const isSelected = (panel: HTMLElement) =>
    document.getElementById(panel.getAttribute('aria-labelledby')!)!.getAttribute('aria-selected') === 'true';
}
