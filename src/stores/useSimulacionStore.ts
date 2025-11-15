import { create } from 'zustand';
import type { EstadoSimulacion, EventoSimulacion } from '../types';
import { SIMULACION } from '../constants';
import { generarId, numeroAleatorio, seleccionarAleatorio } from '../utils';
import { useYMSStore } from './useYMSStore';

interface SimulacionState {
  estado: EstadoSimulacion;
  eventos: EventoSimulacion[];
  intervalId: ReturnType<typeof setInterval> | null;
  
  // Acciones
  iniciar: () => void;
  detener: () => void;
  pausar: () => void;
  reanudar: () => void;
  actualizarEstados: () => void;
  generarEvento: (evento: Omit<EventoSimulacion, 'id' | 'timestamp'>) => void;
  limpiarEventos: () => void;
  setIntervalo: (intervalo: number) => void;
}

export const useSimulacionStore = create<SimulacionState>((set, get) => ({
  estado: {
    activa: false,
    intervalo: SIMULACION.INTERVALO_DEFAULT,
    ultimaActualizacion: new Date(),
    eventosGenerados: 0,
    ciclosCompletados: 0,
  },
  eventos: [],
  intervalId: null,
  
  iniciar: () => {
    const { intervalId, estado } = get();
    
    // Si ya está activa, no hacer nada
    if (intervalId) return;
    
    // Crear intervalo
    const id = setInterval(() => {
      get().actualizarEstados();
    }, estado.intervalo);
    
    set({
      intervalId: id,
      estado: {
        ...estado,
        activa: true,
        ultimaActualizacion: new Date(),
      },
    });
  },
  
  detener: () => {
    const { intervalId, estado } = get();
    
    if (intervalId) {
      clearInterval(intervalId);
    }
    
    set({
      intervalId: null,
      estado: {
        ...estado,
        activa: false,
      },
    });
  },
  
  pausar: () => {
    const { intervalId, estado } = get();
    
    if (intervalId) {
      clearInterval(intervalId);
    }
    
    set({
      intervalId: null,
      estado: {
        ...estado,
        activa: false,
      },
    });
  },
  
  reanudar: () => {
    get().iniciar();
  },
  
  actualizarEstados: () => {
    const ymsStore = useYMSStore.getState();
    const { transportistas, muelles } = ymsStore;
    const { estado } = get();
    
    // Actualizar transportistas
    transportistas.forEach((transportista) => {
      // Solo actualizar si no está completado
      if (transportista.estado === 'completado') return;
      
      // Simular cambios de estado aleatorios
      const probabilidad = Math.random();
      
      // Si está en espera, puede ser asignado a un muelle
      if (transportista.estado === 'en_espera' && !transportista.muelleAsignado) {
        const muellesDisponibles = ymsStore.obtenerMuellesDisponibles();
        
        if (muellesDisponibles.length > 0 && probabilidad < 0.4) {
          const muelleAleatorio = seleccionarAleatorio(muellesDisponibles);
          ymsStore.asignarMuelle(muelleAleatorio.id, transportista.id);
          
          get().generarEvento({
            tipo: 'asignacion',
            transportistaId: transportista.id,
            muelleId: muelleAleatorio.id,
            descripcion: `Camión ${transportista.patente} asignado a ${muelleAleatorio.numero}`,
          });
        }
      }
      
      // Si está en horario, puede cambiar a retraso leve
      if (transportista.estado === 'en_horario' && probabilidad < SIMULACION.PROBABILIDAD_RETRASO) {
        ymsStore.actualizarTransportista(transportista.id, {
          estado: 'retraso_leve',
          tiempoEspera: numeroAleatorio(
            SIMULACION.RETRASO_LEVE_MIN,
            SIMULACION.RETRASO_LEVE_MAX
          ),
        });
        
        get().generarEvento({
          tipo: 'retraso',
          transportistaId: transportista.id,
          descripcion: `Retraso leve detectado en ${transportista.patente}`,
        });
      }
      
      // Si está en retraso leve, puede cambiar a retraso severo
      if (transportista.estado === 'retraso_leve' && probabilidad < 0.2) {
        ymsStore.actualizarTransportista(transportista.id, {
          estado: 'retraso_severo',
          tiempoEspera: numeroAleatorio(SIMULACION.RETRASO_SEVERO_MIN, 60),
        });
        
        get().generarEvento({
          tipo: 'retraso',
          transportistaId: transportista.id,
          descripcion: `Retraso severo en ${transportista.patente}`,
        });
      }
      
      // Si tiene muelle asignado, puede completar la operación
      if (transportista.muelleAsignado && probabilidad < 0.3) {
        ymsStore.liberarMuelle(transportista.muelleAsignado);
        
        get().generarEvento({
          tipo: 'fin_carga',
          transportistaId: transportista.id,
          muelleId: transportista.muelleAsignado,
          descripcion: `Operación completada para ${transportista.patente}`,
        });
      }
    });
    
    // Simular averías en muelles
    muelles.forEach((muelle) => {
      if (muelle.estado === 'disponible' && Math.random() < SIMULACION.PROBABILIDAD_AVERIA) {
        ymsStore.actualizarEstadoMuelle(muelle.id, 'mantenimiento');
        
        get().generarEvento({
          tipo: 'averia',
          muelleId: muelle.id,
          descripcion: `Muelle ${muelle.numero} requiere mantenimiento`,
        });
      }
      
      // Recuperar muelles en mantenimiento
      if (muelle.estado === 'mantenimiento' && Math.random() < 0.3) {
        ymsStore.actualizarEstadoMuelle(muelle.id, 'disponible');
        
        get().generarEvento({
          tipo: 'averia',
          muelleId: muelle.id,
          descripcion: `Muelle ${muelle.numero} disponible nuevamente`,
        });
      }
    });
    
    // Actualizar métricas
    ymsStore.actualizarMetricas();
    
    // Actualizar estado de simulación
    set({
      estado: {
        ...estado,
        ultimaActualizacion: new Date(),
        ciclosCompletados: estado.ciclosCompletados + 1,
      },
    });
  },
  
  generarEvento: (evento) => {
    const nuevoEvento: EventoSimulacion = {
      ...evento,
      id: generarId(),
      timestamp: new Date(),
    };
    
    set((state) => ({
      eventos: [nuevoEvento, ...state.eventos].slice(0, 50), // Mantener solo los últimos 50
      estado: {
        ...state.estado,
        eventosGenerados: state.estado.eventosGenerados + 1,
      },
    }));
  },
  
  limpiarEventos: () => {
    set({ eventos: [] });
  },
  
  setIntervalo: (intervalo) => {
    const { intervalId, estado } = get();
    
    // Si está activa, reiniciar con nuevo intervalo
    if (intervalId) {
      clearInterval(intervalId);
      
      const id = setInterval(() => {
        get().actualizarEstados();
      }, intervalo);
      
      set({
        intervalId: id,
        estado: {
          ...estado,
          intervalo,
        },
      });
    } else {
      set({
        estado: {
          ...estado,
          intervalo,
        },
      });
    }
  },
}));
