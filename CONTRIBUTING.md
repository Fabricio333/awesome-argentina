# Cómo sumar un recurso

Alcanza con [abrir una propuesta](https://github.com/Fabricio333/awesome-argentina/issues/new?template=propuesta.yml). Contanos qué usaste, para qué te sirvió y qué relación tiene con Argentina. Si participás en el proyecto, decilo. Nos interesan especialmente las iniciativas locales que cuesta encontrar desde otras provincias.

## Qué buscamos

- Proyectos creados en Argentina o con participación concreta de equipos del país, herramientas para resolver un problema local, datos sobre Argentina y comunidades con actividad en el país.
- Una forma de empezar: una aplicación que se pueda probar, documentación, código con instrucciones o un canal para sumarse. Si hace falta una cuenta, un certificado o un pago, aclará cuándo.
- Un aporte distinto de lo que ya figura en la lista. Si el proyecto tiene varias partes, agrupá los enlaces relacionados en una sola entrada.

Dejamos afuera los enlaces de referido, las páginas que solo ofrecen contratar un servicio, los repositorios archivados y las invitaciones que vencen. Para una conferencia, usá la página estable de la organización o del evento.

## Si preferís mandar un pull request

1. Buscá el nombre y el dominio en [README.md](README.md) para evitar duplicados.
2. Agregá una línea debajo del título de la sección que corresponda. Usá el nombre original, el enlace más directo y una o dos frases en español. Por ejemplo:

   ```markdown
   - [Georef](https://datosgobar.github.io/georef-ar-api/) - Normalizá direcciones argentinas y obtené sus coordenadas. [Código](https://github.com/datosgobar/georef-ar-api).
   ```

3. Probá los enlaces en una ventana privada. En la descripción del cambio, incluí un ejemplo concreto y la fuente que permite comprobar el vínculo con Argentina.

El [directorio web](https://fabricio333.github.io/awesome-argentina/) se arma a partir de las secciones entre los comentarios `directorio` y `fin del directorio` del README. Si agregás una sección, usá un título de nivel dos (`##`) y sumala al índice. Con eso ya aparece en el sitio.

### Si querés completar la ficha web

- Usá una entrada de [_data/fichas.yml](_data/fichas.yml) como modelo. La clave sale del nombre en minúsculas, sin tildes y con guiones entre palabras. Por ejemplo, `Godot Engine` se convierte en `godot-engine`.
- Sumá un resumen corto, dos o tres etiquetas, un primer paso concreto y enlaces que lleven a la acción. Si hay código público, indicá `repo: dueño/proyecto`. Comprobá que tenga un `README.md` en la raíz de la rama principal. En `tambien` podés asociar otros repositorios del proyecto.
- Guardá el logo (`godot-engine-logo.webp`, 144 × 144) y la portada (`godot-engine.webp`, 960 × 410) en [assets/proyectos](assets/proyectos/). Usá material que se pueda compartir y agregá las [fuentes originales](assets/proyectos/fuentes.md).

El lector pide el Markdown a GitHub cuando lo abrís y conserva el texto durante la visita. La guía y los enlaces del directorio siguen disponibles si falla esa descarga.

## Correcciones y transparencia

Si un enlace falla o un dato cambió, [avisá acá](https://github.com/Fabricio333/awesome-argentina/issues/new) con el nombre del recurso y, si lo conocés, el nuevo enlace.

[@Fabricio333](https://github.com/Fabricio333) mantiene esta lista y participó en Obelisk y Obelisk Sky, Typing Trainer, Liberture, Nostr WoT, Mapping Bitcoin y We Are Bitcoin. Podés proponer mejoras o pedir que revisemos cualquiera de esas entradas con los mismos criterios.
