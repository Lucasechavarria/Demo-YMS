import { motion } from 'framer-motion';
import { Settings } from 'lucide-react';
import { PageHeader } from '../../components/layout';
import { GestionNotificaciones } from './components/GestionNotificaciones';
import { AjustesInterfaz } from './components/AjustesInterfaz';
import GestionPermisos from './components/GestionPermisos';

export const ConfiguracionPage = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <PageHeader
        icon={Settings}
        title="Configuración"
        description="Preferencias y ajustes del sistema"
      />

      <div className="max-w-2xl mx-auto flex flex-col gap-6">
        <GestionNotificaciones />
        <GestionPermisos />
        <AjustesInterfaz />
      </div>
    </motion.div>
  );
};
