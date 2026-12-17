// ─────────────────────────────────────────────────────────────
// Configuración editable de la marca. Rellena estos valores con
// los datos reales de la empresa; las secciones que dependen de
// ellos se ocultan o desactivan solas mientras estén vacíos.
// ─────────────────────────────────────────────────────────────
export const site = {
  brand: 'M.A LOVELY EVENTS',
  url: 'https://www.example.com', // ← dominio real (SEO / Open Graph)
  location: 'Toronto, ON, Canada',

  contact: {
    email: '', // ej. 'hello@tudominio.ca'
    phone: '+1 204 872 8091',
    // Número WhatsApp en formato internacional SIN "+", espacios ni guiones. ej. '14160000000'
    whatsapp: '12048728091',
    whatsappMessage: "Hello M.A Lovely Events! I'd like to request a quote for my event.",
  },

  social: {
    instagram: '', // URL completa
    facebook: '',
    tiktok: '',
    pinterest: '',
  },

  form: {
    // Endpoint del backend (POST JSON). Vacío = modo demostración (no envía nada).
    endpoint: '',
  },
};
