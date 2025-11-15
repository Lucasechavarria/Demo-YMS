import { motion } from 'framer-motion';
import { Truck, Clock, AlertTriangle, CheckCircle2, TrendingUp } from 'lucide-react';
import { Card } from '../../../components/ui';
import { useYMSStore } from '../../../stores';

export const EstadisticasPatio = () => {
  const { transportistas, metricas } = useYMSStore();

  const camionesActivos = transportistas.filter((t) => t.estado !== 'completado');
  const camionesEnEspera = transportistas.filter((t) => t.estado === 'en_espera').length;
  const camionesEnHorario = transportistas.filter((t) => t.estado === 'en_horario').length;
  const camionesRetrasados = transportistas.filter(
    (t) => t.estado === 'retraso_leve' || t.estado === 'retraso_severo'
  ).length;

  const estadisticas = [
    {
      icon: Truck,
      label: 'Total en Patio',
      value: camionesActivos.length,
      color: 'text-primary-500',
      bgColor: 'bg-primary-50 dark:bg-primary-900/20',
    },
    {
      icon: Clock,
      label: 'En Espera',
      value: camionesEnEspera,
      color: 'text-blue-500',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20',
    },
    {
      icon: CheckCircle2,
      label: 'En Horario',
      value: camionesEnHorario,
      color: 'text-success-500',
      bgColor: 'bg-success-50 dark:bg-success-900/20',
    },
    {
      icon: AlertTriangle,
      label: 'Retrasados',
      value: camionesRetrasados,
      color: 'text-danger-500',
      bgColor: 'bg-danger-50 dark:bg-danger-900/20',
    },
    {
      icon: TrendingUp,
      label: 'Eficiencia',
      value: `${metricas.eficienciaPatio.toFixed(1)}%`,
      color: 'text-success-500',
      bgColor: 'bg-success-50 dark:bg-success-900/20',
    },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
      {estadisticas.map((stat, index) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.05 }}
        >
          <Card hoverable className="h-full">
            <div className="flex items-center gap-3">
              <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                <stat.icon className={`w-6 h-6 ${stat.color}`} />
              </div>
              <div>
                <div className="text-2xl font-bold text-gray-900 dark:text-white">
                  {stat.value}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">{stat.label}</div>
              </div>
            </div>
          </Card>
        </motion.div>
      ))}
    </div>
  );
};
