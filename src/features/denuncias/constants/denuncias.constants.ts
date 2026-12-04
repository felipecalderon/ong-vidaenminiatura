export const TIPOS_INVERTEBRADO = [
  {
    value: "POLINIZADORES",
    label: "Polinizadores",
    examples: "Abejas, abejorros, mariposas, sírfidos",
  },
  {
    value: "ARACNIDOS",
    label: "Arácnidos",
    examples: "Tarántulas, arañas, escorpiones",
  },
  {
    value: "INSECTOS",
    label: "Insectos en general",
    examples: "Escarabajos, hormigas, mantis, grillos",
  },
  {
    value: "INVERTEBRADOS_ACUATICOS",
    label: "Invertebrados acuáticos o marinos",
    examples: "Cangrejos, pulpos, corales, erizos",
  },
  {
    value: "MOLUSCOS_ANELIDOS",
    label: "Moluscos o anélidos",
    examples: "Caracoles, babosas, lombrices",
  },
  {
    value: "OTRO_NO_SEGURO",
    label: "Otro / No estoy seguro",
    examples: "Puedes intentar describirlo en el siguiente paso",
  },
] as const;

export const MOTIVOS_DENUNCIA = [
  {
    value: "VENTA_TRAFICO_ILEGAL",
    label: "Venta, tráfico o tenencia ilegal",
    examples: "Mascotas exóticas, coleccionismo sin permisos",
  },
  {
    value: "MALTRATO_CRUELDAD",
    label: "Maltrato físico directo o crueldad",
    examples:
      "Aplastamiento intencional, peleas, mutilación, contenido en redes",
  },
  {
    value: "DESTRUCCION_HABITAT_NIDOS",
    label: "Destrucción de hábitat o nidos",
    examples: "Tala, quema, remoción ilegal de colmenas o hormigueros",
  },
  {
    value: "USO_INDEBIDO_PESTICIDAS",
    label: "Uso indebido de pesticidas o envenenamiento masivo",
    examples: "Fumigación indiscriminada en zonas de polinizadores",
  },
  {
    value: "EXHIBICION_EXPLOTACION_COMERCIAL",
    label: "Exhibición o explotación comercial indebida",
    examples: "Uso comercial sin resguardo o condiciones adecuadas",
  },
  {
    value: "OTRO",
    label: "Otro motivo",
    examples: "Situación no contemplada en las categorías anteriores",
  },
] as const;

export const NIVELES_URGENCIA = [
  {
    value: "URGENTE_EN_CURSO",
    label: "Urgente",
    description:
      "Está ocurriendo ahora mismo o los seres vivos corren peligro inminente.",
    tone: "urgent",
  },
  {
    value: "PREVENTIVO_CONTINUO",
    label: "Preventivo",
    description:
      "Es una situación recurrente (ej. una tienda que vende especies en peligro).",
    tone: "ongoing",
  },
  {
    value: "HECHO_PASADO",
    label: "Hecho pasado",
    description:
      "Ya ocurrió o es un asunto leve, pero hay evidencia para investigar.",
    tone: "past",
  },
] as const;

export const TIPOS_UBICACION = [
  {
    value: "ESPACIO_FISICO",
    label: "Espacio físico",
    description: "Vía pública, área natural, propiedad privada o comercio",
    placeholder: "Ej: Av. Providencia 1234, Santiago o -33.426, -70.617",
    fieldLabel: "Dirección, comuna/ciudad o coordenadas",
  },
  {
    value: "ENTORNO_DIGITAL",
    label: "Entorno digital",
    description: "Redes sociales, marketplace o sitio web",
    placeholder: "Ej: https://instagram.com/usuario o @cuenta_vendedora",
    fieldLabel: "Enlace (URL) o nombre de usuario/perfil",
  },
] as const;

export const PASOS_DENUNCIA = [
  {
    id: 1,
    titulo: "El hecho",
    subtitulo: "Clasificación y urgencia",
  },
  {
    id: 2,
    titulo: "Lugar y pruebas",
    subtitulo: "Contexto, relato y evidencias",
  },
  {
    id: 3,
    titulo: "Tus datos",
    subtitulo: "Privacidad y envío",
  },
] as const;

export const MAX_RELATO_CARACTERES = 500;
export const MAX_EVIDENCIAS_ARCHIVOS = 8;
export const TAMANO_MAXIMO_VIDEO_BYTES = 50 * 1024 * 1024;
export const TAMANO_MAXIMO_DOCUMENTO_BYTES = 10 * 1024 * 1024;

export const FORMATOS_VIDEO_PERMITIDOS = [
  "video/mp4",
  "video/webm",
  "video/quicktime",
  "video/x-msvideo",
] as const;

export const FORMATOS_DOCUMENTO_PERMITIDOS = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "text/plain",
] as const;

export const ESTADOS_DENUNCIA = [
  {
    value: "RECIBIDA",
    label: "Recibida",
  },
  {
    value: "EN_REVISION",
    label: "En revisión",
  },
  {
    value: "EN_INVESTIGACION",
    label: "En investigación",
  },
  {
    value: "RESUELTA",
    label: "Resuelta",
  },
  {
    value: "ARCHIVADA",
    label: "Archivada",
  },
] as const;

export const CARPETA_CLOUDINARY_DENUNCIAS = "insectos-vivos/denuncias";
