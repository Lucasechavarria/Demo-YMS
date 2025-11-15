import { useState, useEffect } from 'react';

/**
 * Calcula la diferencia entre una fecha de inicio y la hora actual,
 * y la formatea como una cadena de texto (ej: "1h 30m").
 * @param fechaInicio La fecha y hora de inicio.
 * @returns Una cadena de texto con el tiempo transcurrido.
 */
const calcularTiempoTranscurrido = (fechaInicio: Date | string): string => {
  // Asegurarse de que tenemos un objeto Date
  const fecha = typeof fechaInicio === 'string' ? new Date(fechaInicio) : fechaInicio;

  // Validar si la fecha es correcta
  if (!fecha || isNaN(fecha.getTime())) {
    return '';
  }

  const ahora = new Date();
  const diffMs = ahora.getTime() - fecha.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  
  if (diffMins < 1) {
    return "Recién";
  }
  if (diffMins < 60) {
    return `${diffMins}m`;
  }
  
  const horas = Math.floor(diffMins / 60);
  const minutos = diffMins % 60;
  
  return `${horas}h ${minutos}m`;
};

/**
 * Hook que devuelve el tiempo transcurrido desde una fecha de inicio,
 * actualizándose cada minuto.
 * @param fechaInicio La fecha desde la que se empieza a contar.
 * @returns El tiempo transcurrido como cadena de texto.
 */
export const useTiempoTranscurrido = (fechaInicio: Date | string | null | undefined) => {
  const [tiempo, setTiempo] = useState<string>(fechaInicio ? calcularTiempoTranscurrido(fechaInicio) : '');

  useEffect(() => {
    if (!fechaInicio) {
      setTiempo('');
      return;
    }

    // Asegurarse de que la fecha es un objeto Date para el intervalo
    const fechaDate = typeof fechaInicio === 'string' ? new Date(fechaInicio) : fechaInicio;
    if (!fechaDate || isNaN(fechaDate.getTime())) {
      setTiempo('');
      return;
    }

    const timerId = setInterval(() => {
      setTiempo(calcularTiempoTranscurrido(fechaDate));
    }, 60000); // Actualizar cada minuto

    // Limpieza al desmontar
    return () => clearInterval(timerId);
  }, [fechaInicio]);

  return tiempo;
};
