import { useEffect } from 'react';
import { useYMSStore } from '../stores';
import { generarNumeroReferencia, generarPatente } from '../utils';

export const useDatosDemo = () => {
  const { transportistas, agregarTransportista } = useYMSStore();

  useEffect(() => {
    // Solo agregar datos demo si no hay transportistas
    if (transportistas.length === 0) {
      const ahora = new Date();
      
      // Crear algunos transportistas de ejemplo
      const datosDemo = [
        {
          nombre: 'Juan Pérez',
          empresa: 'Transportes Rápidos SA',
          patente: generarPatente(),
          tipoOperacion: 'carga' as const,
          fechaHora: new Date(ahora.getTime() + 30 * 60000), // +30 min
          estado: 'en_espera' as const,
          numeroReferencia: generarNumeroReferencia(),
          prioridad: 'normal' as const,
        },
        {
          nombre: 'María González',
          empresa: 'Logística del Sur',
          patente: generarPatente(),
          tipoOperacion: 'descarga' as const,
          fechaHora: new Date(ahora.getTime() + 60 * 60000), // +1 hora
          estado: 'en_espera' as const,
          numeroReferencia: generarNumeroReferencia(),
          prioridad: 'alta' as const,
        },
        {
          nombre: 'Carlos Rodríguez',
          empresa: 'Express Cargo',
          patente: generarPatente(),
          tipoOperacion: 'carga' as const,
          fechaHora: new Date(ahora.getTime() - 15 * 60000), // -15 min (retraso leve)
          estado: 'retraso_leve' as const,
          numeroReferencia: generarNumeroReferencia(),
          prioridad: 'normal' as const,
        },
        {
          nombre: 'Ana Martínez',
          empresa: 'Transportes del Norte',
          patente: generarPatente(),
          tipoOperacion: 'descarga' as const,
          fechaHora: new Date(ahora.getTime() + 120 * 60000), // +2 horas
          estado: 'en_espera' as const,
          numeroReferencia: generarNumeroReferencia(),
          prioridad: 'normal' as const,
        },
        {
          nombre: 'Roberto Silva',
          empresa: 'Carga Pesada Ltda',
          patente: generarPatente(),
          tipoOperacion: 'carga' as const,
          fechaHora: new Date(ahora.getTime() + 90 * 60000), // +1.5 horas
          estado: 'en_espera' as const,
          numeroReferencia: generarNumeroReferencia(),
          prioridad: 'critica' as const,
        },
      ];

      datosDemo.forEach((dato) => {
        agregarTransportista(dato);
      });
    }
  }, [transportistas.length, agregarTransportista]);
};
