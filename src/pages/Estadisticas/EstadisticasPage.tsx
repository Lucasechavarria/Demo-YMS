import { motion } from 'framer-motion';
import { BarChart3 } from 'lucide-react';
import { PageHeader } from '../../components/layout';
import { EstadisticasGenerales } from './components/EstadisticasGenerales';
import { RendimientoTransportistas } from './components/RendimientoTransportistas';
import TiemposCicloUtilizacion from './components/TiemposCicloUtilizacion';
import UsoDeMuelles from './components/UsoDeMuelles';

export const EstadisticasPage = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <PageHeader
        icon={BarChart3}
        title="Estadísticas y Métricas"
        description="Dashboard con KPIs y gráficos en tiempo real"
      />

      <div className="flex flex-col gap-6">
        <EstadisticasGenerales />
        <UsoDeMuelles />
        <TiemposCicloUtilizacion />
        <RendimientoTransportistas />
      </div>
    </motion.div>
  );
};
