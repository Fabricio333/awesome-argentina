import {marked} from './vendor/marked.js';
import DOMPurify from './vendor/dompurify.js';

const cache = new Map();
const permitidos = {
  RETURN_DOM_FRAGMENT: true,
  ALLOW_DATA_ATTR: false,
  ALLOW_ARIA_ATTR: false,
  ALLOWED_TAGS: ['a', 'blockquote', 'br', 'code', 'del', 'details', 'div', 'em', 'h1', 'h2', 'h3', 'h4', 'h5',
    'h6', 'hr', 'i', 'b', 'img', 'kbd', 'li', 'ol', 'p', 'pre', 's', 'span', 'strong', 'sub', 'summary', 'sup',
    'table', 'tbody', 'td', 'th', 'thead', 'tr', 'ul'],
  ALLOWED_ATTR: ['href', 'alt', 'src', 'title', 'width', 'align', 'colspan', 'rowspan', 'start']
};

function resolver(ruta, base) {
  try {
    const url = new URL(ruta.replace(/^\/(?!\/)/, ''), base);
    if (url.protocol === 'https:' || url.protocol === 'http:') return url;
  } catch { /* Una URL inválida no impide leer el resto del documento. */ }
}

function prepararImagenes(contenido, base) {
  for (const img of contenido.querySelectorAll('img')) {
    const src = img.getAttribute('src');
    const url = src && resolver(src, base);
    // Conservamos las capturas del proyecto, sin cargar insignias o rastreadores de terceros.
    if (!url || url.protocol !== 'https:' || !/^(?:[\w-]+\.githubusercontent\.com|github\.com)$/.test(url.hostname)
        || /badge\.svg$/.test(url.pathname) || (url.href.startsWith(base) && !/\.(png|jpe?g|gif|svg|webp|avif)$/i.test(url.pathname))) {
      img.remove();
      continue;
    }
    img.loading = 'lazy';
    img.referrerPolicy = 'no-referrer';
    img.addEventListener('error', () => img.remove(), {once: true});
    img.src = url.href;
  }
}

function prepararNavegacion(contenido, indice, repo) {
  const destinos = new Map();
  indice.replaceChildren(new Option('Índice', ''));
  for (const titulo of contenido.querySelectorAll('h1, h2, h3, h4, h5, h6')) {
    const texto = titulo.textContent.trim();
    if (!texto) continue;
    const base = texto.toLowerCase().replace(/[^\p{L}\p{M}\p{N}_ -]/gu, '').replace(/ /g, '-');
    let clave = base;
    for (let n = 1; destinos.has(clave); n++) clave = `${base}-${n}`;
    destinos.set(clave, titulo);
    if (titulo.matches('h1, h2, h3')) indice.add(new Option(texto, clave));
  }
  function ir(clave) {
    const titulo = destinos.get(clave);
    if (!titulo) return;
    for (let p = titulo.closest('details'); p; p = p.parentElement.closest('details')) p.open = true;
    titulo.scrollIntoView({block: 'start'});
  }
  indice.hidden = indice.length < 2;
  indice.onchange = () => { ir(indice.value); indice.selectedIndex = 0; };
  for (const enlace of contenido.querySelectorAll('a')) {
    if (!enlace.textContent.trim() && !enlace.querySelector('img')) { enlace.remove(); continue; }
    const ruta = enlace.getAttribute('href');
    if (!ruta) continue;
    const url = resolver(ruta, `https://github.com/${repo}/blob/HEAD/`);
    if (!url) { enlace.removeAttribute('href'); continue; }
    if (ruta.startsWith('#')) {
      let clave = ruta.slice(1);
      try { clave = decodeURIComponent(clave); } catch { /* Usar el fragmento tal cual. */ }
      if (destinos.has(clave)) {
        enlace.addEventListener('click', evento => { evento.preventDefault(); ir(clave); });
        continue;
      }
      url.pathname = `/${repo}`;
    }
    enlace.href = url.href;
    enlace.target = '_blank';
    enlace.rel = 'noopener noreferrer';
  }
}

export async function leerRepositorio(repo, signal, articulo, indice) {
  const base = `https://raw.githubusercontent.com/${repo}/HEAD/`;
  if (!cache.has(repo)) {
    const respuesta = await fetch(`${base}README.md`, {signal, credentials: 'omit', referrerPolicy: 'no-referrer'});
    if (!respuesta.ok) throw new Error(`GitHub: ${respuesta.status}`);
    const texto = await respuesta.text();
    if (!texto.trim() || texto.length > 1000000) throw new Error('Tamaño de README no admitido');
    cache.set(repo, texto);
  }
  signal.throwIfAborted();
  const contenido = DOMPurify.sanitize(marked.parse(cache.get(repo)), permitidos);
  prepararImagenes(contenido, base);
  prepararNavegacion(contenido, indice, repo);
  for (const bloque of contenido.querySelectorAll('pre, table')) bloque.tabIndex = 0;
  articulo.replaceChildren(contenido);
}
