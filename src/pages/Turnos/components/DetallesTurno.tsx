import { motion } from 'framer-motion';
import { Truck, Building2, Clock, MapPin, FileText, Star, CheckCircle, AlertCircle } from 'lucide-react';
import { Modal, Badge, Button } from '../../../components/ui';
import type { Transportista } from '../../../types';
import { useYMSStore } from '../../../stores';
import { LABELS_ESTADO_TRANSPORTISTA, LABELS_TIPO_OPERACION, LABELS_PRIORIDAD } from '../../../constants';
import { formatearFechaHora } from '../../../utils';

interface DetallesTurnoProps {
  turno: Transportista | null;
  isOpen: boolean;
  onClose: () => void;
}

export const DetallesTurno = ({ turno, isOpen, onClose }: DetallesTurnoProps) => {
  const { muelles } = useYMSStore();

  if (!turno) return null;

  const muelle = turno.muelleAsignado
    ? muelles.find((m) => m.id === turno.muelleAsignado)
    : null;

  const getEstadoIcono = (estado: Transportista['estado']) => {
    switch (estado) {
      case 'en_horario': return <CheckCircle className="w-6 h-6 text-success-500" />;
      case 'retraso_leve':
      case 'retraso_severo': return <AlertCircle className="w-6 h-6 text-warning-500" />;
      default: return <Clock className="w-6 h-6 text-info-500" />;
    }
  };

  const getBadgeVariant = (estado: Transportista['estado']) => {
    switch (estado) {
      case 'en_horario': return 'success';
      case 'retraso_leve': return 'warning';
      case 'retraso_severo': return 'danger';
      case 'en_espera': return 'info';
      default: return 'default';
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="lg" title={`Detalles del Turno - ${turno.patente}`}>
      <div className="space-y-6">
        {/* Estado */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {getEstadoIcono(turno.estado)}
            <div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                {turno.patente}
              </h3>
              <Badge variant={getBadgeVariant(turno.estado)}>
                {LABELS_ESTADO_TRANSPORTISTA[turno.estado]}
              </Badge>
            </div>
          </div>
          <Badge variant="default" size="lg">{LABELS_TIPO_OPERACION[turno.tipoOperacion]}</Badge>
        </div>

        {/* Información General */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-800 dark:text-gray-200">
          <div className="flex items-center gap-2"><Truck className="w-4 h-4 text-gray-500" /><strong className="dark:text-gray-400">Conductor:</strong> {turno.nombre}</div>
          <div className="flex items-center gap-2"><Building2 className="w-4 h-4 text-gray-500" /><strong className="dark:text-gray-400">Empresa:</strong> {turno.empresa}</div>
          <div className="flex items-center gap-2"><Clock className="w-4 h-4 text-gray-500" /><strong className="dark:text-gray-400">Hora Programada:</strong> {formatearFechaHora(turno.fechaHora)}</div>
          <div className="flex items-center gap-2"><Star className="w-4 h-4 text-gray-500" /><strong className="dark:text-gray-400">Prioridad:</strong> {LABELS_PRIORIDAD[turno.prioridad]}</div>
          {muelle && (
            <div className="flex items-center gap-2"><MapPin className="w-4 h-4 text-gray-500" /><strong className="dark:text-gray-400">Muelle Asignado:</strong> {muelle.numero}</div>
          )}
        </div>

        {/* Observaciones */}
        {turno.observaciones && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg"
          >
            <div className="flex items-center gap-2 mb-2">
              <FileText className="w-5 h-5 text-gray-600 dark:text-gray-400" />
              <h4 className="font-semibold text-gray-900 dark:text-white">
                Observaciones
              </h4>
            </div>
            <p className="text-sm text-gray-700 dark:text-gray-300 italic">"{turno.observaciones}"</p>
          </motion.div>
        )}

        {/* Botón cerrar */}
        <div className="flex justify-end pt-4 border-t border-gray-200 dark:border-gray-700">
          <Button variant="ghost" onClick={onClose}>
            Cerrar
          </Button>
        </div>
      </div>
    </Modal>
  );
};
