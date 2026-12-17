import { why } from '../data/content.js';
import { icon } from '../lib/icons.js';
import { local } from '../lib/photo.js';
export const Why = () => `<section class="section why" id="why">
  <div class="why-bg" aria-hidden="true">${local('gold-ballroom', '', {})}</div>
  <div class="wrap"><header class="sec-head center" data-reveal><h2>WHY CHOOSE M.A LOVELY EVENTS?</h2><span class="rule"></span></header>
  <ul class="why-grid">${why.map((w, i) => `<li data-reveal style="--d:${i * 90}ms"><span class="orb">${icon(w.icon, 34)}</span><h3>${w.title}</h3><p>${w.text}</p></li>`).join('')}</ul></div></section>`;
