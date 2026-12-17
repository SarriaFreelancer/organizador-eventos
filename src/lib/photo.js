// Imágenes remotas (Unsplash, licencia libre). Se piden al tamaño justo,
// en formato moderno automático y con carga diferida.
const U = (id, w, q = 70) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=${q}`;

export function photo(id, alt, { sizes = '100vw', widths = [480, 800, 1200], ratio, eager = false, cls = '' } = {}) {
  const srcset = widths.map((w) => `${U(id, w)} ${w}w`).join(', ');
  return `<img class="${cls}" src="${U(id, widths[1] ?? widths[0])}" srcset="${srcset}" sizes="${sizes}" alt="${alt}"
    ${ratio ? `style="aspect-ratio:${ratio}"` : ''} ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" referrerpolicy="no-referrer">`;
}

export function local(name, alt, { eager = false, cls = '' } = {}) {
  return `<picture><source srcset="./img/${name}-1672.webp" type="image/webp">
    <img class="${cls}" src="./img/${name}-1672.jpg" alt="${alt}" width="1672" height="941"
    ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async"></picture>`;
}
