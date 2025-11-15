import { Card } from '../../../components/ui/Card';
import { useYMSStore } from '../../../stores/useYMSStore';
import { Tooltip } from '../../../components/ui/Tooltip';
import { Info } from 'lucide-react';

const formatTiempo = (minutos: number) => {
  if (isNaN(minutos) || minutos < 0) return 'N/A';
  const horas = Math.floor(minutos / 60);
  const mins = Math.round(minutos % 60);
  return `${horas > 0 ? `${horas}h ` : ''}${mins}min`;
};

const EstadisticaCard = ({
  titulo,
  valor,
  tooltip,
}: {
  titulo: string;
  valor: string;
  tooltip: string;
}) => (
  <Card className="p-4">
    <div className="flex justify-between items-center">
      <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">{titulo}</h3>
      <Tooltip content={tooltip}>
        <Info className="h-4 w-4 text-gray-400 cursor-pointer" />
      </Tooltip>
    </div>
    <p className="mt-1 text-3xl font-semibold text-gray-900 dark:text-white">{valor}</p>
  </Card>
);

export const EstadisticasGenerales = () => {
  const metricas = useYMSStore((state) => state.metricas);

  const estadisticas = [
    {
      titulo: 'Tiempo Promedio de Ciclo',
      valor: formatTiempo(metricas.tiempoPromedioTotal),
      tooltip: 'Tiempo total promedio desde que un camión llega hasta que sale.',
    },
    {
      titulo: 'Tiempo Promedio de Espera',
      valor: formatTiempo(metricas.tiempoPromedioEspera),
      tooltip: 'Tiempo promedio que un camión pasa esperando antes de ser asignado a un muelle.',
    },
    {
      titulo: 'Utilización de Muelles',
      valor: `${metricas.ocupacionMuelles.toFixed(1)}%`,
      tooltip: 'Porcentaje de muelles que están actualmente ocupados.',
    },
    {
      titulo: 'Eficiencia del Patio',
      valor: `${metricas.eficienciaPatio.toFixed(1)}%`,
      tooltip: 'Porcentaje de camiones atendidos sobre el total de camiones que llegaron hoy.',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {estadisticas.map((item) => (
        <EstadisticaCard key={item.titulo} {...item} />
      ))}
    </div>
  );
};
