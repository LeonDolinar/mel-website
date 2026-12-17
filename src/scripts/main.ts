import { initForm } from './form';
import { initMenu } from './menu';
import { initPriceSearch } from './price-search';
import { initSlider } from './slider';
import { initTabs } from './tabs';
import { initVideo } from './video';

initMenu();
initSlider();
initVideo();
document.querySelectorAll<HTMLElement>('[data-tabs]').forEach(initTabs);
initPriceSearch();
initForm();

// The page is built ahead of time, so keep the copyright year current in the browser.
document.querySelector('[data-year]')!.textContent = String(new Date().getFullYear());
