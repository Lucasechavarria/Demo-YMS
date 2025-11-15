import React from 'react';
import { Modal } from './Modal';
import { useNotificacionStore } from '../../stores/useNotificacionStore';
import { Button } from './Button';
import { format } from 'date-fns';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export const NotificationsPanel: React.FC<Props> = ({ isOpen, onClose }) => {
  const notificaciones = useNotificacionStore((s) => s.notificaciones);
  const marcarComoLeida = useNotificacionStore((s) => s.marcarComoLeida);
  const eliminarNotificacion = useNotificacionStore((s) => s.eliminarNotificacion);

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Notificaciones" size="md">
      <div className="space-y-3">
        {notificaciones.length === 0 && (
          <div className="text-sm text-gray-600 dark:text-gray-400">No hay notificaciones.</div>
        )}

        {notificaciones.map((n) => (
          <div key={n.id} className="p-3 bg-gray-50 dark:bg-gray-800 rounded-md flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <div className="font-medium text-gray-900 dark:text-white">{n.titulo || (n.tipo).toUpperCase()}</div>
                <div className="text-xs text-gray-500 dark:text-gray-400">{format(new Date(n.timestamp), 'Pp')}</div>
              </div>
              <div className="text-sm text-gray-700 dark:text-gray-300 mt-1">{n.mensaje}</div>
              {n.accion && (
                <div className="mt-2">
                  <Button variant="primary" size="sm" onClick={() => { n.accion!.callback(); onClose(); }}>
                    {n.accion.label}
                  </Button>
                </div>
              )}
            </div>

            <div className="ml-4 flex flex-col items-end gap-2">
              <button onClick={() => marcarComoLeida(n.id)} className="text-xs text-blue-600">Marcar leída</button>
              <button onClick={() => eliminarNotificacion(n.id)} className="text-xs text-red-600">Eliminar</button>
            </div>
          </div>
        ))}
      </div>
    </Modal>
  );
};

export default NotificationsPanel;
