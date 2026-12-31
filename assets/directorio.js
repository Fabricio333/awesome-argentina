const $ = (selector, raiz = document) => raiz.querySelector(selector);
const normalizar = texto => texto.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '');
const slug = nombre => normalizar(nombre).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const plantilla = $('#tarjeta');
const fichas = JSON.parse(plantilla.dataset.fichas);
const buscador = $('#buscar');
const selector = $('#selector');
const dialogo = $('#ficha');
const titulo = document.title;
const recursos = [];
const filtros = new Map();
let visibles = [];
let actual;
let peticion;

// Las preferencias se quedan en este navegador. En modo privado alcanza con la sesión.
function preferencia(clave, valor) {
  try {
    if (valor === undefined) return JSON.parse(localStorage.getItem(`argentina:${clave}`));
    localStorage.setItem(`argentina:${clave}`, JSON.stringify(valor));
  } catch { return null; }
}
const favoritos = preferencia('guardados');
const guardados = new Set(Array.isArray(favoritos) ? favoritos : []);

const interruptor = $('#modo');
const modoSistema = matchMedia('(prefers-color-scheme: dark)');
function actualizarModo() {
  const raiz = document.documentElement;
  const oscuro = raiz.dataset.modo ? raiz.dataset.modo === 'oscuro' : modoSistema.matches;
  interruptor.setAttribute('aria-checked', oscuro);
  interruptor.title = oscuro ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro';
  $('meta[name="theme-color"]').content = getComputedStyle(raiz).backgroundColor;
}
interruptor.addEventListener('click', () => {
  const modo = interruptor.getAttribute('aria-checked') === 'true' ? 'claro' : 'oscuro';
  document.documentElement.dataset.modo = modo;
  preferencia('modo', modo);
  actualizarModo();
});
modoSistema.addEventListener('change', actualizarModo);
actualizarModo();
interruptor.hidden = false;

function vista(compacta) {
  $('#recursos').classList.toggle('compacta', compacta);
  $('#grilla').setAttribute('aria-pressed', !compacta);
  $('#compacta').setAttribute('aria-pressed', compacta);
  preferencia('compacta', compacta);
}

function marcar(boton, recurso) {
  const guardado = guardados.has(recurso.id);
  boton.setAttribute('aria-pressed', guardado);
  boton.title = guardado ? 'Quitar de guardados' : 'Guardar';
  boton.setAttribute('aria-label', `${boton.title}: ${recurso.nombre}`);
}

function guardar(recurso) {
  if (guardados.has(recurso.id)) guardados.delete(recurso.id);
  else guardados.add(recurso.id);
  preferencia('guardados', [...guardados]);
  marcar($('.guardar', recurso.item), recurso);
  if (dialogo.open) marcar($('.guardar', dialogo), recurso);
  else filtrar();
}

function urlFicha(recurso, lectura = '') {
  const url = new URL(location.pathname, location.origin);
  url.searchParams.set('proyecto', recurso.id);
  if (lectura) url.searchParams.set('leer', lectura);
  return url;
}

function imagenes(raiz, recurso) {
  const logo = $('.logo', raiz);
  const banner = $('.banner', raiz);
  logo.src = recurso.imagen ? `assets/proyectos/${recurso.id}-logo.webp` : 'assets/sol.svg';
  banner.hidden = !recurso.imagen;
  if (recurso.imagen) banner.src = `assets/proyectos/${recurso.id}.webp`;
}

function crearTarjeta(recurso) {
  const {nombre, sitio, resumen, repo} = recurso;
  const item = plantilla.content.firstElementChild.cloneNode(true);
  imagenes(item, recurso);
  $('.abrir', item).textContent = nombre;
  $('p', item).textContent = resumen;
  $('.leer span', item).textContent = repo ? 'README' : 'Guía rápida';
  $('.destino', item).href = sitio;
  $('.destino span', item).textContent = sitio.startsWith('https://github.com/') ? 'GitHub' : 'Sitio web';
  $('.destino', item).setAttribute('aria-label', `Abrir ${nombre} en otra pestaña`);
  for (const clase of ['.abrir', '.leer']) {
    const enlace = $(clase, item);
    const lectura = clase === '.leer' && repo ? 'readme' : '';
    enlace.href = urlFicha(recurso, lectura);
    enlace.setAttribute('aria-haspopup', 'dialog');
    if (clase === '.leer') enlace.setAttribute('aria-label', `${enlace.textContent} de ${nombre}`);
    enlace.addEventListener('click', evento => {
      if (evento.metaKey || evento.ctrlKey || evento.shiftKey || evento.altKey) return;
      evento.preventDefault();
      abrir(recurso, lectura);
    });
  }
  const boton = $('.guardar', item);
  marcar(boton, recurso);
  boton.addEventListener('click', () => guardar(recurso));
  $('#recursos').append(item);
  return item;
}

function filtro(id, nombre, icono, acepta) {
  const opcion = new Option(nombre, id);
  selector.add(opcion);
  const boton = document.createElement('button');
  const dibujo = $('#grilla svg').cloneNode(true);
  $('use', dibujo).setAttribute('href', `assets/iconos.svg#${icono}`);
  const cuenta = document.createElement('small');
  boton.append(dibujo, nombre, cuenta);
  boton.addEventListener('click', () => elegir(id));
  $('#temas').append(boton);
  filtros.set(id, {nombre, boton, cuenta, opcion, acepta});
}

// El README define la lista, agrupación, orden y enlaces, incluso sin JavaScript.
filtro('', 'Todos los recursos', 'todos', () => true);
filtro('guardados', 'Guardados', 'guardados', r => guardados.has(r.id));
filtro('con-readme', 'Con README', 'readme', r => Boolean(r.repo));
const rotulo = document.createElement('strong');
rotulo.textContent = 'Temas';
$('#temas').append(rotulo);
const iconos = {'hecho-en-argentina': 'codigo', 'datos-y-apis': 'datos', 'mapas-y-territorio': 'mapas',
  'ciencia-y-ambiente': 'ciencia', 'economia-y-facturacion': 'economia', 'tecnologia-civica': 'civica',
  'bitcoin-y-nostr': 'bitcoin', 'comunidades-y-encuentros': 'comunidad'};

for (const cabecera of document.querySelectorAll('#lista h2')) {
  const categoria = cabecera.textContent.trim();
  const tema = slug(categoria);
  filtro(tema, categoria, iconos[tema] || 'todos', r => r.tema === tema);
  for (const fila of cabecera.nextElementSibling.children) {
    const enlace = $('a', fila);
    const nombre = enlace.textContent.trim();
    const id = slug(nombre);
    const meta = fichas[id] || {};
    const sitio = enlace.href;
    const descripcion = fila.textContent.trim().slice(nombre.length).replace(/^\s*[-–—]\s*/, '').replace(/ Código\.$/, '');
    const repo = meta.repo || $('a[href^="https://github.com/"]', fila)?.href.match(/^https:\/\/github\.com\/([\w.-]+\/[\w.-]+)\/?$/)?.[1];
    const etiquetas = meta.etiquetas || [];
    const resumen = meta.resumen || descripcion;
    const texto = normalizar([categoria, nombre, descripcion, resumen, ...etiquetas, repo, meta.inicio,
      ...Object.keys(meta.tambien || {}), ...Object.keys(meta.enlaces || {})].join(' '));
    const recurso = {...meta, id, tema, categoria, nombre, sitio, descripcion, resumen, repo, etiquetas, texto, imagen: Boolean(fichas[id])};
    recurso.item = crearTarjeta(recurso);
    recursos.push(recurso);
  }
}

function filtrar() {
  const tema = selector.value;
  const consulta = buscador.value.trim();
  const palabras = normalizar(consulta).split(/\s+/);
  const coincidencias = recursos.filter(r => palabras.every(p => p === 'r' ? r.etiquetas.includes('R') : r.texto.includes(p)));
  for (const [id, f] of filtros) {
    const cantidad = coincidencias.filter(f.acepta).length;
    f.opcion.text = `${id ? f.nombre : 'Todos'} (${cantidad})`;
    f.cuenta.textContent = cantidad;
    f.boton.setAttribute('aria-pressed', id === tema);
  }
  const activo = filtros.get(tema);
  visibles = coincidencias.filter(activo.acepta);
  for (const r of recursos) r.item.hidden = !visibles.includes(r);
  const total = visibles.length;
  $('#titulo-lista').textContent = consulta && !tema ? 'Resultados' : activo.nombre;
  $('#cantidad').textContent = total;
  $('#mis-guardados').setAttribute('aria-pressed', tema === 'guardados');
  $('#azar').disabled = !total;
  $('#directorio h1').hidden = Boolean(tema || consulta);
  $('#resumen').hidden = !consulta && tema !== 'guardados' && total > 0;
  const estado = $('#estado');
  if (!consulta && tema === 'guardados') {
    estado.textContent = total ? 'Guardados en este navegador.' : 'Todavía no guardaste recursos. Usá el marcador de una tarjeta para volver a verla acá.';
  } else {
    estado.textContent = total ? `${total === 1 ? '1 recurso' : total + ' recursos'} para «${consulta}»` : 'No encontramos resultados. Probá con otra palabra o tema.';
  }
}

function recordarPosicion() {
  history.replaceState({y: scrollY}, '', location.href);
}

function elegir(tema, consulta = buscador.value, reemplazar = false) {
  const url = new URL(location.pathname, location.origin);
  if (tema) url.searchParams.set('tema', tema);
  if (consulta.trim()) url.searchParams.set('q', consulta.trim());
  if (reemplazar) history.replaceState(null, '', url);
  else if (location.href !== url.href) {
    if (!dialogo.open) recordarPosicion();
    history.pushState(null, '', url);
  }
  if (dialogo.open) cerrarPanel();
  selector.value = tema;
  buscador.value = consulta;
  filtrar();
  window.scrollTo(0, 0);
}

function abrir(recurso, lectura = '', nuevaEntrada = true) {
  if (!dialogo.open && nuevaEntrada) {
    recordarPosicion();
    history.pushState({desdeLista: true}, '', location.href);
  }
  actual = recurso;
  const {nombre, sitio, repo, categoria, descripcion, inicio, etiquetas, enlaces, tambien} = recurso;
  document.title = `${nombre} · Awesome Argentina`;
  $('#nombre').textContent = nombre;
  $('#categoria').textContent = categoria;
  $('#visitar').href = sitio;
  $('#visitar').hidden = Boolean(repo && sitio === `https://github.com/${repo}`);
  $('#repo').hidden = !repo;
  if (repo) $('#repo').href = `https://github.com/${repo}`;
  $('#posicion').textContent = `${visibles.indexOf(recurso) + 1} de ${visibles.length}`;
  $('#anterior').disabled = $('#siguiente').disabled = visibles.length < 2;
  marcar($('.guardar', dialogo), recurso);
  imagenes(dialogo, recurso);
  $('#descripcion').textContent = descripcion;
  $('#inicio').textContent = inicio || '';
  $('#guia h3').hidden = !inicio;
  $('#etiquetas').replaceChildren();
  for (const texto of etiquetas) {
    const boton = document.createElement('button');
    boton.textContent = texto;
    boton.title = `Buscar ${texto}`;
    boton.addEventListener('click', () => elegir('', texto));
    $('#etiquetas').append(boton);
  }
  $('#enlaces').replaceChildren();
  for (const [texto, url] of Object.entries(enlaces || {})) {
    const enlace = document.createElement('a');
    enlace.href = url;
    enlace.target = '_blank';
    enlace.rel = 'noopener noreferrer';
    enlace.append(texto, $('#visitar svg').cloneNode(true));
    $('#enlaces').append(enlace);
  }
  const repositorios = $('#repositorios');
  repositorios.replaceChildren(new Option(nombre, 'readme'));
  for (const etiqueta of Object.keys(tambien || {})) repositorios.add(new Option(etiqueta, slug(etiqueta)));
  repositorios.hidden = !tambien;
  repositorios.value = lectura;
  if (repositorios.selectedIndex < 0) repositorios.selectedIndex = 0;
  $('#secciones').hidden = !repo;
  $('#confirmacion').hidden = true;
  if (!dialogo.open) dialogo.showModal();
  mostrarSeccion(Boolean(lectura && repo));
}

async function mostrarSeccion(leer) {
  peticion?.abort();
  const repositorios = $('#repositorios');
  const url = urlFicha(actual, leer ? repositorios.value : '');
  if (selector.value) url.searchParams.set('tema', selector.value);
  if (buscador.value.trim()) url.searchParams.set('q', buscador.value.trim());
  history.replaceState(history.state, '', url);
  $('#guia').hidden = leer;
  $('#lectura').hidden = !leer;
  $('#ver-readme').setAttribute('aria-pressed', leer);
  $('#ver-guia').setAttribute('aria-pressed', !leer);
  $('#guia').scrollTop = $('#lectura').scrollTop = 0;
  $('#indice').hidden = $('#reintentar').hidden = true;
  $('#markdown').replaceChildren();
  if (!leer) {
    if (actual.repo) $('#repo').href = `https://github.com/${actual.repo}`;
    return;
  }

  const repo = actual.tambien?.[repositorios.selectedOptions[0].text] || actual.repo;
  $('#repo').href = `https://github.com/${repo}`;
  $('#original').href = `https://github.com/${repo}#readme`;
  $('#aviso').textContent = 'Cargando el README de GitHub…';
  peticion = new AbortController();
  const control = peticion;
  const limite = setTimeout(() => control.abort('tiempo'), 12000);
  try {
    const {leerRepositorio} = await import('./lectura.js');
    await leerRepositorio(repo, control.signal, $('#markdown'), $('#indice'));
    $('#aviso').textContent = '';
  } catch {
    if (control !== peticion || (control.signal.aborted && control.signal.reason !== 'tiempo')) return;
    $('#aviso').textContent = 'No pudimos cargar el README. Podés leer el original en GitHub o volver a intentar.';
    $('#reintentar').hidden = false;
  } finally { clearTimeout(limite); }
}

function avanzar(paso) {
  if (visibles.length < 2) return;
  const indice = (visibles.indexOf(actual) + paso + visibles.length) % visibles.length;
  abrir(visibles[indice], $('#lectura').hidden ? '' : 'readme');
}

function cerrarPanel() {
  peticion?.abort();
  dialogo.close();
  document.title = titulo;
  actual = null;
}

function cerrar() {
  if (history.state?.desdeLista) return history.back();
  // Un enlace compartido puede ser la primera página de la pestaña.
  const recurso = actual;
  cerrarPanel();
  elegir(selector.value, buscador.value, true);
  $('.abrir', recurso.item).focus({preventScroll: true});
  recurso.item.scrollIntoView({block: 'center'});
}

function restaurar() {
  const parametros = new URLSearchParams(location.search);
  const tema = parametros.get('tema');
  selector.value = filtros.has(tema) ? tema : '';
  buscador.value = parametros.get('q') || '';
  filtrar();
  const recurso = recursos.find(r => r.id === parametros.get('proyecto'));
  if (recurso) {
    if (!visibles.includes(recurso)) {
      selector.value = buscador.value = '';
      filtrar();
    }
    abrir(recurso, parametros.get('leer'), false);
  } else {
    if (dialogo.open) cerrarPanel();
    if (history.state?.y !== undefined) window.scrollTo(0, history.state.y);
  }
}

let confirmacion;
$('#copiar').addEventListener('click', async () => {
  const url = urlFicha(actual, $('#lectura').hidden ? '' : $('#repositorios').value);
  try {
    await navigator.clipboard.writeText(url.href);
    const mensaje = $('#confirmacion');
    mensaje.hidden = false;
    mensaje.textContent = 'Enlace copiado';
    clearTimeout(confirmacion);
    confirmacion = setTimeout(() => { mensaje.hidden = true; }, 2000);
  } catch { window.prompt('Copiá el enlace:', url.href); }
});
$('#ver-guia').addEventListener('click', () => mostrarSeccion(false));
for (const control of [$('#ver-readme'), $('#reintentar')]) control.addEventListener('click', () => mostrarSeccion(true));
$('#repositorios').addEventListener('change', () => mostrarSeccion(true));
$('#anterior').addEventListener('click', () => avanzar(-1));
$('#siguiente').addEventListener('click', () => avanzar(1));
$('.guardar', dialogo).addEventListener('click', () => guardar(actual));
$('#cerrar').addEventListener('click', cerrar);
dialogo.addEventListener('cancel', evento => { evento.preventDefault(); cerrar(); });
dialogo.addEventListener('click', evento => {
  if (evento.target !== dialogo) return;
  const rect = dialogo.getBoundingClientRect();
  if (evento.clientX < rect.left || evento.clientX > rect.right || evento.clientY < rect.top || evento.clientY > rect.bottom) cerrar();
});

buscador.addEventListener('input', () => elegir(selector.value, buscador.value, true));
selector.addEventListener('change', () => elegir(selector.value));
$('#mis-guardados').addEventListener('click', () => elegir(selector.value === 'guardados' ? '' : 'guardados', ''));
$('#limpiar').addEventListener('click', () => elegir('', ''));
$('#grilla').addEventListener('click', () => vista(false));
$('#compacta').addEventListener('click', () => vista(true));
$('#azar').addEventListener('click', () => abrir(visibles[Math.floor(Math.random() * visibles.length)]));
document.addEventListener('keydown', evento => {
  if (evento.metaKey || evento.ctrlKey || evento.altKey || evento.target.matches('select')) return;
  if (dialogo.open) {
    if (evento.target.closest('#markdown')) return;
    if (evento.key === 'ArrowRight') avanzar(1);
    if (evento.key === 'ArrowLeft') avanzar(-1);
  } else if (evento.key === '/' && evento.target !== buscador) {
    evento.preventDefault();
    buscador.focus();
    buscador.select();
  } else if (evento.key === 'Escape' && (selector.value || buscador.value)) {
    evento.preventDefault();
    elegir(buscador.value ? selector.value : '', '', true);
  }
});
window.addEventListener('popstate', restaurar);
$('#lista').hidden = true;
for (const id of ['#temas', '#buscador', '#mis-guardados', '#controles', '#recursos']) $(id).hidden = false;
vista(Boolean(preferencia('compacta')));
restaurar();
