import { values } from '../data/content.js';
import { local } from '../lib/photo.js';
export const About = () => `<section class="section about" id="about">
  <div class="wrap about-grid">
    <figure class="about-photo" data-reveal>${local('gold-ballroom', 'Candlelit ballroom with red roses, white hydrangeas and a crystal chandelier')}<span class="frame" aria-hidden="true"></span></figure>
    <div class="about-copy" data-reveal style="--d:120ms">
      <h2>MORE THAN EVENTS, WE CREATE MEMORIES.</h2>
      <p class="lead">M.A Lovely Events turns ideas into experiences people talk about for years. We plan, decorate and produce celebrations across Canada, with the care of a small team that treats every event as its own.</p>
      <p>Tell us what you imagine. We bring the design, the florals, the lighting and the logistics, and stay beside you until the last guest leaves.</p>
      <dl class="values">${values.map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join('')}</dl>
      <a class="btn btn-ghost" href="#contact">GET TO KNOW US</a>
    </div></div></section>`;
