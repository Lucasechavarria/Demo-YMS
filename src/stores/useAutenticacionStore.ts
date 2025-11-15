import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { SesionUsuario, Credenciales, RolUsuario } from '../types/auth';
import { USUARIOS_DEMO, PERMISOS_POR_ROL } from '../types/auth';
import { generarId } from '../utils';

interface AutenticacionState {
  // Estado
  sesionActual: SesionUsuario | null;
  isAutenticado: boolean;
  cargando: boolean;
  error: string | null;

  // Acciones
  login: (credenciales: Credenciales) => Promise<void>;
  logout: () => void;
  verificarAutenticacion: () => void;
  limpiarError: () => void;
  tienePermiso: (permiso: string) => boolean;
  obtenerRol: () => RolUsuario | null;
}

export const useAutenticacionStore = create<AutenticacionState>()(
  persist(
    (set, get) => ({
      // Estado inicial
      sesionActual: null,
      isAutenticado: false,
      cargando: false,
      error: null,

      // Login
      login: async (credenciales: Credenciales) => {
        set({ cargando: true, error: null });

        // Simular delay de red
        await new Promise((resolve) => setTimeout(resolve, 500));

        // Buscar usuario en base de datos demo
        const usuarioEncontrado = Object.values(USUARIOS_DEMO).find(
          (u) => u.email === credenciales.email && u.password === credenciales.password
        );

        if (!usuarioEncontrado) {
          set({
            cargando: false,
            error: 'Email o contraseña incorrectos',
            isAutenticado: false,
          });
          return;
        }

        // Crear sesión
        const sesion: SesionUsuario = {
          ...usuarioEncontrado.usuario,
          token: generarId(),
          fechaLogin: new Date(),
        };

        set({
          sesionActual: sesion,
          isAutenticado: true,
          cargando: false,
          error: null,
        });
      },

      // Logout
      logout: () => {
        set({
          sesionActual: null,
          isAutenticado: false,
          error: null,
        });
      },

      // Verificar autenticación
      verificarAutenticacion: () => {
        const estado = get();
        if (estado.sesionActual && estado.isAutenticado) {
          // Sesión válida
          return;
        } else {
          // Sesión inválida, limpiar
          set({
            sesionActual: null,
            isAutenticado: false,
          });
        }
      },

      // Limpiar error
      limpiarError: () => {
        set({ error: null });
      },

      // Verificar permiso
      tienePermiso: (permiso: string) => {
        const estado = get();
        if (!estado.sesionActual) return false;

        const rol = estado.sesionActual.rol;
        // Leer overrides desde localStorage si existen
        try {
          const raw = localStorage.getItem('permisos_personalizados');
          if (raw) {
            const personalizados = JSON.parse(raw) as Record<string, string[]>;
            const permisosPersonalizados = personalizados[rol];
            if (Array.isArray(permisosPersonalizados)) {
              return permisosPersonalizados.includes(permiso);
            }
          }
        } catch {
          // ignore parse errors
        }

        const permisos = PERMISOS_POR_ROL[rol] || [];
        return permisos.includes(permiso);
      },

      // Obtener rol actual
      obtenerRol: () => {
        const estado = get();
        return estado.sesionActual?.rol || null;
      },
    }),
    {
      name: 'autenticacion-storage',
      // Solo persistir sesionActual e isAutenticado
      partialize: (state) => ({
        sesionActual: state.sesionActual,
        isAutenticado: state.isAutenticado,
      }),
    }
  )
);
