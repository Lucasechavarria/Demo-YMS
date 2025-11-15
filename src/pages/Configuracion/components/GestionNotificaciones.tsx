import React from 'react';
import toast from 'react-hot-toast';
import { useConfiguracionStore } from "../../../stores/useConfiguracionStore";
import { Card } from "../../../components/ui/Card";
import { Bell } from "lucide-react";
import type { PreferenciasNotificaciones } from "../../../types";

// Mapeo de claves a etiquetas legibles
const etiquetasNotificaciones: Record<keyof PreferenciasNotificaciones, string> = {
  asignacionMuelle: "Asignación de muelle",
  retrasoDetectado: "Retraso detectado",
  operacionCompletada: "Operación completada",
  nuevoTurnoDisponible: "Nuevo turno disponible",
  cancelacionTurno: "Cancelación de turno",
  errorSistema: "Error crítico del sistema",
};

const SwitchInner = ({ checked, onChange, label, id }: { checked: boolean; onChange: () => void; label: string; id: string }) => (
  <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-md">
    <label htmlFor={id} className="text-sm font-medium text-gray-700 dark:text-gray-300">
      {label}
    </label>
    <label className="relative inline-flex items-center h-6 rounded-full w-11">
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="sr-only"
        aria-checked={checked}
        role="switch"
      />
      <span className={`${checked ? 'bg-blue-600' : 'bg-gray-300 dark:bg-gray-600'} block w-11 h-6 rounded-full transition-colors duration-200`} />
      <span className={`${checked ? 'translate-x-6' : 'translate-x-1'} absolute left-0 inline-block w-4 h-4 transform bg-white rounded-full transition-transform duration-200`} />
    </label>
  </div>
);

const Switch = React.memo(SwitchInner);


export const GestionNotificaciones = () => {
  // selectores individuales para evitar recrear objetos en cada render
  const preferenciasNotificaciones = useConfiguracionStore((s) => s.configuracion?.preferenciasNotificaciones);
  const togglePreferenciaNotificacion = useConfiguracionStore((s) => s.togglePreferenciaNotificacion);
  const actualizarConfiguracion = useConfiguracionStore((s) => s.actualizarConfiguracion);

  const defaultPreferencias: PreferenciasNotificaciones = {
    asignacionMuelle: false,
    retrasoDetectado: false,
    operacionCompletada: false,
    nuevoTurnoDisponible: false,
    cancelacionTurno: false,
    errorSistema: false,
  };

  const prefs: PreferenciasNotificaciones = preferenciasNotificaciones ?? defaultPreferencias;

  return (
    <Card>
      <h3 className="text-lg font-semibold mb-4 flex items-center">
        <Bell className="mr-2" />
        Preferencias de Notificación
      </h3>
      <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">
        Elige qué notificaciones quieres recibir en la plataforma.
      </p>
      <div className="space-y-4">
        {Object.keys(prefs).map((key) => {
          const preferenciaKey = key as keyof PreferenciasNotificaciones;
          const checked = !!prefs[preferenciaKey];
          const handle = () => {
            togglePreferenciaNotificacion(preferenciaKey);
            toast.success(`${etiquetasNotificaciones[preferenciaKey] || String(preferenciaKey)} actualizado`);
          };

          return (
            <Switch
              key={String(preferenciaKey)}
              id={String(preferenciaKey)}
              label={etiquetasNotificaciones[preferenciaKey] ?? String(preferenciaKey)}
              checked={checked}
              onChange={handle}
            />
          );
        })}
      </div>

      <div className="mt-4 flex justify-end">
        <button
          onClick={() => {
            // Restaurar sólo las preferencias de notificación a los defaults
            actualizarConfiguracion({ preferenciasNotificaciones: defaultPreferencias });
            toast.success('Preferencias de notificación restauradas a valores por defecto');
          }}
          className="px-3 py-2 bg-red-600 text-white rounded-md"
        >
          Restaurar por defecto
        </button>
      </div>
    </Card>
  );
};
