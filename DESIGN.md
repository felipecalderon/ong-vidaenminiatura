---
name: Más Insectos
description: Observación ultravioleta de campo para educar y movilizar por los derechos de los insectos.
colors:
  background: "#f8fafc"
  foreground: "#18181b"
  primary: "#7c3aed"
  primary-fixed-dim: "#8b5cf6"
  primary-container: "#ede9fe"
  on-primary-container: "#4c1d95"
  secondary: "#6b7280"
  secondary-container: "#e5e7eb"
  tertiary: "#10b981"
  surface: "#ffffff"
  surface-dim: "#f4f4f5"
  surface-container: "#f3f4f6"
  surface-container-high: "#e5e7eb"
  surface-container-highest: "#dbe4f0"
  on-surface: "#18181b"
  on-surface-variant: "#52525b"
  outline: "#d4d4d8"
  outline-variant: "#cbd5e1"
  error: "#dc2626"
  dark-background: "#070414"
  dark-primary: "#c084fc"
  dark-primary-container: "#3b0764"
  dark-tertiary: "#22d3ee"
  dark-surface: "#0d0820"
  dark-surface-container: "#120a2d"
  dark-on-surface-variant: "#c084fc"
typography:
  display:
    fontFamily: "Figtree, sans-serif"
    fontSize: "clamp(2.5rem, 7vw, 5rem)"
    fontWeight: 900
    lineHeight: 0.92
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Figtree, sans-serif"
    fontSize: "clamp(1.5rem, 3vw, 3rem)"
    fontWeight: 900
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Figtree, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Figtree, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0.15em"
rounded:
  sm: "0.25rem"
  md: "0.5rem"
  lg: "0.75rem"
  xl: "1rem"
  card: "1.65rem 1.65rem 0.75rem 1.65rem"
  field: "1.1rem 1.1rem 0.45rem 1.1rem"
  full: "9999px"
spacing:
  xs: "0.5rem"
  sm: "0.75rem"
  md: "1rem"
  lg: "1.5rem"
  xl: "2rem"
  section: "4rem"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "#ffffff"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    padding: "1rem 2rem"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.foreground}"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    padding: "1rem 2rem"
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.card}"
    padding: "1.75rem 2rem"
---

# Design System: Más Insectos

## Overview

**Creative North Star: “Observación ultravioleta de campo”**

Más Insectos combina divulgación ambiental con acción participativa. La interfaz se siente como una ventana de observación en luz ultravioleta: clara y accesible para aprender, pero suficientemente energética para llevar a las personas desde la comprensión hacia una firma, una petición o una contribución editorial.

El modo claro usa una base limpia y aireada, con violeta como señal de identidad y verde como señal ecológica y de progreso. El modo oscuro no es sólo una inversión cromática: crea una experiencia de observación ultravioleta inspirada en la visión de las abejas, con fondos profundos violetas, acentos luminosos e imágenes transformadas mediante el tratamiento `ultraviolet-image`.

**Key Characteristics:**

- Educativo, directo y movilizador.
- Editorial de campo: una imagen o causa domina cada momento importante.
- Alto contraste entre superficies limpias y acentos violetas/verde.
- Tipografía pesada y compacta para titulares; etiquetas pequeñas en mayúsculas para orientación.
- Capas tonales, bordes finos y sombras puntuales en lugar de ornamentación excesiva.
- El modo oscuro funciona como “vista de abeja” ultravioleta.

## Colors

La paleta articula una identidad ecológica digital: violeta para la causa y la acción, verde para lo vivo y el avance, y neutros slate para lectura y estructura.

### Primary

- **Violeta de activismo** (`#7c3aed`): botones primarios, enlaces, estados activos y llamadas a la acción.
- **Violeta luminoso** (`#8b5cf6`): respuesta hover y acento de interacción.
- **Violeta contenedor** (`#ede9fe`): fondos suaves y resaltados relacionados con la acción primaria.

### Secondary

- **Gris de apoyo** (`#6b7280`): metadatos, cifras secundarias y texto auxiliar.

### Tertiary

- **Verde vivo** (`#10b981`): progreso de firmas, categorías ecológicas y señales de avance.

### Neutral

- **Blanco superficie** (`#ffffff`): tarjetas y superficies principales.
- **Slate claro** (`#f8fafc`): lienzo del modo claro.
- **Gris superficie** (`#f3f4f6` / `#e5e7eb` / `#dbe4f0`): capas de contenedor y contraste suave.
- **Tinta** (`#18181b`): texto principal.
- **Pizarra secundaria** (`#52525b`): párrafos, descripciones y metadatos.
- **Borde** (`#cbd5e1`): divisores y límites de componentes.

### Dark mode

- **Violeta noche** (`#080214`): lienzo profundo.
- **Violeta ultravioleta** (`#c084fc`): acción y texto de énfasis.
- **Cian de percepción** (`#22d3ee`): terciario luminoso en la vista de abeja.
- **Superficie noche** (`#0d0620` / `#140933`): capas de profundidad.

**The Two-Mode Ecology Rule.** El modo claro debe priorizar limpieza y lectura; el modo oscuro puede intensificar el lenguaje ultravioleta, pero debe conservar contraste y jerarquía funcional.

## Typography

**Display Font:** Figtree, sans-serif

**Body Font:** Figtree, sans-serif

**Label/Mono Font:** Figtree para etiquetas; Geist Mono para código y datos monoespaciados.

**Character:** La tipografía es contemporánea, pesada y funcional. Los titulares condensan la atención con peso 900 y tracking negativo; el cuerpo mantiene una lectura sencilla y relajada.

### Hierarchy

- **Display** (900, `clamp(2.5rem, 7vw, 5rem)`, `0.92`): hero y declaraciones institucionales.
- **Headline** (900, `clamp(1.5rem, 3vw, 3rem)`, `1.1`): secciones, títulos de noticias y peticiones.
- **Title** (700–900, aproximadamente `1.125rem–1.5rem`): tarjetas, bloques informativos y formularios.
- **Body** (400, `1rem`, `1.6`): educación, resúmenes y contenido editorial.
- **Label** (700, `0.75rem`, `0.15em`, mayúsculas): navegación auxiliar, categorías, metadatos y botones.

**The Weight-and-Whisper Rule.** Los titulares llevan el peso de la movilización; las etiquetas pequeñas orientan sin competir con el contenido.

## Layout

La composición usa un contenedor centrado de hasta `max-w-7xl`, con padding horizontal responsive (`px-4`, `sm:px-6`, `lg:px-8`). Las páginas públicas alternan bloques de ancho completo —hero y petición destacada— con secciones de contenido en grids de una a tres columnas (`md:grid-cols-2`, `lg:grid-cols-3`).

El ritmo vertical se apoya en secciones de aproximadamente `4rem` (`mb-16`, `py-12`) y tarjetas con gaps de `1.5rem`. En móvil, las acciones se apilan y los grids colapsan a una columna; desde `md`, la interfaz introduce composición horizontal y densidad progresiva.

## Elevation & Depth

El sistema combina capas tonales con luz interior y sombras suaves. Las superficies comunes se distinguen por color y borde; las sombras aparecen en tarjetas, diálogos, navegación flotante y estados hover. El hero destacado añade imagen, gradiente de lectura y un panel translúcido con `backdrop-blur-md` para separar acción y contenido sin perder la imagen.

**Luz antes que sombra.** Una ficha no se levanta con `translate-y` al hacer hover: se ilumina el borde, se aclara la superficie y se revela la trama de ojo compuesto. La sombra de ficha (`--ui-card-shadow`) es una consecuencia, no el gesto principal. El resplandor permanente y el cristal decorativo en todas las tarjetas quedan fuera.

### Shadow Vocabulary

- **Control sutil** (`--ui-inset-shadow`): input, filtro y botón secundario; luz interior de 1 px, no un halo.
- **Ficha** (`--ui-card-shadow`): aparece solo en hover de una ficha interactiva; tiene desplazamiento y desenfoque.
- **Acción** (`0 8px 20px -12px var(--primary)`): sombra corta y teñida para el botón primario.
- **Panel / diálogo**: sombra funcional con desplazamiento, reservada para superficies superpuestas.

## Shapes

La forma base es suave pero no simétrica. Fichas y campos usan tres esquinas amplias y una menos redondeada —la **punta de ala**—: las fichas en `1.65rem 1.65rem 0.75rem 1.65rem` y los campos en `1.1rem 1.1rem 0.45rem 1.1rem`. El patrón se repite con radios anidados en el marco de la foto y en los botones de icono. Los botones de acción son cápsulas. Evitar mezclar radios de plantilla (`rounded-lg`, `rounded-2xl`, `rounded-full` sin criterio) en la misma pieza.

### Kit de observación de campo

- **Ficha (`--ui-card`, `--ui-card-edge`)**: superficie de papel frío de día / violeta profundo de noche; borde visible; marco de placa para la imagen con margen propio; cabecera de registro con metadatos reales.
- **Campo (`--ui-field`, `--ui-field-edge`)**: banda de registro de 48 px de alto. Su borde de reposo debe llegar a 3:1 sobre el fondo; al enfocar suma borde primario y un anillo de 3 px. No usar solo una línea inferior.
- **Botón de acción**: cápsula con filo interior de 1 px y, si hay icono final, núcleo circular. Hover con `--ui-action-hover` mantiene o mejora el contraste (nunca el antiguo `primary-fixed-dim` sobre blanco).
- **Etiqueta de espécimen**: badge con punto, versalitas y esquina inferior derecha más cerrada. El color de una categoría va en punto o borde, no en el texto.
- **Trama de ojo compuesto**: utilidad `ommatidia-field`. Se revela en hover/foco sobre una zona enmascarada; nunca cubre texto ni toda la página.
- **Visor**: el toggle de tema se llama **Vista** y alterna entre «Humana» y «De abeja», con un glifo de ojo humano / ojo compuesto. En cabecera la etiqueta aparece desde `lg`; en el menú móvil siempre.

### Modos: misma arquitectura, otra luz

- **Día · cuaderno de campo**: `--ui-card` casi blanco cálido, `--ui-field` lila muy claro, bordes violeta pizarra, sombra breve teñida. El verde de texto es `--tertiary-ink` (`#047857`, 5.48:1 sobre blanco); el esmeralda vivo queda para barras y rellenos.
- **Noche · visor ultravioleta**: `--ui-card` violeta profundo, `--ui-field` algo más claro, filo interior blanco al 7 %, borde primario y cian para progreso. El brillo se concentra en foco, hover y datos de avance; no en todas las superficies.
- **Contraste**: texto normal ≥4.5:1, texto grande ≥3:1, límites de campo y foco ≥3:1. El antiguo verde `#10b981` daba 2.54:1 como texto sobre blanco y el hover `#8b5cf6` con blanco 4.23:1; ambos quedan reemplazados por sus roles de tinta.
- **Movimiento**: transiciones de 200–300 ms; la entrada de las fichas es luz y borde, no un salto vertical. Todo respeta `prefers-reduced-motion`.

## Components

### Buttons

- **Forma:** cápsula (`rounded-full`), altura táctil de 44 px en tamaño default; `sm` queda para interfaz densa.
- **Primary:** violeta de activismo, filo interior de 1 px, sombra corta. Con icono final, este vive en un núcleo circular que avanza levemente en hover. En oscuro el texto es tinta profunda sobre lila luminoso.
- **Outline:** ya no es transparente: es una banda de campo con borde `--ui-field-edge`, fondo `--ui-field` y luz interior. **Ghost:** solo texto y fondo de campo en hover.
- **Estados:** `focus-visible` con anillo de 3 px + offset de 2 px; activo se hunde 1 px; disabled mantiene contraste textual al 50–55 %; loading conserva el ancho y anuncia el proceso.

### Chips

- **Style:** etiqueta de espécimen con punto `before`, borde y una esquina más cerrada. Nada de píldora genérica.
- **State:** variantes semánticas (`default`, `secondary`, `destructive`, `outline`); el color de categoría se aplica a punto o borde, nunca al texto.

### Cards / Containers

- **Ficha de observación:** componente compartido `FichaObservacion`, con `FichaMedia`, `FichaAccion`, `FichaMeta` y `FichaMetaDot`.
- **Anatomía:** imagen enmarcada con margen · cabecera de registro con fecha/autor/categoría reales · titular · resumen · pie con acción en anillo circular.
- **Superficie:** `bg-ui-card` + `border-ui-card-edge` + `--ui-inset-shadow` en reposo; hover con borde `--ui-card-edge-hover`, fondo `--ui-card-hover`, sombra `--ui-card-shadow` y trama enmascarada. No se traduce la tarjeta entera.
- **Progreso:** `MedidorFirmas`: cifra, meta, regla con marcas al 25/50/75 % y relleno verde/cian; `role=progressbar` con valores reales.

### Inputs / Fields

- **Banda de registro:** la clase `fieldControlClassName` se comparte entre `Input`, `Textarea`, `Select` y `Checkbox`. Altura de 48 px, padding horizontal 16 px, fondo `--ui-field`, borde `--ui-field-edge`, luz interior.
- **Focus:** borde primario + anillo de 3 px + superficie `background`; no se elimina el outline sin reemplazo.
- **Error / Disabled:** borde y texto semántico `destructive`, mensaje inline con `role=alert`; disabled con opacidad reducida y sin hover.
- **Agrupación:** los formularios largos usan pasos numerados (`01`, `02`, `03`) únicamente cuando el numero ordena de verdad el recorrido. El formulario de voluntariado y la creación de petición son la referencia.

### Navigation

La navegación usa labels compactos y pesados, enlaces con `rounded-full`, y el violeta para el estado activo. El header comparte el sistema de superficies y debe conservar una lectura directa en móvil, con controles táctiles suficientemente amplios.

### Petition Progress

El progreso de firmas usa `MedidorFirmas`: cifra grande en tipografía headline, meta escrita, barra de 10 px con marcas calibradas y relleno verde (día) / cian (noche). Se usa en la ficha de petición, el destacado de portada y la columna lateral del detalle.

### Ultraviolet Image

En modo oscuro, las imágenes con clase `ultraviolet-image` reciben una transición y un filtro de inversión, hue rotation, saturación y contraste. Es un recurso de identidad para comunicar la vista de abeja; debe usarse con intención en imágenes relevantes, no como filtro indiscriminado.

## Do's and Don'ts

### Do:

- **Do** usar violeta para la acción principal y verde para progreso o vida ecológica.
- **Do** usar los tokens `ui-*` para superficies, bordes y estados; no agregar `dark:` por componente.
- **Do** repetir el gesto de punta de ala y los radios anidados en fichas, campos y etiquetas.
- **Do** reservar la trama de ojo compuesto para hover/foco en una zona enmascarada.
- **Do** mantener una jerarquía fuerte entre titulares pesados, cuerpo legible y labels compactos.
- **Do** usar superficies tonales, bordes finos y sombras como señales funcionales.
- **Do** conservar el contraste y la legibilidad cuando se active la vista ultravioleta.
- **Do** diseñar las acciones de firmar, crear y explorar como pasos claros hacia la participación.

### Don't:

- **Don't** sustituir el foco en insectos por una estética animalista genérica.
- **Don't** convertir cada superficie en violeta o verde; ambos colores deben conservar valor como señales.
- **Don't** aplicar el filtro ultravioleta a toda imagen sin considerar lectura y contexto.
- **Don't** usar sombras pesadas como decoración donde una capa tonal o un borde sea suficiente.
- **Don't** sacrificar legibilidad por una apariencia tecnológica o luminosa.
- **Don't** usar `hover:bg-primary-fixed-dim` con texto blanco ni `text-tertiary` en texto pequeño sobre blanco: usar `--ui-action-hover` y `--tertiary-ink`.
- **Don't** rellenar todas las tarjetas con brillo ni aplicar la trama a toda la página.

## Portada: dirección comprometida

La portada usa una composición editorial asimétrica: el hero presenta la declaración institucional junto al ojo de abeja y la petición activa funciona como una segunda escena de observación, con la acción de firmar visible en el mismo campo. Las tarjetas secundarias son fichas de lectura —no mosaicos decorativos— y se iluminan al interactuar, sin saltar. El cian identifica vida y progreso; el violeta identifica causa, navegación y acción.
