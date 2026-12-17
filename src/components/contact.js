import { eventTypes } from '../data/content.js';
import { icon } from '../lib/icons.js';
import { waLink } from '../lib/links.js';
import { site } from '../config/site.js';
import { local } from '../lib/photo.js';
const f = (id, label, type = 'text', extra = '') => `<div class="field"><input id="${id}" name="${id}" type="${type}" placeholder=" " ${extra}><label for="${id}">${label}</label></div>`;
export const Contact = () => `<section class="section contact" id="contact">
  <div class="contact-bg" aria-hidden="true">${local('hero-toronto', '')}</div><div class="contact-veil"></div>
  <div class="wrap contact-grid">
    <div class="contact-copy" data-reveal><h2>LET'S CREATE SOMETHING BEAUTIFUL.</h2><p>Tell us about your event and let's bring your vision to life.</p>
      <p class="small">We reply to every request personally. The more you tell us, the more precise your quote.</p>
      <p class="contact-loc">${icon('map', 18)}<span>Based in ${site.location} &middot; <a href="tel:${site.contact.phone.replace(/[^+\d]/g, '')}">${site.contact.phone}</a></span></p>
      <a class="btn btn-wa" id="wa-btn" href="${waLink()}" target="_blank" rel="noopener">${icon('wa', 22)}<span>CHAT ON WHATSAPP</span></a></div>
    <form class="quote" id="quote-form" novalidate data-reveal style="--d:120ms" aria-labelledby="qf-title">
      <h3 id="qf-title" class="sr-only">Quote request</h3>
      <div class="row">${f('name', 'Full Name', 'text', 'required autocomplete="name"')}${f('email', 'Email Address', 'email', 'required autocomplete="email"')}</div>
      <div class="row">${f('phone', 'Phone Number', 'tel', 'autocomplete="tel"')}
        <div class="field"><select id="type" name="type" required><option value="" disabled selected></option>${eventTypes.map((t) => `<option>${t}</option>`).join('')}</select><label for="type">Type of Event</label></div></div>
      <div class="row">${f('date', 'Event Date', 'date')}${f('location', 'Event Location', 'text', 'autocomplete="address-level2"')}</div>
      <div class="row">${f('guests', 'Number of Guests', 'number', 'min="1" inputmode="numeric"')}
        <div class="field"><select id="budget" name="budget"><option value="" selected></option><option>Under $2,000</option><option>$2,000 – $5,000</option><option>$5,000 – $10,000</option><option>$10,000 – $25,000</option><option>$25,000+</option><option>Not sure yet</option></select><label for="budget">Estimated Budget (CAD)</label></div></div>
      <div class="field"><textarea id="details" name="details" rows="4" placeholder=" "></textarea><label for="details">Tell us about your event</label></div>
      <input class="hp" type="text" name="company" tabindex="-1" autocomplete="off" aria-hidden="true">
      <button class="btn btn-solid" type="submit">REQUEST MY QUOTE</button>
      <p class="form-status" role="status" aria-live="polite"></p>
    </form></div></section>`;
