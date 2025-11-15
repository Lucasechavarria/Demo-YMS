import { useState, useCallback } from 'react';

export interface ErroresValidacion {
  [key: string]: string;
}

export interface CampoValidacion {
  requerido?: boolean;
  minLength?: number;
  maxLength?: number;
  pattern?: RegExp;
  mensaje?: string;
  validador?: (valor: unknown) => boolean | string;
}

export interface ConfiguracionValidacion {
  [key: string]: CampoValidacion;
}

export const useValidacion = <T extends Record<string, unknown>>(
  configuracion: ConfiguracionValidacion
) => {
  const [errores, setErrores] = useState<ErroresValidacion>({});

  const validar = useCallback((datos: T): boolean => {
    const nuevosErrores: ErroresValidacion = {};

    Object.keys(configuracion).forEach((campo) => {
      const valor = datos[campo];
      const config = configuracion[campo];
      let error: string | null = null;

      // Validar requerido
      if (config.requerido && (valor === undefined || valor === null || valor === '')) {
        error = config.mensaje || `${campo} es requerido`;
      }

      // Validar minLength
      if (!error && config.minLength && typeof valor === 'string' && valor.length < config.minLength) {
        error = config.mensaje || `${campo} debe tener al menos ${config.minLength} caracteres`;
      }

      // Validar maxLength
      if (!error && config.maxLength && typeof valor === 'string' && valor.length > config.maxLength) {
        error = config.mensaje || `${campo} no puede exceder ${config.maxLength} caracteres`;
      }

      // Validar patrón
      if (!error && config.pattern && typeof valor === 'string' && !config.pattern.test(valor)) {
        error = config.mensaje || `${campo} tiene un formato inválido`;
      }

      // Validador personalizado
      if (!error && config.validador) {
        const resultado = config.validador(valor);
        if (resultado !== true) {
          error = typeof resultado === 'string' ? resultado : `${campo} es inválido`;
        }
      }

      if (error) {
        nuevosErrores[campo] = error;
      }
    });

    setErrores(nuevosErrores);
    return Object.keys(nuevosErrores).length === 0;
  }, [configuracion]);

  const limpiar = useCallback(() => {
    setErrores({});
  }, []);

  const agregarError = useCallback((campo: string, mensaje: string) => {
    setErrores((prev) => ({
      ...prev,
      [campo]: mensaje,
    }));
  }, []);

  const limpiarError = useCallback((campo: string) => {
    setErrores((prev) => {
      const nuevos = { ...prev };
      delete nuevos[campo];
      return nuevos;
    });
  }, []);

  return {
    errores,
    validar,
    limpiar,
    agregarError,
    limpiarError,
    tieneErrores: Object.keys(errores).length > 0,
  };
};

// Validadores comunes
export const validadores = {
  email: (valor: unknown) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(String(valor)) || 'Email inválido';
  },

  patente: (valor: unknown) => {
    const regex = /^[A-Z]{3}\d{4}$/;
    return regex.test(String(valor)) || 'Patente debe ser XXX#### (ej: ABC1234)';
  },

  telefono: (valor: unknown) => {
    const regex = /^\d{10}$/;
    return regex.test(String(valor).replace(/\D/g, '')) || 'Teléfono debe tener 10 dígitos';
  },

  numero: (valor: unknown) => {
    return !isNaN(Number(valor)) || 'Debe ser un número válido';
  },

  url: (valor: unknown) => {
    try {
      new URL(String(valor));
      return true;
    } catch {
      return 'URL inválida';
    }
  },

  fecha: (valor: unknown) => {
    const fecha = new Date(String(valor));
    return !isNaN(fecha.getTime()) || 'Fecha inválida';
  },

  minValue: (min: number) => (valor: unknown) => {
    return Number(valor) >= min || `El valor debe ser mayor o igual a ${min}`;
  },

  maxValue: (max: number) => (valor: unknown) => {
    return Number(valor) <= max || `El valor debe ser menor o igual a ${max}`;
  },

  minItems: (min: number) => (valor: unknown) => {
    return Array.isArray(valor) && valor.length >= min || `Debe seleccionar al menos ${min} elemento(s)`;
  },
};
