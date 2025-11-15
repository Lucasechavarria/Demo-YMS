import { useYMSStore } from '../../../stores/useYMSStore';
import { Card } from '../../../components/ui/Card';
import { useMemo } from 'react';

export const UltimosIngresos = () => {
  const transportistas = useYMSStore((state) => state.transportistas);

  const ultimosIngresos = useMemo(() => {
    return transportistas
      .filter((t) => t.horaLlegada)
      .sort((a, b) => new Date(b.horaLlegada!).getTime() - new Date(a.horaLlegada!).getTime())
      .slice(0, 10);
  }, [transportistas]);

  return (
    <Card>
      <h2 className="text-lg font-semibold text-gray-900 dark:text-white p-4">
        Últimos Ingresos
      </h2>
      <div className="p-4 border-t border-gray-200 dark:border-gray-700">
        {ultimosIngresos.length > 0 ? (
          <ul className="space-y-3">
            {ultimosIngresos.map((t) => (
              <li key={t.id} className="flex justify-between items-center text-sm">
                <div>
                  <span className="font-semibold text-gray-800 dark:text-gray-200">{t.patente}</span>
                  <span className="text-gray-500 dark:text-gray-400 ml-2">({t.nombre})</span>
                </div>
                <span className="text-gray-500 dark:text-gray-400">
                  {new Date(t.horaLlegada!).toLocaleTimeString()}
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-center text-gray-500 dark:text-gray-400 py-4">
            No se han registrado ingresos hoy.
          </p>
        )}
      </div>
    </Card>
  );
};
