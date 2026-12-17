import { local } from '../lib/photo.js';
export const Hero = () => `<section class="hero" id="home">
  <div class="hero-bg">${local('hero-toronto', 'Luxury banquet hall with floral centrepieces and the Toronto skyline at night', { eager: true })}</div>
  <div class="hero-veil"></div><canvas class="sparkles" aria-hidden="true"></canvas>
  <div class="wrap hero-inner">
    <p class="hero-brand">M.A Lovely Events</p>
    <h1 class="hero-title"><span>WE CREATE MOMENTS.</span><span>YOU REMEMBER FOREVER.</span></h1>
    <p class="hero-sub">Luxury Event Planning &amp; Decoration in Canada. Bringing your vision to life with elegance, creativity and attention to every detail.</p>
    <div class="hero-cta"><a class="btn btn-solid" href="#contact">PLAN YOUR EVENT</a><a class="btn btn-ghost" href="#gallery">EXPLORE OUR WORK</a></div>
  </div>
  <a class="scroll-cue" href="#services" aria-label="Scroll to services"><span></span></a>
  <svg class="hero-wave" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true"><path d="M0 90V50C240 10 480 0 720 22s480 40 720 6v62z" fill="#080609"/><path d="M0 50C240 10 480 0 720 22s480 40 720 6" fill="none" stroke="url(#g)" stroke-width="1.5"/><defs><linearGradient id="g"><stop offset="0" stop-color="#D6AE62" stop-opacity="0"/><stop offset=".5" stop-color="#F3D28B"/><stop offset="1" stop-color="#D6AE62" stop-opacity="0"/></linearGradient></defs></svg>
</section>`;
