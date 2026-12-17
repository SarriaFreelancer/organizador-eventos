import { testimonials } from '../data/content.js';
export const Testimonials = () => `<section class="section testimonials" id="testimonials">
  <div class="wrap"><header class="sec-head center" data-reveal><h2>KIND WORDS FROM OUR CLIENTS</h2><span class="rule"></span></header>
  <ul class="t-grid">${testimonials.map((t, i) => `<li class="t-card" data-reveal style="--d:${i * 100}ms"><span class="tag">Placeholder</span>
    <span class="stars" aria-hidden="true">★★★★★</span><blockquote>${t}</blockquote><p class="who">Client name &middot; Event type</p></li>`).join('')}</ul>
  <p class="t-note">Demonstration content. Real client reviews will replace these cards.</p></div></section>`;
