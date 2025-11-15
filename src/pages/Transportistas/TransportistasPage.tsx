import { motion } from 'framer-motion';
import { PageHeader } from '../../components/layout';
import { Truck } from 'lucide-react';
import { ListaTurnosTransportista } from './components/ListaTurnosTransportista';
import { FormularioSolicitudTurno } from './components/FormularioSolicitudTurno';

const TRANSPORTISTA_LOGUEADO = 'ExpressCargo';

export const TransportistasPage = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <PageHeader
        icon={Truck}
        title={`Portal de Transportistas: ${TRANSPORTISTA_LOGUEADO}`}
        description="Consulte sus turnos y solicite nuevas citas de carga/descarga."
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <ListaTurnosTransportista />
        </div>
        <div>
          <FormularioSolicitudTurno />
        </div>
      </div>
    </motion.div>
  );
};
