import { useMemo } from 'react';
import { useYMSStore } from '../../../stores/useYMSStore';
import { Badge } from '../../../components/ui/Badge';
import { Card } from '../../../components/ui/Card';
import { LABELS_ESTADO_TRANSPORTISTA } from '../../../constants';
import type { Transportista } from '../../../types';

const TRANSPORTISTA_LOGUEADO = 'ExpressCargo';

const TurnoRow = ({ turno }: { turno: Transportista }) => {
  const estadoLabel = LABELS_ESTADO_TRANSPORTISTA[turno.estado];

  const getEstadoVariant = (estado: Transportista['estado']): 'success' | 'warning' | 'danger' | 'info' | 'default' => {
    switch (estado) {
      case 'en_horario': return 'success';
      case 'retraso_leve': return 'warning';
      case 'retraso_severo': return 'danger';
      case 'en_espera': return 'info';
      default: return 'default';
    }
  };

  return (
    <tr className="border-b border-gray-200 dark:border-gray-700">
      <td className="px-4 py-3 text-sm text-gray-900 dark:text-gray-200">{turno.patente}</td>
      <td className="px-4 py-3 text-sm text-gray-500 dark:text-gray-400">{turno.tipoOperacion}</td>
      <td className="px-4 py-3 text-sm text-gray-500 dark:text-gray-400">
        {new Date(turno.fechaHora).toLocaleString()}
      </td>
      <td className="px-4 py-3 text-sm">
        <Badge variant={getEstadoVariant(turno.estado)}>{estadoLabel}</Badge>
      </td>
    </tr>
  );
};

export const ListaTurnosTransportista = () => {
  const transportistas = useYMSStore((state) => state.transportistas);
  const turnos = useMemo(
    () => transportistas.filter((t) => t.nombre === TRANSPORTISTA_LOGUEADO),
    [transportistas]
  );

  return (
    <Card>
      <div className="p-4">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Mis Turnos
        </h2>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full">
          <thead className="bg-gray-50 dark:bg-gray-800">
            <tr>
              <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Patente</th>
              <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Operación</th>
              <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Fecha y Hora</th>
              <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Estado</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
            {turnos.length > 0 ? (
              turnos.map((turno) => <TurnoRow key={turno.id} turno={turno} />)
            ) : (
              <tr>
                <td colSpan={4} className="text-center py-8 text-gray-500">
                  No tiene turnos asignados.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </Card>
  );
};
