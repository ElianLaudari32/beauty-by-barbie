# Beauty by Barbie

Landing page mobile-first para una dermocosmiatra de Martín Coronado (Buenos Aires, Argentina). Presenta tratamientos, resultados y productos, y canaliza los turnos y consultas por WhatsApp.

**Sitio en vivo:** https://beautybybarbie.netlify.app

| | |
|---|---|
| **Estado** | En producción, con mantenimiento activo (última actualización: 14/12/2026) |
| **Tiempo invertido** | **30 horas** (estimación retrospectiva, ver [TIMELOG.md](TIMELOG.md)) |
| **Período** | Agosto/septiembre 2026 – diciembre 2026 |
| **Tipo** | Proyecto freelance para un cliente real |

<!-- CAPTURAS: cuando agregues las imágenes a docs/screenshots/, descomentá esto
<p>
  <img src="docs/screenshots/inicio.png" width="240" alt="Pantalla de inicio">
  <img src="docs/screenshots/tratamientos.png" width="240" alt="Listado de tratamientos">
  <img src="docs/screenshots/resultados.png" width="240" alt="Galería de resultados">
</p>
-->

## Qué resuelve

La clienta necesitaba un canal propio para mostrar su trabajo y recibir turnos sin depender solo de redes sociales. El sitio está pensado para que lo use cómodamente un público amplio, desde el celular, con pocos toques para llegar a la reserva.

## Funcionalidades

- Pantalla de inicio con eslogan y botón de reserva de turno.
- Catálogo de tratamientos con precios; cada fila abre un mensaje de WhatsApp prearmado.
- Galería de resultados (antes y después) en un carrusel con efecto de escala.
- Productos en carrusel, con ficha de detalle en un panel inferior y consulta directa por WhatsApp.
- Menú de reserva de turnos implementado como portal fijo a nivel de `body`, para evitar recortes de estilo.
- Política de turnos, sección "sobre mí", zonas de cobertura y tarjeta de pedidos por encargo.
- Modo claro y oscuro.

## Tecnologías

- HTML5, CSS3 y JavaScript sin frameworks, en un único archivo.
- Imágenes embebidas en base64, de modo que el sitio se publica con un solo archivo.
- Enlaces `wa.me` con mensajes codificados para cada tratamiento, producto y opción de reserva.
- Despliegue en Netlify (Netlify Drop).
- Python y Pillow para el material gráfico: tarjetas de tratamientos de 1080×1080 y una portada de reel de 1080×1920.

## Resultados

- Sitio publicado y mantenido: se actualizan precios, productos, fotos y datos de contacto a pedido de la titular.
- Se eliminaron secciones y direcciones que dejaron de ser vigentes sin romper el resto de la página.
- Material gráfico para redes sociales generado a partir de los mismos datos del sitio.

## Decisiones técnicas

- **Un solo archivo HTML:** simplifica el despliegue y permite que el sitio se actualice con rapidez.
- **Imágenes en base64:** evita que se rompan las rutas relativas al publicar. Es un problema que apareció al subir un ZIP con carpetas anidadas a Netlify Drop.
- **Menú de turnos como portal:** una versión anidada dentro de la portada quedaba recortada por `overflow: hidden`. Moverla al nivel de `body` lo resolvió.

## Cómo ejecutarlo localmente

No requiere instalación. Descargá el repositorio y abrí `index.html` en el navegador.

## Estructura

```
beauty-by-barbie/
├── index.html      # Estructura de la página
├── css/style.css   # Estilos
├── js/main.js      # Lógica: galería, catálogo de productos, reserva por WhatsApp
├── images/         # Fotos de resultados, productos y portada
├── README.md
├── TIMELOG.md      # Horas por etapa y metodología
└── CHANGELOG.md    # Versiones y cambios
```

## Próximos pasos posibles

Preguntas frecuentes, horarios de atención, testimonios y un botón flotante de WhatsApp.

## Desarrollo y créditos

Desarrollado por Elian Laudari con asistencia de IA (Claude) en la generación de código y material gráfico. Los requisitos, la revisión, las pruebas y la publicación fueron míos.

El código se publica con fines de portfolio. La marca, los textos y las imágenes pertenecen al negocio y se muestran con autorización de su titular.

## Nota sobre el historial de Git

El proyecto se desarrolló antes de publicarse en GitHub, así que el historial de commits empieza en la fecha de publicación. No se modificaron fechas ni se generaron commits artificiales. El tiempo real de trabajo está documentado en [TIMELOG.md](TIMELOG.md).
