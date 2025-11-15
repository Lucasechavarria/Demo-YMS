import { create } from 'zustand';
import type { Transportista, Muelle, MetricasPatio } from '../types';
import { MUELLES_DEFAULT, STORAGE_KEYS } from '../constants';
import { 
  generarId, 
  calcularEficiencia, 
  calcularOcupacionMuelles,
  calcularPromedio,
  guardarEnStorage,
  obtenerDeStorage
} from '../utils';

// Helper function to determine zone based on coordinates
const determinarZona = (x: number, _y: number): string => {
  if (x < 250) return 'A';
  if (x < 500) return 'B';
  if (x < 750) return 'C';
  return 'D';
};

interface YMSState {
  // Estado
  transportistas: Transportista[];
  muelles: Muelle[];
  metricas: MetricasPatio;
  
  // Acciones de Transportistas
  agregarTransportista: (transportista: Omit<Transportista, 'id'>) => void;
  actualizarTransportista: (id: string, datos: Partial<Transportista>) => void;
  eliminarTransportista: (id: string) => void;
  obtenerTransportista: (id: string) => Transportista | undefined;
  obtenerTransportistasPorEstado: (estado: Transportista['estado']) => Transportista[];
  actualizarPosicionPatioTransportista: (transportistaId: string, x: number, y: number) => void;
  
  // Acciones de Muelles
  asignarMuelle: (muelleId: string, transportistaId: string) => void;
  liberarMuelle: (muelleId: string) => void;
  actualizarEstadoMuelle: (muelleId: string, estado: Muelle['estado']) => void;
  ponerEnMantenimiento: (muelleId: string, motivo: string) => void;
  obtenerMuellesDisponibles: () => Muelle[];
  
  // Acciones de Métricas
  actualizarMetricas: () => void;
  
  // Utilidades
  inicializarDatos: () => void;
  resetearDatos: () => void;
}

const calcularMetricas = (transportistas: Transportista[], muelles: Muelle[]): MetricasPatio => {
  const camionesEnEspera = transportistas.filter(t => t.estado === 'en_espera').length;
  const camionesAtendidos = transportistas.filter(t => t.estado === 'completado').length;
  const turnosRetrasados = transportistas.filter(
    t => t.estado === 'retraso_leve' || t.estado === 'retraso_severo'
  ).length;
  
  const totalCamionesHoy = transportistas.length;
  const eficienciaPatio = calcularEficiencia(camionesAtendidos, totalCamionesHoy);
  
  const tiemposEspera = transportistas
    .filter(t => t.tiempoEspera !== undefined)
    .map(t => t.tiempoEspera!);
  const tiempoPromedioEspera = calcularPromedio(tiemposEspera);
  
  const tiemposCarga = transportistas
    .filter(t => t.tiempoOperacion !== undefined)
    .map(t => t.tiempoOperacion!);
  const tiempoPromedioCarga = calcularPromedio(tiemposCarga);
  
  const ocupacionMuelles = calcularOcupacionMuelles(muelles);
  
  const horasOperacion = 16; // 6 AM a 10 PM
  const throughputHorario = camionesAtendidos / horasOperacion;
  
  const tiempoPromedioTotal = tiempoPromedioEspera + tiempoPromedioCarga;
  
  return {
    camionesEnEspera,
    camionesAtendidos,
    turnosRetrasados,
    eficienciaPatio,
    tiempoPromedioEspera,
    tiempoPromedioCarga,
    ocupacionMuelles,
    throughputHorario,
    totalCamionesHoy,
    tiempoPromedioTotal,
  };
};

export const useYMSStore = create<YMSState>((set, get) => ({
  // Estado inicial
  transportistas: [],
  muelles: MUELLES_DEFAULT.map(m => ({ ...m })),
  metricas: {
    camionesEnEspera: 0,
    camionesAtendidos: 0,
    turnosRetrasados: 0,
    eficienciaPatio: 0,
    tiempoPromedioEspera: 0,
    tiempoPromedioCarga: 0,
    ocupacionMuelles: 0,
    throughputHorario: 0,
    totalCamionesHoy: 0,
    tiempoPromedioTotal: 0,
  },
  
  // Acciones de Transportistas
  agregarTransportista: (transportista) => {
    const nuevoTransportista: Transportista = {
      ...transportista,
      id: generarId(),
      ultimoCambioEstado: new Date(),
    };
    
    set((state) => {
      const nuevosTransportistas = [...state.transportistas, nuevoTransportista];
      guardarEnStorage(STORAGE_KEYS.TRANSPORTISTAS, nuevosTransportistas);
      
      return {
        transportistas: nuevosTransportistas,
        metricas: calcularMetricas(nuevosTransportistas, state.muelles),
      };
    });
  },
  
  actualizarTransportista: (id, datos) => {
    set((state) => {
      const nuevosTransportistas = state.transportistas.map((t) =>
        t.id === id ? { ...t, ...datos, ultimoCambioEstado: new Date() } : t
      );
      guardarEnStorage(STORAGE_KEYS.TRANSPORTISTAS, nuevosTransportistas);
      
      return {
        transportistas: nuevosTransportistas,
        metricas: calcularMetricas(nuevosTransportistas, state.muelles),
      };
    });
  },
  
  eliminarTransportista: (id) => {
    set((state) => {
      const nuevosTransportistas = state.transportistas.filter((t) => t.id !== id);
      guardarEnStorage(STORAGE_KEYS.TRANSPORTISTAS, nuevosTransportistas);
      
      return {
        transportistas: nuevosTransportistas,
        metricas: calcularMetricas(nuevosTransportistas, state.muelles),
      };
    });
  },
  
  obtenerTransportista: (id) => {
    return get().transportistas.find((t) => t.id === id);
  },
  
  obtenerTransportistasPorEstado: (estado) => {
    return get().transportistas.filter((t) => t.estado === estado);
  },
  
  actualizarPosicionPatioTransportista: (transportistaId, x, y) => {
    set((state) => {
      const nuevosTransportistas = state.transportistas.map((t) =>
        t.id === transportistaId
          ? { ...t, posicionPatio: { x, y, zona: determinarZona(x, y) } }
          : t
      );
      guardarEnStorage(STORAGE_KEYS.TRANSPORTISTAS, nuevosTransportistas);
      
      return {
        transportistas: nuevosTransportistas,
        metricas: calcularMetricas(nuevosTransportistas, state.muelles),
      };
    });
  },
  
  // Acciones de Muelles
  asignarMuelle: (muelleId, transportistaId) => {
    set((state) => {
      const nuevosMuelles = state.muelles.map((m) =>
        m.id === muelleId
          ? { ...m, estado: 'ocupado' as const, camionAsignado: transportistaId, ultimoCambioEstado: new Date() }
          : m
      );
      
      const nuevosTransportistas = state.transportistas.map((t) =>
        t.id === transportistaId
          ? { ...t, muelleAsignado: muelleId, estado: 'en_horario' as const, ultimoCambioEstado: new Date() }
          : t
      );
      
      guardarEnStorage(STORAGE_KEYS.MUELLES, nuevosMuelles);
      guardarEnStorage(STORAGE_KEYS.TRANSPORTISTAS, nuevosTransportistas);
      
      return {
        muelles: nuevosMuelles,
        transportistas: nuevosTransportistas,
        metricas: calcularMetricas(nuevosTransportistas, nuevosMuelles),
      };
    });
  },
  
  liberarMuelle: (muelleId) => {
    set((state) => {
      const muelle = state.muelles.find((m) => m.id === muelleId);
      const transportistaId = muelle?.camionAsignado;
      
      const nuevosMuelles = state.muelles.map((m) =>
        m.id === muelleId
          ? { ...m, estado: 'disponible' as const, camionAsignado: undefined, ultimoCambioEstado: new Date() }
          : m
      );
      
      const nuevosTransportistas = state.transportistas.map((t) =>
        t.id === transportistaId
          ? { ...t, estado: 'completado' as const, horaSalida: new Date(), ultimoCambioEstado: new Date() }
          : t
      );
      
      guardarEnStorage(STORAGE_KEYS.MUELLES, nuevosMuelles);
      guardarEnStorage(STORAGE_KEYS.TRANSPORTISTAS, nuevosTransportistas);
      
      return {
        muelles: nuevosMuelles,
        transportistas: nuevosTransportistas,
        metricas: calcularMetricas(nuevosTransportistas, nuevosMuelles),
      };
    });
  },
  
  actualizarEstadoMuelle: (muelleId, estado) => {
    set((state) => {
      const nuevosMuelles = state.muelles.map((m) => {
        if (m.id === muelleId) {
          const muelleActualizado = { ...m, estado, ultimoCambioEstado: new Date() };
          // Si el muelle vuelve a estar disponible, limpiamos el motivo de mantenimiento
          if (estado === 'disponible') {
            muelleActualizado.motivoMantenimiento = undefined;
          }
          return muelleActualizado;
        }
        return m;
      });
      
      guardarEnStorage(STORAGE_KEYS.MUELLES, nuevosMuelles);
      
      return {
        muelles: nuevosMuelles,
        metricas: calcularMetricas(state.transportistas, nuevosMuelles),
      };
    });
  },

  ponerEnMantenimiento: (muelleId, motivo) => {
    set((state) => {
      const nuevosMuelles = state.muelles.map((m) =>
        m.id === muelleId
          ? { ...m, estado: 'mantenimiento' as const, motivoMantenimiento: motivo, ultimoCambioEstado: new Date() }
          : m
      );
      
      guardarEnStorage(STORAGE_KEYS.MUELLES, nuevosMuelles);
      
      return {
        muelles: nuevosMuelles,
        metricas: calcularMetricas(state.transportistas, nuevosMuelles),
      };
    });
  },
  
  obtenerMuellesDisponibles: () => {
    return get().muelles.filter((m) => m.estado === 'disponible');
  },
  
  // Acciones de Métricas
  actualizarMetricas: () => {
    set((state) => ({
      metricas: calcularMetricas(state.transportistas, state.muelles),
    }));
  },
  
  // Utilidades
  inicializarDatos: () => {
    const transportistasGuardados = obtenerDeStorage<Transportista[]>(
      STORAGE_KEYS.TRANSPORTISTAS,
      []
    );
    // Convertir strings de fecha a objetos Date
    const transportistasConFechas = transportistasGuardados.map(t => ({
      ...t,
      fechaHora: new Date(t.fechaHora),
      horaLlegada: t.horaLlegada ? new Date(t.horaLlegada) : undefined,
      horaSalida: t.horaSalida ? new Date(t.horaSalida) : undefined,
    }));

    const muellesGuardados = obtenerDeStorage<Muelle[]>(
      STORAGE_KEYS.MUELLES,
      MUELLES_DEFAULT.map(m => ({ ...m }))
    );
    
    set({
      transportistas: transportistasConFechas,
      muelles: muellesGuardados,
      metricas: calcularMetricas(transportistasConFechas, muellesGuardados),
    });
  },
  
  resetearDatos: () => {
    const muellesDefault = MUELLES_DEFAULT.map(m => ({ ...m }));
    
    set({
      transportistas: [],
      muelles: muellesDefault,
      metricas: calcularMetricas([], muellesDefault),
    });
    
    guardarEnStorage(STORAGE_KEYS.TRANSPORTISTAS, []);
    guardarEnStorage(STORAGE_KEYS.MUELLES, muellesDefault);
  },
}));
