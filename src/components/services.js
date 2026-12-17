import { services } from '../data/content.js';
import { photo } from '../lib/photo.js';
export const Services = () => `<section class="section services" id="services">
  <div class="wrap">
    <header class="sec-head center" data-reveal><h2>OUR SERVICES</h2><p>Every celebration deserves something extraordinary.</p><span class="rule"></span></header>
    <ul class="svc-grid">${services.map((s, i) => `<li class="svc" data-reveal style="--d:${(i % 3) * 90}ms">
      <a href="#contact" data-event="${s.title}" aria-label="Request a quote for ${s.title}">
        ${photo(s.id, s.alt, { sizes: '(min-width:960px) 33vw, (min-width:600px) 50vw, 100vw', widths: [480, 720, 1000], ratio: '4/5' })}
        <div class="svc-body"><h3>${s.title}</h3><p>${s.text}</p><span class="svc-more">Plan this event</span></div>
      </a></li>`).join('')}</ul>
  </div></section>`;
