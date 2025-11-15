// ============================================
// TIPOS DE AUTENTICACIÓN
// ============================================

export type RolUsuario = 'admin' | 'jefe_patio' | 'transportista' | 'portero';

export interface Usuario {
  id: string;
  nombre: string;
  email: string;
  empresa?: string;
  rol: RolUsuario;
  activo: boolean;
  ultimoAcceso?: Date;
}

export interface SesionUsuario extends Usuario {
  token: string;
  fechaLogin: Date;
}

export interface Credenciales {
  email: string;
  password: string;
}

// Usuarios demo predefinidos
export const USUARIOS_DEMO: Record<string, { email: string; password: string; usuario: Usuario }> = {
  admin: {
    email: 'admin@yms.com',
    password: 'admin123',
    usuario: {
      id: 'admin-001',
      nombre: 'Administrador',
      email: 'admin@yms.com',
      rol: 'admin',
      activo: true,
    },
  },
  jefe: {
    email: 'jefe@yms.com',
    password: 'jefe123',
    usuario: {
      id: 'jefe-001',
      nombre: 'Juan Rodríguez',
      email: 'jefe@yms.com',
      empresa: 'YMS',
      rol: 'jefe_patio',
      activo: true,
    },
  },
  transportista: {
    email: 'transportista@example.com',
    password: 'trans123',
    usuario: {
      id: 'trans-001',
      nombre: 'Carlos Pérez',
      email: 'transportista@example.com',
      empresa: 'Transportes Rápidos SA',
      rol: 'transportista',
      activo: true,
    },
  },
  portero: {
    email: 'portero@yms.com',
    password: 'port123',
    usuario: {
      id: 'port-001',
      nombre: 'Roberto Silva',
      email: 'portero@yms.com',
      empresa: 'YMS',
      rol: 'portero',
      activo: true,
    },
  },
};

// Permisos por rol
export const PERMISOS_POR_ROL: Record<RolUsuario, string[]> = {
  admin: [
    'ver_turnos',
    'crear_turno',
    'editar_turno',
    'eliminar_turno',
    'ver_muelles',
    'asignar_muelle',
    'liberar_muelle',
    'ver_patio',
    'ver_estadisticas',
    'exportar_datos',
    'ver_transportistas',
    'gestionar_transportistas',
    'control_porteria',
    'ver_configuracion',
    'modificar_configuracion',
    'ver_auditoria',
  ],
  jefe_patio: [
    'ver_turnos',
    'crear_turno',
    'editar_turno',
    'ver_muelles',
    'asignar_muelle',
    'liberar_muelle',
    'ver_patio',
    'ver_estadisticas',
    'exportar_datos',
    'control_porteria',
    'ver_transportistas',
    'ver_auditoria',
  ],
  transportista: [
    'ver_turnos',
    'crear_turno',
    'ver_mi_perfil',
    'solicitar_turno',
  ],
  portero: [
    'control_porteria',
    'ver_turnos',
    'ver_patio',
  ],
};
