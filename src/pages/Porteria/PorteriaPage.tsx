import { motion } from 'framer-motion';
import { PageHeader } from '../../components/layout';
import { LogIn } from 'lucide-react';
import { FormularioCheckIn } from './components/FormularioCheckIn';
import { UltimosIngresos } from './components/UltimosIngresos';

export const PorteriaPage = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <PageHeader
        icon={LogIn}
        title="Control de Portería"
        description="Registro de entrada y salida de camiones."
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
        <FormularioCheckIn />
        <UltimosIngresos />
      </div>
    </motion.div>
  );
};
