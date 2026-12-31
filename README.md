<h1 align="center">
  <a href="https://fabricio333.github.io/awesome-argentina/"><img src="assets/portada.svg" alt="Awesome Argentina" width="100%"></a>
</h1>

<p align="center"><strong>Software hecho acá, datos sobre Argentina y comunidades de todo el país.</strong></p>
<p align="center">
  <a href="https://fabricio333.github.io/awesome-argentina/"><strong>Buscar en el directorio</strong></a> ·
  <a href="https://github.com/Fabricio333/awesome-argentina/issues/new?template=propuesta.yml">Proponer un recurso</a> ·
  <a href="CONTRIBUTING.md">Cómo colaborar</a>
</p>

## Índice

- [Hecho en Argentina](#hecho-en-argentina)
- [Datos y APIs](#datos-y-apis)
- [Mapas y territorio](#mapas-y-territorio)
- [Ciencia y ambiente](#ciencia-y-ambiente)
- [Economía y facturación](#economía-y-facturación)
- [Tecnología cívica](#tecnología-cívica)
- [Bitcoin y Nostr](#bitcoin-y-nostr)
- [Comunidades y encuentros](#comunidades-y-encuentros)

> **Para probar sin registrarte:** [¿Cuántas localidades se llaman Santa Rosa?](https://apis.datos.gob.ar/georef/api/localidades?nombre=Santa%20Rosa&exacto=true&campos=id,nombre,provincia.nombre,departamento.nombre&max=50) · [Feriados del año en JSON](https://api.argentinadatos.com/v1/feriados) · [Últimos 12 valores del IPC en CSV](https://apis.datos.gob.ar/series/api/series/?ids=148.3_INIVELNAL_DICI_M_26&limit=12&sort=desc&format=csv)

<!-- directorio -->

## Hecho en Argentina

- [Obelisk](https://obelisk.ar/es) - Chat y salas de voz para comunidades en Nostr. En [Obelisk Sky](https://sky.obelisk.ar/) cada canal es una casa y podés sentarte a tomar mate en la plaza. [Código](https://github.com/obelisk-app/obelisk).
- [Godot Engine](https://godotengine.org/es/) - Motor libre para crear juegos 2D y 3D, [creado en Argentina](https://godotengine.org/article/retrospective-and-future/) por Juan Linietsky y Ariel Manzur. [Código](https://github.com/godotengine/godot).
- [AZUKAR](https://github.com/maxisimonazzi/Azukar-FPGA) - Placa de la UTN de Tucumán para aprender diseño digital con FPGA. Incluye los archivos de KiCad para fabricarla.
- [Typing Trainer](https://typing.fabriok.ar/es/) - Practicá mecanografía en español con 22 lecciones y ejercicios para las teclas que más te cuestan. Funciona sin conexión. [Código](https://github.com/Fabricio333/typing-trainer).
- [Pilas Bloques](https://pilasbloques.program.ar/) - Desafíos de programación con bloques para el aula, con personajes de la fauna argentina y guías para docentes. [Código](https://github.com/Program-AR/pilas-bloques-app).
- [Liberture](https://liberture.com/get-started) - Registrá hábitos en una grilla semanal, a mano o por voz. Podés ver qué días te cuesta más sostener una rutina. [Código](https://github.com/Liberture/liberture).
- [EsJS](https://es.js.org/) - Lenguaje que permite escribir JavaScript en español. Lo usan ArgentinaDatos y DolarApi. [Código](https://github.com/es-js/esjs).
- [CheLang](https://github.com/francodilu/CheLang) - Lenguaje de programación en argentino. Declarás una variable con `che goles son 3` y escribís un condicional con `ponele que`.

## Datos y APIs

- [Datos Argentina](https://datos.gob.ar/dataset) - Buscá conjuntos de datos del Estado nacional por organismo, tema o formato. El [catálogo de APIs](https://datos.gob.ar/apis/) indica cuáles requieren registro.
- [ArgentinaDatos](https://argentinadatos.com/docs/) - API no oficial para consultar feriados, inflación, tasas y votaciones del Congreso. [Código](https://github.com/enzonotario/argentinadatos.com).
- [Series de Tiempo](https://datosgobar.github.io/series-tiempo-ar-api/) - Consultá el índice de precios al consumidor (IPC) y otros indicadores oficiales en CSV o JSON. [Guía para planillas de cálculo](https://datosgobar.github.io/series-tiempo-ar-api/spreadsheet-integration/).
- [Argendata](https://argendata.fund.ar/) - Gráficos de Fundar sobre población, empleo, producción y ambiente. Cada tema incluye fuentes y datos para descargar.
- [eph](https://ropensci.github.io/eph/) - Paquete de R para descargar y cruzar los microdatos de la Encuesta Permanente de Hogares del INDEC. Permite seguir a los mismos hogares entre trimestres.

## Mapas y territorio

- [Georef](https://datosgobar.github.io/georef-ar-api/) - Normalizá direcciones o averiguá [en qué municipio cae una coordenada](https://apis.datos.gob.ar/georef/api/ubicacion?lat=-32.9478&lon=-60.6303). El [explorador](https://datosgobar.github.io/georef-ux/) también procesa archivos CSV.
- [Capas del Instituto Geográfico Nacional](https://www.ign.gob.ar/NuestrasActividades/InformacionGeoespacial/CapasSIG) - Descargá rutas, estaciones de tren y otras capas del país en GeoJSON, Shapefile o CSV.
- [IDECOR](https://www.idecor.gob.ar/web-service-y-apis/) - Geoservicios de la provincia de Córdoba para consultar parcelas, relieve y uso del suelo desde QGIS. [Mapas en el navegador](https://www.mapascordoba.gob.ar/).
- [geoAr](https://politicaargentina.github.io/geoAr/) - Paquete de R con geometrías y códigos de provincias y departamentos para cruzar datos censales con mapas.

## Ciencia y ambiente

- [MapBiomas Argentina](https://argentina.mapbiomas.org/) - Compará la cobertura y el uso del suelo año a año desde 1985. [Mapas en GeoTIFF](https://argentina.mapbiomas.org/descargas/mapas-para-descargar-geotiff/).
- [Instituto Nacional del Agua](https://www.argentina.gob.ar/ina/recursos/aplicacionweb-datos-hidrologicos) - API para consultar la altura de los ríos, los caudales y las lluvias por estación en la Cuenca del Plata.
- [Clementina Patagónica](https://clementinapatagonica.org/) - Mapa colaborativo de relevamientos con drones. Explorá imágenes de la Patagonia o sumá un vuelo propio para monitorear cambios en el paisaje.
- [Sistema de Información de Biodiversidad](https://sib.gob.ar/) - Consultá qué especies se registraron en cada parque nacional, con fichas, fuentes y mapas de las áreas protegidas.

## Economía y facturación

- [APIs del Banco Central](https://www.bcra.gob.ar/apis-banco-central/) - Series oficiales de reservas, tasas de interés y tipos de cambio, con manuales de integración por versión.
- [DolarApi](https://dolarapi.com/docs/argentina/) - API no oficial para comparar las cotizaciones del dólar oficial, blue, MEP y contado con liquidación. [Ver cotizaciones en JSON](https://dolarapi.com/v1/dolares).
- [Factura electrónica de ARCA](https://www.arca.gob.ar/ws/documentacion/ws-factura-electronica.asp) - Documentación oficial de los servicios de facturación de ARCA, antes AFIP. Incluye las especificaciones de `wsfev1` para comprobantes locales y `wsfexv1` para exportaciones.
- [Arca SDK](https://github.com/ralcorta/arcasdk) - Biblioteca de TypeScript para emitir comprobantes y consultar padrones con un certificado de homologación o producción.
- [ARCLI](https://github.com/LcsGrz/arcli) - Herramienta independiente para emitir y consultar facturas desde la terminal con tu certificado de ARCA. Incluye un asistente interactivo.

## Tecnología cívica

- [Presupuesto Abierto](https://www.presupuestoabierto.gob.ar/sici/) - Compará cuánto se asignó y cuánto se ejecutó del presupuesto nacional. La [API](https://www.presupuestoabierto.gob.ar/api/) requiere un token gratuito.
- [Resultados electorales](https://www.argentina.gob.ar/dine/resultados-electorales) - Datos del escrutinio provisorio de la Dirección Nacional Electoral, con archivos históricos y documentación para interpretar los resultados.
- [civictech.ar](https://civictech.ar/) - Mapa de proyectos cívicos por provincia. Podés filtrar por tema y descargar el [directorio en JSON](https://civictech.ar/api/proyectos).

## Bitcoin y Nostr

- [La Crypta Dev](https://www.lacrypta.dev/) - Hackatones de Bitcoin, Lightning y Nostr en Argentina. Explorá los proyectos que se presentaron y sus repositorios.
- [Nostr WoT](https://nostrwot.com/es) - Extensión para gestionar tu identidad en Nostr y aprobar permisos por sitio. El [SDK de TypeScript](https://nostrwot.com/es/docs/sdk) permite medir cuántos contactos separan a dos perfiles. [Código](https://github.com/nostr-wot/nostr-wot-extension).
- [Mapping Bitcoin](https://mappingbitcoin.com/es/lugares-bitcoin-en-argentina) - Directorio de comercios que aceptan bitcoin en Argentina, con un mapa basado en OpenStreetMap.
- [BitByBit](https://habits.bitbybit.com.ar/es) - Proyecto familiar que nació en una hackatón de La Crypta. Permite acordar tareas en casa y pagar la mesada en satoshis por Lightning. [Código](https://github.com/bitbybit-ar/bitbybit-habits).
- [We Are Bitcoin](https://wearebitcoin.org/es/learn-about-bitcoin-economics) - Guías en español sobre dinero, inflación y poder adquisitivo con ejemplos cotidianos y fuentes para seguir leyendo.
- [ONG Bitcoin Argentina](https://bitcoin.ar/) - Cursos y encuentros para aprender sobre Bitcoin, desde los primeros pasos hasta la formación profesional.

## Comunidades y encuentros

- [Argentina.dev](https://argentinadev.com/) - Mapa de comunidades de desarrollo por provincia, con enlaces a grupos, mentorías y encuentros locales.
- [SaltaDev](https://salta.dev/) - Comunidad de Salta que reúne a quienes programan, diseñan y emprenden en el NOA. Publica eventos, cursos y ofertas de trabajo.
- [Python Argentina](https://www.python.org.ar/) - Foro, wiki, proyectos colaborativos y bolsa de trabajo de PyAr. Un lugar para encontrar gente con quien aprender Python.
- [Chicas en Tecnología](https://chicasentecnologia.org/es_ar/experiencias/) - Programas para chicas y jóvenes que quieren aprender a programar y crear proyectos en equipo para su comunidad.
- [sysarmy](https://sysarmy.com/) - Comunidad de sistemas con grupos locales y una [encuesta de sueldos](https://openqube.io/sueldos) para explorar el mercado laboral argentino.
- [Nerdearla Argentina](https://nerdearla.com/argentina/) - Conferencia gratuita de tecnología y ciencia en Buenos Aires, con transmisión en línea y charlas grabadas de ediciones anteriores.

<!-- fin del directorio -->

## Sumá un recurso

¿Qué proyecto de tu ciudad debería estar acá? [Proponelo](https://github.com/Fabricio333/awesome-argentina/issues/new?template=propuesta.yml) con el enlace y un ejemplo de uso, o [editá la lista](CONTRIBUTING.md). También podés [avisar si algo dejó de funcionar](https://github.com/Fabricio333/awesome-argentina/issues/new).

[![Awesome](https://awesome.re/badge.svg)](https://awesome.re)
