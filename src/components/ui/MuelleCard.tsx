import { motion } from 'framer-motion';
import { Warehouse, Wrench, CheckCircle, Package } from 'lucide-react';
import { Badge, Button } from '.';
import type { Muelle, Transportista } from '../../types';
import { LABELS_ESTADO_MUELLE, LABELS_TIPO_OPERACION } from '../../constants';

interface MuelleCardProps {
  muelle: Muelle;
  transportista: Transportista | null | undefined;
  index: number;
  onSelectMuelle: (muelle: Muelle) => void;
  onLiberarMuelle: (muelleId: string) => void;
  onCambiarEstado: (muelleId: string, nuevoEstado: Muelle['estado']) => void;
}

const getEstadoColor = (estado: Muelle['estado']) => {
  switch (estado) {
    case 'disponible': return 'bg-success-500';
    case 'ocupado': return 'bg-warning-500';
    case 'mantenimiento': return 'bg-danger-500';
  }
};

const getEstadoBadgeVariant = (estado: Muelle['estado']) => {
  switch (estado) {
    case 'disponible': return 'success';
    case 'ocupado': return 'warning';
    case 'mantenimiento': return 'danger';
  }
};

const getIconoEstado = (estado: Muelle['estado']) => {
  switch (estado) {
    case 'disponible': return <CheckCircle className="w-5 h-5" />;
    case 'ocupado': return <Package className="w-5 h-5" />;
    case 'mantenimiento': return <Wrench className="w-5 h-5" />;
  }
};

export const MuelleCard = ({ muelle, transportista, index, onSelectMuelle, onLiberarMuelle, onCambiarEstado }: MuelleCardProps) => {
  return (
    <motion.div
      key={muelle.id}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.05 }}
      whileHover={{ scale: 1.02 }}
      className="relative bg-white dark:bg-gray-800 rounded-lg border-2 border-gray-200 dark:border-gray-700 p-4 cursor-pointer transition-all duration-200 hover:border-primary-500 dark:hover:border-primary-500 hover:shadow-md"
      onClick={() => onSelectMuelle(muelle)}
    >
      <div className={`absolute top-0 left-0 right-0 h-2 rounded-t-lg ${getEstadoColor(muelle.estado)}`} />
      <div className="flex items-start justify-between mb-3 mt-2">
        <div className="flex items-center gap-3">
          <div className={`p-2 rounded-lg ${getEstadoColor(muelle.estado)} bg-opacity-10`}>
            <Warehouse className={`w-6 h-6 ${getEstadoColor(muelle.estado)?.replace('bg-', 'text-')}`} />
          </div>
          <div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white">Muelle {muelle.numero}</h3>
            <Badge variant={getEstadoBadgeVariant(muelle.estado)} size="sm">
              {getIconoEstado(muelle.estado)}
              {LABELS_ESTADO_MUELLE[muelle.estado]}
            </Badge>
          </div>
        </div>
      </div>
      <div className="space-y-2 text-sm">
        <div className="flex items-center justify-between">
          <span className="text-gray-600 dark:text-gray-400">Tipo:</span>
          <span className="font-medium text-gray-900 dark:text-white">
            {muelle.tipoCompatible === 'ambos' ? 'Carga/Descarga' : LABELS_TIPO_OPERACION[muelle.tipoCompatible]}
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-gray-600 dark:text-gray-400">Capacidad:</span>
          <span className="font-medium text-gray-900 dark:text-white">{muelle.capacidadMaxima.toLocaleString()} kg</span>
        </div>
      </div>
      {transportista && (
        <div className="mt-3 p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
          <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">Camión asignado:</div>
          <div className="font-semibold text-gray-900 dark:text-white">{transportista.patente}</div>
          <div className="text-sm text-gray-600 dark:text-gray-400">{transportista.empresa}</div>
        </div>
      )}
      <div className="mt-4 flex gap-2">
        {muelle.estado === 'ocupado' && (
          <Button variant="success" size="sm" className="flex-1" onClick={(e: React.MouseEvent) => { e.stopPropagation(); onLiberarMuelle(muelle.id); }}>Liberar</Button>
        )}
        {muelle.estado === 'disponible' && (
          <Button variant="warning" size="sm" className="flex-1" onClick={(e: React.MouseEvent) => { e.stopPropagation(); onCambiarEstado(muelle.id, 'mantenimiento'); }}>
            <Wrench className="w-4 h-4" /> Mantenimiento
          </Button>
        )}
        {muelle.estado === 'mantenimiento' && (
          <Button variant="success" size="sm" className="flex-1" onClick={(e: React.MouseEvent) => { e.stopPropagation(); onCambiarEstado(muelle.id, 'disponible'); }}>
            <CheckCircle className="w-4 h-4" /> Habilitar
          </Button>
        )}
      </div>
    </motion.div>
  );
};