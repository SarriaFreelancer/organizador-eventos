import { steps } from '../data/content.js';
import { icon } from '../lib/icons.js';
export const Process = () => `<section class="section process" id="process">
  <div class="wrap"><header class="sec-head center" data-reveal><h2>HOW IT WORKS</h2><p>Four steps from first idea to the day itself.</p><span class="rule"></span></header>
  <ol class="steps" data-reveal>${steps.map((s, i) => `<li style="--i:${i}"><span class="step-ico">${icon(s.icon, 30)}</span><span class="step-n" aria-hidden="true">${i + 1}</span><h3>${s.title}</h3><p>${s.text}</p></li>`).join('')}</ol></div></section>`;
