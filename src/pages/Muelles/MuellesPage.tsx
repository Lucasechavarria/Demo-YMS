import { useState } from 'react';
import { motion } from 'framer-motion';
import { Warehouse } from 'lucide-react';
import { PageHeader } from '../../components/layout';
import { GridMuelles } from './components/GridMuelles';
import { PanelAsignacion } from './components/PanelAsignacion';
import { DetallesMuelle } from './components/DetallesMuelle';
import type { Muelle } from '../../types';

export const MuellesPage = () => {
  const [muelleSeleccionado, setMuelleSeleccionado] = useState<Muelle | null>(null);
  const [modalAbierto, setModalAbierto] = useState(false);

  const handleSelectMuelle = (muelle: Muelle) => {
    setMuelleSeleccionado(muelle);
    setModalAbierto(true);
  };

  const handleCloseModal = () => {
    setModalAbierto(false);
    setTimeout(() => setMuelleSeleccionado(null), 300);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <PageHeader
        icon={Warehouse}
        title="Gestión de Muelles"
        description="Asignación y monitoreo de muelles de carga y descarga"
      />

      <div className="grid gap-6">
        {/* Panel de Asignación */}
        <PanelAsignacion />

        {/* Grid de Muelles */}
        <GridMuelles onSelectMuelle={handleSelectMuelle} />
      </div>

      {/* Modal de Detalles */}
      <DetallesMuelle
        muelle={muelleSeleccionado}
        isOpen={modalAbierto}
        onClose={handleCloseModal}
      />
    </motion.div>
  );
};
