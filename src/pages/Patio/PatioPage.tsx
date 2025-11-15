import { motion } from 'framer-motion';
import { Map } from 'lucide-react';
import { PageHeader } from '../../components/layout';
import { EstadisticasPatio } from './components/EstadisticasPatio';
import { MapaVisual } from './components/MapaVisual';
import { ListaCamiones } from './components/ListaCamiones';

export const PatioPage = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <PageHeader
        icon={Map}
        title="Monitoreo del Patio"
        description="Visualización en tiempo real de camiones en el patio"
      />

      <div className="grid gap-6">
        {/* Estadísticas Rápidas */}
        <EstadisticasPatio />

        {/* Mapa Visual */}
        <MapaVisual />

        {/* Lista de Camiones */}
        <ListaCamiones />
      </div>
    </motion.div>
  );
};
