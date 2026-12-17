import { nav } from '../data/content.js';
import { icon } from '../lib/icons.js';

export const logo = (cls = '') => `<a class="logo ${cls}" href="#home" aria-label="M.A Lovely Events, home">
  <span class="logo-mark">M<i>.</i>A</span><span class="logo-sub">Lovely Events</span></a>`;

export function Header() {
  const links = nav.map(([t, h]) => `<li><a href="${h}">${t}</a></li>`).join('');
  return `<header class="site-header" id="top">
    <div class="wrap bar">
      ${logo()}
      <nav id="primary-nav" class="nav" aria-label="Primary"><ul>${links}</ul>
        <a class="btn btn-solid nav-cta" href="#contact">GET A QUOTE</a></nav>
      <button class="menu-btn" aria-expanded="false" aria-controls="primary-nav" aria-label="Open menu">
        <span class="i-open">${icon('menu')}</span><span class="i-close">${icon('x')}</span></button>
    </div></header>`;
}

export function initHeader() {
  const h = document.querySelector('.site-header');
  const btn = h.querySelector('.menu-btn');
  const set = (open) => { h.classList.toggle('open', open); btn.setAttribute('aria-expanded', open); document.body.classList.toggle('no-scroll', open); };
  btn.addEventListener('click', () => set(!h.classList.contains('open')));
  h.querySelectorAll('.nav a').forEach((a) => a.addEventListener('click', () => set(false)));
  addEventListener('keydown', (e) => e.key === 'Escape' && set(false));
  const onScroll = () => h.classList.toggle('solid', scrollY > 40);
  onScroll(); addEventListener('scroll', onScroll, { passive: true });
}
