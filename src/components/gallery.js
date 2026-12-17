import { gallery } from '../data/content.js';
import { photo } from '../lib/photo.js';
export const Gallery = () => `<section class="section gallery" id="gallery">
  <div class="wrap"><header class="sec-head center" data-reveal><h2>A GLIMPSE OF OUR MAGIC</h2><p>Weddings, birthdays, baby showers and corporate nights, styled to be remembered.</p><span class="rule"></span></header></div>
  <div class="g-grid">${gallery.map((g, i) => `<figure class="g-item ${g.cls}" data-reveal style="--d:${(i % 3) * 80}ms">
    ${photo(g.id, g.alt, { sizes: '(min-width:960px) 33vw, 50vw', widths: [420, 700, 1100] })}<figcaption>${g.cap}</figcaption></figure>`).join('')}</div>
</section>`;
