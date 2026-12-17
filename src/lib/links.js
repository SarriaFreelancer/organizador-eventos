import { site } from '../config/site.js';
const { contact } = site;
export const waLink = (msg = contact.whatsappMessage) =>
  contact.whatsapp ? `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(msg)}` : '';
