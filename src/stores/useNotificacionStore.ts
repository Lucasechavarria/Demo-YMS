import { create } from 'zustand';
import type { Notificacion, TipoNotificacion } from '../types';
import { generarId, reproducirSonido } from '../utils';
import { useConfiguracionStore } from './useConfiguracionStore';
import toast from 'react-hot-toast';

interface NotificacionState {
  notificaciones: Notificacion[];
  
  // Acciones
  agregarNotificacion: (notificacion: Omit<Notificacion, 'id' | 'timestamp' | 'leida'>) => void;
  mostrarToast: (tipo: TipoNotificacion, mensaje: string, titulo?: string) => void;
  mostrar: (config: { mensaje: string; tipo: TipoNotificacion }) => void;
  marcarComoLeida: (id: string) => void;
  eliminarNotificacion: (id: string) => void;
  limpiarNotificaciones: () => void;
  obtenerNoLeidas: () => Notificacion[];
}

export const useNotificacionStore = create<NotificacionState>((set, get) => ({
  notificaciones: [],
  
  mostrar: (config) => {
    get().mostrarToast(config.tipo, config.mensaje);
  },
  
  agregarNotificacion: (notificacion) => {
    const nuevaNotificacion: Notificacion = {
      ...notificacion,
      id: generarId(),
      timestamp: new Date(),
      leida: false,
    };

    // Respetar preferencias de notificación si la notificación tiene categoría
    const { configuracion } = useConfiguracionStore.getState();
    if (nuevaNotificacion.categoria) {
      const pref = configuracion.preferenciasNotificaciones?.[nuevaNotificacion.categoria];
      if (pref === false) {
        // Usuario ha desactivado esta categoría: no agregar ni reproducir sonido
        return;
      }
    }

    set((state) => ({
      notificaciones: [nuevaNotificacion, ...state.notificaciones].slice(0, 100), // Mantener últimas 100
    }));

    // Reproducir sonido si está habilitado
    if (configuracion.notificacionesAudio) {
      if (notificacion.tipo === 'success') {
        reproducirSonido('success');
      } else if (notificacion.tipo === 'warning') {
        reproducirSonido('warning');
      } else if (notificacion.tipo === 'error') {
        reproducirSonido('error');
      }
    }
  },
  
  mostrarToast: (tipo, mensaje, titulo, categoria) => {
    const opciones = {
      duration: tipo === 'error' ? 7000 : tipo === 'success' ? 3000 : 5000,
      position: 'top-right' as const,
      style: {
        borderRadius: '8px',
        padding: '12px 16px',
      },
    };
    
    const mensajeCompleto = titulo ? `${titulo}: ${mensaje}` : mensaje;
    
    switch (tipo) {
      case 'success':
        toast.success(mensajeCompleto, {
          ...opciones,
          icon: '✅',
          style: {
            ...opciones.style,
            background: '#43d17e',
            color: '#fff',
          },
        });
        break;
      case 'error':
        toast.error(mensajeCompleto, {
          ...opciones,
          icon: '❌',
          style: {
            ...opciones.style,
            background: '#e63946',
            color: '#fff',
          },
        });
        break;
      case 'warning':
        toast(mensajeCompleto, {
          ...opciones,
          icon: '⚠️',
          style: {
            ...opciones.style,
            background: '#f8a300',
            color: '#fff',
          },
        });
        break;
      case 'info':
        toast(mensajeCompleto, {
          ...opciones,
          icon: 'ℹ️',
          style: {
            ...opciones.style,
            background: '#3b82f6',
            color: '#fff',
          },
        });
        break;
    }
    
    // También agregar a la lista de notificaciones (pasando categoría si está disponible)
    get().agregarNotificacion({
      tipo,
      titulo: titulo || '',
      mensaje,
      categoria,
    });
    
    // Reproducir sonido si está habilitado
    const { configuracion } = useConfiguracionStore.getState();
    if (configuracion.notificacionesAudio) {
      if (tipo === 'success') {
        reproducirSonido('success');
      } else if (tipo === 'warning') {
        reproducirSonido('warning');
      } else if (tipo === 'error') {
        reproducirSonido('error');
      }
    }
  },
  
  marcarComoLeida: (id) => {
    set((state) => ({
      notificaciones: state.notificaciones.map((n) =>
        n.id === id ? { ...n, leida: true } : n
      ),
    }));
  },
  
  eliminarNotificacion: (id) => {
    set((state) => ({
      notificaciones: state.notificaciones.filter((n) => n.id !== id),
    }));
  },
  
  limpiarNotificaciones: () => {
    set({ notificaciones: [] });
  },
  
  obtenerNoLeidas: () => {
    return get().notificaciones.filter((n) => !n.leida);
  },
}));
