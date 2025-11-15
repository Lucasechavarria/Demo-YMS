import { useState, useEffect } from 'react';
import { Card } from '../../../components/ui/Card';
import { useAutenticacionStore } from '../../../stores';
import toast from 'react-hot-toast';
import { PERMISOS_POR_ROL, type RolUsuario } from '../../../types/auth';

const STORAGE_KEY = 'permisos_personalizados';

export const GestionPermisos = () => {
  const obtenerRol = useAutenticacionStore((s) => s.obtenerRol);
  const rolActual = obtenerRol();

  const [overrides, setOverrides] = useState<Record<RolUsuario, string[]>>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw) as Record<RolUsuario, string[]>;
    } catch {
      // ignore
    }
    // default copy of PERMISOS_POR_ROL
    return JSON.parse(JSON.stringify(PERMISOS_POR_ROL)) as Record<RolUsuario, string[]>;
  });

  useEffect(() => {
    // keep in localStorage
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(overrides));
    } catch {
      // ignore
    }
  }, [overrides]);

  const roles = Object.keys(PERMISOS_POR_ROL) as RolUsuario[];

  const ROLE_LABELS: Record<RolUsuario, string> = {
    admin: 'administrador',
    jefe_patio: 'jefe patio',
    transportista: 'transportista',
    portero: 'portero',
  };

  const PERM_LABELS: Record<string, string> = {
    ver_turnos: 'Ver turnos',
    crear_turno: 'Crear turno',
    editar_turno: 'Editar turno',
    eliminar_turno: 'Eliminar turno',
    ver_muelles: 'Ver muelles',
    asignar_muelle: 'Asignar muelle',
    liberar_muelle: 'Liberar muelle',
    ver_patio: 'Ver patio',
    ver_estadisticas: 'Ver estadísticas',
    exportar_datos: 'Exportar datos',
    ver_transportistas: 'Ver transportistas',
    gestionar_transportistas: 'Gestionar transportistas',
    control_porteria: 'Control de portería',
    ver_configuracion: 'Ver configuración',
    modificar_configuracion: 'Modificar configuración',
    ver_auditoria: 'Ver auditoría',
    ver_mi_perfil: 'Ver mi perfil',
    solicitar_turno: 'Solicitar turno',
  };

  const togglePermiso = (rol: RolUsuario, permiso: string) => {
    // solo admin puede modificar
    if (rolActual !== 'admin') {
      toast.error('Solo administradores pueden modificar permisos');
      return;
    }

    setOverrides((prev) => {
      const actuales = new Set(prev[rol] || []);
      if (actuales.has(permiso)) actuales.delete(permiso);
      else actuales.add(permiso);
      return { ...prev, [rol]: Array.from(actuales) };
    });

    toast.success('Permisos actualizados (guardado localmente)');
  };

  const resetPermisos = () => {
    if (rolActual !== 'admin') {
      toast.error('Solo administradores pueden resetear permisos');
      return;
    }
    setOverrides(JSON.parse(JSON.stringify(PERMISOS_POR_ROL)) as Record<RolUsuario, string[]>);
    toast.success('Permisos restaurados a valores por defecto');
  };

  return (
    <Card title="Gestión de Permisos" subtitle="Revise y personalice permisos por rol (guardado local)">
      <div className="space-y-4">
        <p className="text-sm text-gray-200">Rol actual: <strong className="ml-2">{rolActual || 'Anónimo'}</strong></p>

        {roles.map((r) => (
          <div key={r} className="p-3 bg-gray-700 rounded-md">
            <div className="flex items-center justify-between mb-2">
              <div className="font-semibold text-white capitalize">{ROLE_LABELS[r] || r.replace('_', ' ')}</div>
              {rolActual === 'admin' && (
                <div className="text-sm text-gray-300">editable</div>
              )}
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
              {Array.from(new Set([...(PERMISOS_POR_ROL[r] || []), ...(overrides[r] || [])])).map((perm) => (
                <label key={perm} className="flex items-center gap-2 text-sm text-white">
                  <input
                    type="checkbox"
                    checked={(overrides[r] || []).includes(perm)}
                    onChange={() => togglePermiso(r, perm)}
                    disabled={rolActual !== 'admin'}
                  />
                  <span className="truncate">{PERM_LABELS[perm] || perm}</span>
                </label>
              ))}
            </div>
          </div>
        ))}

        <div className="flex gap-3 justify-end">
          <button onClick={resetPermisos} className="px-3 py-2 bg-red-600 text-white rounded-md">Restaurar por defecto</button>
        </div>
      </div>
    </Card>
  );
};

export default GestionPermisos;
