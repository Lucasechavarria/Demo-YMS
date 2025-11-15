import type { EstadoTransportista, Muelle } from '../types';
import { SIMULACION, VALIDACIONES } from '../constants';

// ============================================
// UTILIDADES DE FECHA Y HORA
// ============================================

export const formatearFecha = (fecha: Date): string => {
  return new Intl.DateTimeFormat('es-ES', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(fecha);
};

export const formatearHora = (fecha: Date): string => {
  return new Intl.DateTimeFormat('es-ES', {
    hour: '2-digit',
    minute: '2-digit',
  }).format(fecha);
};

export const formatearFechaHora = (fecha: Date): string => {
  return new Intl.DateTimeFormat('es-ES', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(fecha);
};

export const obtenerDiferenciaMinutos = (fecha1: Date, fecha2: Date): number => {
  return Math.floor((fecha2.getTime() - fecha1.getTime()) / (1000 * 60));
};

export const agregarMinutos = (fecha: Date, minutos: number): Date => {
  return new Date(fecha.getTime() + minutos * 60000);
};

// ============================================
// UTILIDADES DE ESTADO
// ============================================

export const calcularEstadoTransportista = (
  horaEsperada: Date,
  horaActual: Date = new Date()
): EstadoTransportista => {
  const diferenciaMinutos = obtenerDiferenciaMinutos(horaEsperada, horaActual);

  if (diferenciaMinutos <= 0) {
    return 'en_horario';
  } else if (diferenciaMinutos <= SIMULACION.RETRASO_LEVE_MAX) {
    return 'retraso_leve';
  } else {
    return 'retraso_severo';
  }
};

export const obtenerColorEstado = (estado: EstadoTransportista): string => {
  const colores: Record<EstadoTransportista, string> = {
    en_horario: '#43d17e',
    retraso_leve: '#f8a300',
    retraso_severo: '#e63946',
    completado: '#3b82f6',
    en_espera: '#a1a1aa',
  };
  return colores[estado];
};

export const obtenerColorEstadoMuelle = (estado: Muelle['estado']): string => {
  const colores: Record<Muelle['estado'], string> = {
    disponible: '#43d17e',
    ocupado: '#f8a300',
    mantenimiento: '#e63946',
  };
  return colores[estado];
};

// ============================================
// UTILIDADES DE GENERACIÓN DE DATOS
// ============================================

export const generarId = (): string => {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

export const generarNumeroReferencia = (): string => {
  const prefijo = 'YMS';
  const numero = Math.floor(Math.random() * 999999)
    .toString()
    .padStart(6, '0');
  return `${prefijo}-${numero}`;
};

export const generarPatente = (): string => {
  const letras = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const numeros = '0123456789';

  const letra1 = letras[Math.floor(Math.random() * letras.length)];
  const letra2 = letras[Math.floor(Math.random() * letras.length)];
  const letra3 = letras[Math.floor(Math.random() * letras.length)];

  const num1 = numeros[Math.floor(Math.random() * numeros.length)];
  const num2 = numeros[Math.floor(Math.random() * numeros.length)];
  const num3 = numeros[Math.floor(Math.random() * numeros.length)];
  const num4 = numeros[Math.floor(Math.random() * numeros.length)];

  return `${letra1}${letra2}${letra3}${num1}${num2}${num3}${num4}`;
};

// ============================================
// UTILIDADES DE NÚMEROS
// ============================================

export const formatearNumero = (numero: number, decimales: number = 0): string => {
  return new Intl.NumberFormat('es-ES', {
    minimumFractionDigits: decimales,
    maximumFractionDigits: decimales,
  }).format(numero);
};

export const formatearPorcentaje = (valor: number): string => {
  return `${formatearNumero(valor, 1)}%`;
};

export const redondear = (numero: number, decimales: number = 2): number => {
  return Math.round(numero * Math.pow(10, decimales)) / Math.pow(10, decimales);
};

export const numeroAleatorio = (min: number, max: number): number => {
  return Math.floor(Math.random() * (max - min + 1)) + min;
};

export const numeroAleatorioDecimal = (min: number, max: number): number => {
  return Math.random() * (max - min) + min;
};

// ============================================
// UTILIDADES DE ARRAYS
// ============================================

export const seleccionarAleatorio = <T>(array: T[]): T => {
  return array[Math.floor(Math.random() * array.length)];
};

export const mezclarArray = <T>(array: T[]): T[] => {
  const resultado = [...array];
  for (let i = resultado.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [resultado[i], resultado[j]] = [resultado[j], resultado[i]];
  }
  return resultado;
};

export const agruparPor = <T>(array: T[], key: keyof T): Record<string, T[]> => {
  return array.reduce((resultado, item) => {
    const grupo = String(item[key]);
    if (!resultado[grupo]) {
      resultado[grupo] = [];
    }
    resultado[grupo].push(item);
    return resultado;
  }, {} as Record<string, T[]>);
};

// ============================================
// UTILIDADES DE VALIDACIÓN
// ============================================

export const validarPatente = (patente: string): boolean => {
  return VALIDACIONES.PATENTE_REGEX.test(patente);
};

export const validarEmail = (email: string): boolean => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};

export const validarTextoNoVacio = (texto: string): boolean => {
  return texto.trim().length > 0;
};

export const validarRangoNumero = (numero: number, min: number, max: number): boolean => {
  return numero >= min && numero <= max;
};

// ============================================
// UTILIDADES DE STORAGE
// ============================================

export const guardarEnStorage = <T>(key: string, valor: T): void => {
  try {
    const valorSerializado = JSON.stringify(valor);
    localStorage.setItem(key, valorSerializado);
  } catch (error) {
    console.error('Error al guardar en localStorage:', error);
  }
};

export const obtenerDeStorage = <T>(key: string, valorDefault: T): T => {
  try {
    const valorSerializado = localStorage.getItem(key);
    if (valorSerializado === null) {
      return valorDefault;
    }
    return JSON.parse(valorSerializado) as T;
  } catch (error) {
    console.error('Error al obtener de localStorage:', error);
    return valorDefault;
  }
};

export const eliminarDeStorage = (key: string): void => {
  try {
    localStorage.removeItem(key);
  } catch (error) {
    console.error('Error al eliminar de localStorage:', error);
  }
};

export const limpiarStorage = (): void => {
  try {
    localStorage.clear();
  } catch (error) {
    console.error('Error al limpiar localStorage:', error);
  }
};

// ============================================
// UTILIDADES DE CÁLCULO DE MÉTRICAS
// ============================================

export const calcularEficiencia = (
  operacionesCompletadas: number,
  operacionesTotales: number
): number => {
  if (operacionesTotales === 0) return 0;
  return redondear((operacionesCompletadas / operacionesTotales) * 100, 1);
};

export const calcularPromedio = (valores: number[]): number => {
  if (valores.length === 0) return 0;
  const suma = valores.reduce((acc, val) => acc + val, 0);
  return redondear(suma / valores.length, 2);
};

export const calcularOcupacionMuelles = (muelles: Muelle[]): number => {
  const muellesOcupados = muelles.filter((m) => m.estado === 'ocupado').length;
  return redondear((muellesOcupados / muelles.length) * 100, 1);
};

export const calcularThroughput = (
  camionesAtendidos: number,
  horasOperacion: number
): number => {
  if (horasOperacion === 0) return 0;
  return redondear(camionesAtendidos / horasOperacion, 2);
};

// ============================================
// UTILIDADES DE TEXTO
// ============================================

export const capitalizar = (texto: string): string => {
  return texto.charAt(0).toUpperCase() + texto.slice(1).toLowerCase();
};

export const truncar = (texto: string, longitud: number): string => {
  if (texto.length <= longitud) return texto;
  return texto.substring(0, longitud) + '...';
};

export const slugify = (texto: string): string => {
  return texto
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
};

// ============================================
// UTILIDADES DE CLASE CSS
// ============================================

export const cn = (...clases: (string | undefined | null | false)[]): string => {
  return clases.filter(Boolean).join(' ');
};

// ============================================
// UTILIDADES DE DEBOUNCE Y THROTTLE
// ============================================

export const debounce = <T extends (...args: unknown[]) => void>(
  func: T,
  delay: number
): ((...args: Parameters<T>) => void) => {
  let timeoutId: ReturnType<typeof setTimeout>;
  return (...args: Parameters<T>) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), delay);
  };
};

export const throttle = <T extends (...args: unknown[]) => void>(
  func: T,
  limit: number
): ((...args: Parameters<T>) => void) => {
  let inThrottle: boolean;
  return (...args: Parameters<T>) => {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => { inThrottle = false; }, limit);
    }
  };
};

// ============================================
// UTILIDADES DE SONIDO
// ============================================

export const reproducirSonido = (tipo: 'success' | 'warning' | 'error'): void => {
  const frecuencias: Record<string, number> = {
    success: 800,
    warning: 600,
    error: 400,
  };

  try {
    const audioContext = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    oscillator.frequency.value = frecuencias[tipo];
    oscillator.type = 'sine';

    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);

    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.3);
  } catch (error) {
    console.error('Error al reproducir sonido:', error);
  }
};
