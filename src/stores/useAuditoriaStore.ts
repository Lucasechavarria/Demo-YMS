import { create } from 'zustand';
import type { RolUsuario } from '../types';

export interface RegistroAuditoria {
  id: string;
  timestamp: Date;
  usuarioId: string;
  usuarioNombre: string;
  rol: RolUsuario;
  accion: string;
  entidad: string; // 'Transportista', 'Muelle', 'Turno', etc.
  idEntidad?: string;
  detalles?: Record<string, unknown>;
  resultado: 'exitoso' | 'error' | 'advertencia';
  descripcion: string;
  ipAddress?: string;
}

interface AuditoriaState {
  registros: RegistroAuditoria[];
  
  // Acciones
  registrarAccion: (
    usuarioId: string,
    usuarioNombre: string,
    rol: RolUsuario,
    accion: string,
    entidad: string,
    idEntidad?: string,
    detalles?: Record<string, unknown>,
    resultado?: 'exitoso' | 'error' | 'advertencia'
  ) => void;
  
  obtenerRegistrosPorUsuario: (usuarioId: string) => RegistroAuditoria[];
  obtenerRegistrosPorEntidad: (entidad: string, idEntidad: string) => RegistroAuditoria[];
  obtenerRegistrosPorFecha: (desde: Date, hasta: Date) => RegistroAuditoria[];
  obtenerTodos: () => RegistroAuditoria[];
  limpiarRegistros: () => void;
}

export const useAuditoriaStore = create<AuditoriaState>((set, get) => ({
  registros: [],

  registrarAccion: (
    usuarioId: string,
    usuarioNombre: string,
    rol: RolUsuario,
    accion: string,
    entidad: string,
    idEntidad?: string,
    detalles?: Record<string, unknown>,
    resultado: 'exitoso' | 'error' | 'advertencia' = 'exitoso'
  ) => {
    const registro: RegistroAuditoria = {
      id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      timestamp: new Date(),
      usuarioId,
      usuarioNombre,
      rol,
      accion,
      entidad,
      idEntidad,
      detalles,
      resultado,
      descripcion: `${usuarioNombre} ${accion} en ${entidad}${idEntidad ? ` (ID: ${idEntidad})` : ''}`,
    };

    set((state) => ({
      registros: [registro, ...state.registros],
    }));
  },

  obtenerRegistrosPorUsuario: (usuarioId: string) => {
    return get().registros.filter((r) => r.usuarioId === usuarioId);
  },

  obtenerRegistrosPorEntidad: (entidad: string, idEntidad: string) => {
    return get().registros.filter((r) => r.entidad === entidad && r.idEntidad === idEntidad);
  },

  obtenerRegistrosPorFecha: (desde: Date, hasta: Date) => {
    return get().registros.filter((r) => r.timestamp >= desde && r.timestamp <= hasta);
  },

  obtenerTodos: () => {
    return get().registros;
  },

  limpiarRegistros: () => {
    set({ registros: [] });
  },
}));
