import { create } from 'zustand';
import type { ConfiguracionSistema, PreferenciasNotificaciones } from '../types';
import { STORAGE_KEYS, SIMULACION } from '../constants';
import { guardarEnStorage, obtenerDeStorage } from '../utils';

interface ConfiguracionState {
  configuracion: ConfiguracionSistema;
  
  // Acciones
  actualizarConfiguracion: (config: Partial<ConfiguracionSistema>) => void;
  toggleModoOscuro: () => void;
  toggleSimulacion: () => void;
  toggleNotificacionesAudio: () => void;
  toggleTooltips: () => void;
  toggleAnimacionesReducidas: () => void;
  setIntervaloSimulacion: (intervalo: number) => void;
  setIdioma: (idioma: ConfiguracionSistema['idioma']) => void;
  togglePreferenciaNotificacion: (preferencia: keyof PreferenciasNotificaciones) => void;
  resetearConfiguracion: () => void;
  cargarConfiguracion: () => void;
}

const configuracionDefault: ConfiguracionSistema = {
  modoOscuro: false,
  simulacionActiva: false,
  intervaloSimulacion: SIMULACION.INTERVALO_DEFAULT,
  notificacionesAudio: true,
  idioma: 'es',
  alertasPersonalizadas: [],
  mostrarTooltips: true,
  animacionesReducidas: false,
  preferenciasNotificaciones: {
    asignacionMuelle: true,
    retrasoDetectado: true,
    operacionCompletada: false,
    nuevoTurnoDisponible: false,
    cancelacionTurno: true,
    errorSistema: true,
  },
};

export const useConfiguracionStore = create<ConfiguracionState>((set, get) => ({
  configuracion: configuracionDefault,
  
  actualizarConfiguracion: (config) => {
    set((state) => {
      const nuevaConfiguracion = {
        ...state.configuracion,
        ...config,
      };
      
      guardarEnStorage(STORAGE_KEYS.CONFIGURACION, nuevaConfiguracion);
      
      // Aplicar modo oscuro al DOM (añadir en html y body para compatibilidad con index.css)
      if (typeof document !== 'undefined' && config.modoOscuro !== undefined) {
        if (config.modoOscuro) {
          document.documentElement.classList.add('dark');
          document.body.classList.add('dark');
        } else {
          document.documentElement.classList.remove('dark');
          document.body.classList.remove('dark');
        }
      }
      
      return { configuracion: nuevaConfiguracion };
    });
  },
  
  toggleModoOscuro: () => {
    const { configuracion } = get();
    const nuevoModoOscuro = !configuracion.modoOscuro;
    
    get().actualizarConfiguracion({ modoOscuro: nuevoModoOscuro });
    
    // Aplicar al DOM en html y body
    if (typeof document !== 'undefined') {
      if (nuevoModoOscuro) {
        document.documentElement.classList.add('dark');
        document.body.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
        document.body.classList.remove('dark');
      }
    }
  },
  
  toggleSimulacion: () => {
    const { configuracion } = get();
    get().actualizarConfiguracion({ simulacionActiva: !configuracion.simulacionActiva });
  },
  
  toggleNotificacionesAudio: () => {
    const { configuracion } = get();
    get().actualizarConfiguracion({ notificacionesAudio: !configuracion.notificacionesAudio });
  },
  
  toggleTooltips: () => {
    const { configuracion } = get();
    get().actualizarConfiguracion({ mostrarTooltips: !configuracion.mostrarTooltips });
  },
  
  toggleAnimacionesReducidas: () => {
    const { configuracion } = get();
    get().actualizarConfiguracion({ animacionesReducidas: !configuracion.animacionesReducidas });
  },

  togglePreferenciaNotificacion: (preferencia) => {
    const { configuracion } = get();
    const nuevasPreferencias = {
      ...configuracion.preferenciasNotificaciones,
      [preferencia]: !configuracion.preferenciasNotificaciones[preferencia],
    };
    get().actualizarConfiguracion({ preferenciasNotificaciones: nuevasPreferencias });
  },
  
  setIntervaloSimulacion: (intervalo) => {
    get().actualizarConfiguracion({ intervaloSimulacion: intervalo });
  },
  
  setIdioma: (idioma) => {
    get().actualizarConfiguracion({ idioma });
  },
  
  resetearConfiguracion: () => {
    set({ configuracion: configuracionDefault });
    guardarEnStorage(STORAGE_KEYS.CONFIGURACION, configuracionDefault);
    
    // Resetear modo oscuro en DOM (html y body)
    if (typeof document !== 'undefined') {
      document.documentElement.classList.remove('dark');
      document.body.classList.remove('dark');
    }
  },
  
  cargarConfiguracion: () => {
    const configuracionGuardada = obtenerDeStorage<ConfiguracionSistema>(
      STORAGE_KEYS.CONFIGURACION,
      configuracionDefault
    );
    
    set({ configuracion: configuracionGuardada });
    
    // Aplicar modo oscuro al DOM si está activado (html y body)
    if (typeof document !== 'undefined' && configuracionGuardada.modoOscuro) {
      document.documentElement.classList.add('dark');
      document.body.classList.add('dark');
    }
  },
}));
