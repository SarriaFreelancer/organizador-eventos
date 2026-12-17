import { nav } from '../data/content.js';
import { site } from '../config/site.js';
import { icon } from '../lib/icons.js';
import { waLink } from '../lib/links.js';
import { logo } from './header.js';
const { contact, social } = site;
const soc = [['ig', 'Instagram', social.instagram], ['fb', 'Facebook', social.facebook], ['tt', 'TikTok', social.tiktok], ['pin', 'Pinterest', social.pinterest]];
// Solo se muestran los datos y redes que tienen valor en src/config/site.js
const socLinks = soc.filter(([, , u]) => u);
export const Footer = () => `<footer class="site-footer"><div class="wrap foot-grid">
  <div>${logo('logo-foot')}<p class="foot-tag">Luxury event planning &amp; decoration.</p></div>
  <nav aria-label="Footer"><ul>${nav.map(([t, h]) => `<li><a href="${h}">${t}</a></li>`).join('')}</ul></nav>
  <div class="foot-contact"><p>${site.location}</p>
    ${contact.email ? `<p><a href="mailto:${contact.email}">${contact.email}</a></p>` : ''}
    ${contact.phone ? `<p><a href="tel:${contact.phone.replace(/[^+\d]/g, '')}">${contact.phone}</a></p>` : ''}
    ${socLinks.length ? `<ul class="social">${socLinks.map(([i, n, u]) => `<li><a href="${u}" target="_blank" rel="noopener" aria-label="${n}">${icon(i, 20)}</a></li>`).join('')}</ul>` : ''}</div>
  </div><div class="copy"><p>&copy; ${new Date().getFullYear()} M.A Lovely Events. All rights reserved.</p>
  <p class="credit">Developed by <a href="https://sarriatech.tech/" target="_blank" rel="noopener">SarriaTech Solutions S.A.S</a></p></div></footer>
<a class="wa-float" href="${waLink()}" target="_blank" rel="noopener" aria-label="Chat with M.A Lovely Events on WhatsApp (opens in a new tab)">${icon('wa', 26)}</a>`;
