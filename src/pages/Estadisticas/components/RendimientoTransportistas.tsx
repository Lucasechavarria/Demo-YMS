import { useYMSStore } from '../../../stores/useYMSStore';
import { Card } from '../../../components/ui/Card';
import { useMemo } from 'react';
import type { Transportista } from '../../../types';

interface Rendimiento {
  nombre: string;
  viajesTotales: number;
  tiempoPromedioOperacion: number; // en minutos
  puntualidad: number; // porcentaje
}

const calcularRendimiento = (transportistas: Transportista[]): Rendimiento[] => {
  const transportistasAgrupados = transportistas.reduce((acc, t) => {
    if (!acc[t.nombre]) {
      acc[t.nombre] = [];
    }
    acc[t.nombre].push(t);
    return acc;
  }, {} as Record<string, Transportista[]>);

  const rendimiento = Object.entries(transportistasAgrupados).map(([nombre, viajes]) => {
    const viajesCompletados = viajes.filter(v => v.estado === 'completado');
    const viajesTotales = viajes.length;
    
    const tiempoTotalOperacion = viajesCompletados.reduce((sum, v) => {
      return sum + (v.tiempoOperacion || 0);
    }, 0);
    
    const tiempoPromedioOperacion = viajesCompletados.length > 0
      ? tiempoTotalOperacion / viajesCompletados.length
      : 0;

    const turnosPuntuales = viajes.filter(v => v.estado !== 'retraso_leve' && v.estado !== 'retraso_severo').length;
    const puntualidad = viajesTotales > 0 ? (turnosPuntuales / viajesTotales) * 100 : 100;

    return {
      nombre,
      viajesTotales,
      tiempoPromedioOperacion,
      puntualidad,
    };
  });

  return rendimiento.sort((a, b) => b.viajesTotales - a.viajesTotales);
};

const formatTiempo = (minutos: number) => {
  if (isNaN(minutos) || minutos < 0) return 'N/A';
  const horas = Math.floor(minutos / 60);
  const mins = Math.round(minutos % 60);
  return `${horas > 0 ? `${horas}h ` : ''}${mins}min`;
};

export const RendimientoTransportistas = () => {
  const transportistas = useYMSStore((state) => state.transportistas);
  
  const datosRendimiento = useMemo(() => calcularRendimiento(transportistas), [transportistas]);

  return (
    <Card className="p-4">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
        Rendimiento de Transportistas
      </h3>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
          <thead className="bg-gray-50 dark:bg-gray-800">
            <tr>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Transportista
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Viajes Totales
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Tiempo Prom. Operación
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Puntualidad
              </th>
            </tr>
          </thead>
                <tbody className="bg-white dark:bg-gray-900 divide-y divide-gray-200 dark:divide-gray-700">
                  {datosRendimiento.length > 0 ? (
                    datosRendimiento.map((t) => (
                      <tr key={t.nombre} className="hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-150">
                        <td className="py-2 px-3 text-sm text-gray-900 dark:text-white">{t.nombre}</td>
                        <td className="py-2 px-3 text-sm text-gray-700 dark:text-gray-200">{t.viajesTotales}</td>
                        <td className="py-2 px-3 text-sm text-gray-700 dark:text-gray-200">{formatTiempo(t.tiempoPromedioOperacion)}</td>
                        <td className="py-2 px-3 text-sm font-medium text-gray-900 dark:text-white">{t.puntualidad.toFixed(1)}%</td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={4} className="px-6 py-4 text-center text-sm text-gray-500 dark:text-gray-400">
                        No hay datos de rendimiento disponibles.
                      </td>
                    </tr>
                  )}
                </tbody>
        </table>
      </div>
    </Card>
  );
};
