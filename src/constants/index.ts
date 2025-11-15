import type { EstadoTransportista, EstadoMuelle, TipoOperacion, Prioridad } from '../types';

// ============================================
// CONFIGURACIÓN GENERAL
// ============================================

export const APP_NAME = 'Folkode Logistics';
export const APP_VERSION = '1.0.0';
export const APP_DESCRIPTION = 'Sistema de Gestión de Patio y Turnos';

// ============================================
// COLORES DEL SISTEMA
// ============================================

export const COLORES = {
  primary: '#2c446b',
  secondary: '#f4f4f4',
  success: '#43d17e',
  warning: '#f8a300',
  danger: '#e63946',
  info: '#3b82f6',
  gray: {
    50: '#fafafa',
    100: '#f4f4f4',
    200: '#e4e4e7',
    300: '#d4d4d8',
    400: '#a1a1aa',
    500: '#71717a',
    600: '#52525b',
    700: '#3f3f46',
    800: '#27272a',
    900: '#18181b',
  },
} as const;

// ============================================
// ESTADOS Y SUS COLORES
// ============================================

export const COLORES_ESTADO_TRANSPORTISTA: Record<EstadoTransportista, string> = {
  en_horario: COLORES.success,
  retraso_leve: COLORES.warning,
  retraso_severo: COLORES.danger,
  completado: COLORES.info,
  en_espera: COLORES.gray[400],
};

export const COLORES_ESTADO_MUELLE: Record<EstadoMuelle, string> = {
  disponible: COLORES.success,
  ocupado: COLORES.warning,
  mantenimiento: COLORES.danger,
};

export const LABELS_ESTADO_TRANSPORTISTA: Record<EstadoTransportista, string> = {
  en_horario: 'En Horario',
  retraso_leve: 'Retraso Leve',
  retraso_severo: 'Retraso Severo',
  completado: 'Completado',
  en_espera: 'En Espera',
};

export const LABELS_ESTADO_MUELLE: Record<EstadoMuelle, string> = {
  disponible: 'Disponible',
  ocupado: 'Ocupado',
  mantenimiento: 'Mantenimiento',
};

export const LABELS_TIPO_OPERACION: Record<TipoOperacion, string> = {
  carga: 'Carga',
  descarga: 'Descarga',
  carga_y_descarga: 'Carga y Descarga',
};

export const LABELS_PRIORIDAD: Record<Prioridad, string> = {
  normal: 'Normal',
  alta: 'Alta',
  critica: 'Crítica',
};

// ============================================
// CONFIGURACIÓN DE SIMULACIÓN
// ============================================

export const SIMULACION = {
  INTERVALO_DEFAULT: 10000, // 10 segundos
  INTERVALO_MIN: 5000, // 5 segundos
  INTERVALO_MAX: 30000, // 30 segundos
  PROBABILIDAD_RETRASO: 0.3, // 30% de probabilidad
  PROBABILIDAD_AVERIA: 0.05, // 5% de probabilidad
  TIEMPO_OPERACION_MIN: 15, // minutos
  TIEMPO_OPERACION_MAX: 45, // minutos
  RETRASO_LEVE_MIN: 10, // minutos
  RETRASO_LEVE_MAX: 20, // minutos
  RETRASO_SEVERO_MIN: 30, // minutos
} as const;

// ============================================
// CONFIGURACIÓN DE MUELLES
// ============================================

export const MUELLES_DEFAULT = [
  {
    id: 'M1',
    numero: 'M1',
    estado: 'disponible' as EstadoMuelle,
    tipoCompatible: 'ambos' as const,
    capacidadMaxima: 25000,
    equipamiento: ['Montacargas', 'Rampa hidráulica', 'Báscula'],
  },
  {
    id: 'M2',
    numero: 'M2',
    estado: 'disponible' as EstadoMuelle,
    tipoCompatible: 'carga' as TipoOperacion,
    capacidadMaxima: 20000,
    equipamiento: ['Montacargas', 'Rampa hidráulica'],
  },
  {
    id: 'M3',
    numero: 'M3',
    estado: 'disponible' as EstadoMuelle,
    tipoCompatible: 'descarga' as TipoOperacion,
    capacidadMaxima: 20000,
    equipamiento: ['Montacargas', 'Scanner de códigos'],
  },
  {
    id: 'M4',
    numero: 'M4',
    estado: 'disponible' as EstadoMuelle,
    tipoCompatible: 'ambos' as const,
    capacidadMaxima: 25000,
    equipamiento: ['Montacargas', 'Rampa hidráulica', 'Báscula', 'Cámara frigorífica'],
  },
  {
    id: 'M5',
    numero: 'M5',
    estado: 'disponible' as EstadoMuelle,
    tipoCompatible: 'carga' as TipoOperacion,
    capacidadMaxima: 18000,
    equipamiento: ['Montacargas', 'Scanner de códigos'],
  },
  {
    id: 'M6',
    numero: 'M6',
    estado: 'disponible' as EstadoMuelle,
    tipoCompatible: 'descarga' as TipoOperacion,
    capacidadMaxima: 22000,
    equipamiento: ['Montacargas', 'Rampa hidráulica', 'Báscula'],
  },
] as const;

// ============================================
// CONFIGURACIÓN DE HORARIOS
// ============================================

export const HORARIOS = {
  HORA_INICIO: 6, // 6:00 AM
  HORA_FIN: 22, // 10:00 PM
  INTERVALO_TURNOS: 30, // minutos
  CAPACIDAD_POR_TURNO: 3, // camiones por turno
} as const;

// ============================================
// CONFIGURACIÓN DE NOTIFICACIONES
// ============================================

export const NOTIFICACIONES = {
  DURACION_DEFAULT: 5000, // 5 segundos
  DURACION_SUCCESS: 3000, // 3 segundos
  DURACION_ERROR: 7000, // 7 segundos
  MAX_NOTIFICACIONES: 5,
  POSICION: 'top-right' as const,
} as const;

// ============================================
// RUTAS DE NAVEGACIÓN
// ============================================

export const RUTAS = {
  HOME: '/',
  TURNOS: '/turnos',
  MUELLES: '/muelles',
  PATIO: '/patio',
  ESTADISTICAS: '/estadisticas',
  TRANSPORTISTAS: '/transportistas',
  PORTERIA: '/porteria',
  CONFIGURACION: '/configuracion',
} as const;

// ============================================
// CONFIGURACIÓN DE PATIO
// ============================================

export const PATIO = {
  FILAS: 6,
  COLUMNAS: 8,
  ZONAS: ['A', 'B', 'C', 'D'],
  CAPACIDAD_TOTAL: 48,
} as const;

// ============================================
// MENSAJES DEL SISTEMA
// ============================================

export const MENSAJES = {
  TURNO_CREADO: 'Turno reservado exitosamente',
  TURNO_CANCELADO: 'Turno cancelado',
  MUELLE_ASIGNADO: 'Camión asignado al muelle',
  MUELLE_LIBERADO: 'Muelle liberado',
  SIMULACION_INICIADA: 'Simulación iniciada',
  SIMULACION_DETENIDA: 'Simulación detenida',
  CONFIGURACION_GUARDADA: 'Configuración guardada',
  ERROR_GENERICO: 'Ha ocurrido un error',
  CAMPO_REQUERIDO: 'Este campo es requerido',
  FORMATO_INVALIDO: 'Formato inválido',
  HORARIO_NO_DISPONIBLE: 'Horario no disponible',
  MUELLE_NO_DISPONIBLE: 'Muelle no disponible',
} as const;

// ============================================
// CONFIGURACIÓN DE ANIMACIONES
// ============================================

export const ANIMACIONES = {
  DURACION_CORTA: 0.2,
  DURACION_MEDIA: 0.3,
  DURACION_LARGA: 0.5,
  EASE_DEFAULT: 'easeInOut',
  EASE_BOUNCE: 'anticipate',
} as const;

// ============================================
// BREAKPOINTS RESPONSIVE
// ============================================

export const BREAKPOINTS = {
  SM: 640,
  MD: 768,
  LG: 1024,
  XL: 1280,
  '2XL': 1536,
} as const;

// ============================================
// CONFIGURACIÓN DE GRÁFICOS
// ============================================

export const GRAFICOS = {
  COLORES_PALETTE: [
    COLORES.primary,
    COLORES.success,
    COLORES.warning,
    COLORES.danger,
    COLORES.info,
    '#8b5cf6',
    '#ec4899',
    '#14b8a6',
  ],
  ALTURA_DEFAULT: 300,
  MARGEN_DEFAULT: { top: 20, right: 30, left: 20, bottom: 20 },
} as const;

// ============================================
// STORAGE KEYS
// ============================================

export const STORAGE_KEYS = {
  CONFIGURACION: 'yms_configuracion',
  TRANSPORTISTAS: 'yms_transportistas',
  MUELLES: 'yms_muelles',
  TEMA: 'yms_tema',
  IDIOMA: 'yms_idioma',
} as const;

// ============================================
// VALIDACIONES
// ============================================

export const VALIDACIONES = {
  PATENTE_REGEX: /^(?:[A-Z]{3}\s?\d{3}|[A-Z]{2}\s?\d{3}\s?[A-Z]{2})$/,
  NOMBRE_MIN_LENGTH: 3,
  NOMBRE_MAX_LENGTH: 50,
  EMPRESA_MIN_LENGTH: 3,
  EMPRESA_MAX_LENGTH: 100,
  OBSERVACIONES_MAX_LENGTH: 500,
} as const;
