import { site } from '../config/site.js';

// Punto único de integración con el backend. Cuando exista, basta con definir
// site.form.endpoint. Mientras tanto funciona en modo demostración.
export async function submitQuote(data) {
  if (!site.form.endpoint) { await new Promise((r) => setTimeout(r, 600)); return { ok: true, demo: true }; }
  const res = await fetch(site.form.endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
  if (!res.ok) throw new Error('request failed');
  return { ok: true };
}

export function initForm() {
  const form = document.getElementById('quote-form'); if (!form) return;
  const status = form.querySelector('.form-status'); const btn = form.querySelector('button[type=submit]');
  document.querySelectorAll('[data-event]').forEach((a) => a.addEventListener('click', () => {
    // "Weddings & Engagements" -> raíz "wedding": coincide con "Wedding / Engagement"
    const sel = form.elements.type; const key = a.dataset.event.split(' ')[0].toLowerCase().replace(/s$/, '');
    const m = [...sel.options].find((o) => o.value && o.text.toLowerCase().includes(key)); if (m) sel.value = m.value; }));
  form.addEventListener('submit', async (e) => {
    e.preventDefault(); status.className = 'form-status';
    if (form.elements.company.value) return; // honeypot
    if (!form.checkValidity()) { form.reportValidity(); status.textContent = 'Please complete your name, email and type of event.'; status.classList.add('err'); return; }
    const data = Object.fromEntries(new FormData(form)); delete data.company;
    btn.disabled = true; btn.textContent = 'SENDING…';
    try { const r = await submitQuote(data); form.reset();
      status.textContent = r.demo ? 'Thank you! (Demo mode: nothing was sent yet.) We will reply to your request personally.' : 'Thank you! We received your request and will reply personally.'; status.classList.add('ok');
    } catch { status.textContent = 'Something went wrong. Please try again or contact us on WhatsApp.'; status.classList.add('err'); }
    btn.disabled = false; btn.textContent = 'REQUEST MY QUOTE';
  });
}
