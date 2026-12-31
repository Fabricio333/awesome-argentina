// GitHub Pages ya renderizó el Markdown. La lista también funciona sin JavaScript.
const lista = document.querySelector('#lista');
const temas = document.querySelector('#temas');
const selector = document.querySelector('#selector');
const buscar = document.querySelector('#buscar');
const resumen = document.querySelector('#resumen');
const estado = document.querySelector('#estado');
const parametros = new URLSearchParams(location.search);
const normalizar = texto => texto.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '');
const recursos = [];
const filtros = new Map();
let tema = '';
let sorpresa = null;

function elegirTema(id) {
  tema = id;
  filtrar();
  volver();
}

function agregarFiltro(id, nombre, cantidad) {
  selector.add(new Option(`${nombre} (${cantidad})`, id));
  const boton = document.createElement('button');
  boton.type = 'button';
  const total = document.createElement('span');
  total.textContent = cantidad;
  boton.append(nombre, total);
  boton.addEventListener('click', () => elegirTema(id));
  filtros.set(id, boton);
  temas.append(boton);
}

agregarFiltro('', 'Todos los temas', lista.querySelectorAll('li').length);
const grupos = Array.from(lista.querySelectorAll('h2'), titulo => {
  const items = titulo.nextElementSibling;
  const nombre = titulo.textContent.trim();
  const id = normalizar(nombre).replace(/[^a-z0-9]+/g, '-');
  agregarFiltro(id, nombre, items.children.length);
  for (const item of items.children) {
    const enlace = item.querySelector('a');
    const detalle = enlace.nextSibling;
    if (detalle?.nodeType === Node.TEXT_NODE) detalle.textContent = detalle.textContent.replace(/^\s*[-–—]\s*/, ' ');
    recursos.push({item, id, texto: normalizar(`${nombre} ${item.textContent}`)});
  }
  return {titulo, items};
});

function filtrar(elegido = null) {
  sorpresa = elegido;
  const consulta = buscar.value.trim();
  const palabras = normalizar(consulta).split(/\s+/);
  let cantidad = 0;
  for (const recurso of recursos) {
    const coincide = (!tema || tema === recurso.id) && palabras.every(p => recurso.texto.includes(p));
    recurso.item.hidden = sorpresa ? recurso !== sorpresa : !coincide;
    if (!recurso.item.hidden) cantidad++;
  }
  for (const {titulo, items} of grupos) {
    titulo.hidden = items.hidden = !items.querySelector('li:not([hidden])');
  }
  for (const [id, boton] of filtros) boton.setAttribute('aria-pressed', String(id === tema));
  selector.value = tema;
  resumen.hidden = !consulta && !tema && !sorpresa;
  estado.textContent = sorpresa ? 'Un recurso al azar' : cantidad === 0 ? 'No encontramos resultados. Probá con otra palabra o tema.' :
    cantidad === 1 ? '1 recurso' : `${cantidad} recursos`;

  const url = new URL(location.href);
  url.search = '';
  if (tema) url.searchParams.set('tema', tema);
  if (consulta) url.searchParams.set('q', consulta);
  if (location.href !== url.href) history.replaceState(null, '', url);
}

function volver() {
  const directorio = document.querySelector('#directorio');
  if (directorio.getBoundingClientRect().top < 0) directorio.scrollIntoView();
}

function limpiar() {
  tema = '';
  buscar.value = '';
  filtrar();
  buscar.focus({preventScroll: true});
  volver();
}

buscar.addEventListener('input', () => filtrar());
selector.addEventListener('change', () => elegirTema(selector.value));
document.querySelector('#limpiar').addEventListener('click', limpiar);
document.querySelector('#azar').addEventListener('click', () => {
  const opciones = recursos.filter(r => r !== sorpresa);
  tema = '';
  buscar.value = '';
  filtrar(opciones[Math.floor(Math.random() * opciones.length)]);
  volver();
});
document.addEventListener('keydown', evento => {
  if (evento.ctrlKey || evento.metaKey || evento.altKey) return;
  if (evento.key === '/' && evento.target !== buscar) {
    evento.preventDefault();
    buscar.focus();
    volver();
  }
  if (evento.key === 'Escape' && !resumen.hidden) limpiar();
});

buscar.value = parametros.get('q') || '';
if (filtros.has(parametros.get('tema'))) tema = parametros.get('tema');
document.querySelector('#controles').hidden = temas.hidden = false;
filtrar();
