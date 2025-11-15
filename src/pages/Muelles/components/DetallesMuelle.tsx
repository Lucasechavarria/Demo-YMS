import { useState } from 'react';
import { motion } from 'framer-motion';
import { Warehouse, Package, Wrench, Calendar, CheckCircle, Hammer } from 'lucide-react';
import { Modal, Badge, Button, Input } from '../../../components/ui';
import type { Muelle } from '../../../types';
import { useYMSStore } from '../../../stores';
import { LABELS_ESTADO_MUELLE, LABELS_TIPO_OPERACION } from '../../../constants';
import { formatearFecha } from '../../../utils';

interface DetallesMuelleProps {
  muelle: Muelle | null;
  isOpen: boolean;
  onClose: () => void;
}

export const DetallesMuelle = ({ muelle, isOpen, onClose }: DetallesMuelleProps) => {
  const { transportistas, ponerEnMantenimiento, actualizarEstadoMuelle } = useYMSStore();
  const [showMaintenanceModal, setShowMaintenanceModal] = useState(false);
  const [maintenanceReason, setMaintenanceReason] = useState('');

  if (!muelle) return null;

  const transportista = muelle.camionAsignado
    ? transportistas.find((t) => t.id === muelle.camionAsignado)
    : null;

  const getEstadoColor = (estado: Muelle['estado']) => {
    switch (estado) {
      case 'disponible':
        return 'text-success-500';
      case 'ocupado':
        return 'text-warning-500';
      case 'mantenimiento':
        return 'text-danger-500';
    }
  };

  const getEstadoBadgeVariant = (estado: Muelle['estado']) => {
    switch (estado) {
      case 'disponible':
        return 'success';
      case 'ocupado':
        return 'warning';
      case 'mantenimiento':
        return 'danger';
    }
  };

  const handleOpenMaintenanceModal = () => {
    setShowMaintenanceModal(true);
  };

  const handleCloseMaintenanceModal = () => {
    setShowMaintenanceModal(false);
    setMaintenanceReason('');
  };

  const handleConfirmMaintenance = () => {
    if (muelle && maintenanceReason.trim()) {
      ponerEnMantenimiento(muelle.id, maintenanceReason);
      handleCloseMaintenanceModal();
      onClose(); // Cerrar el modal de detalles también
    }
  };

  const handleLiberarMantenimiento = () => {
    if (muelle) {
      actualizarEstadoMuelle(muelle.id, 'disponible');
      onClose();
    }
  };

  return (
    <>
      <Modal isOpen={isOpen} onClose={onClose} size="lg" title={`Detalles - Muelle ${muelle.numero}`}>
        <div className="space-y-6">
          {/* Estado */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Warehouse className={`w-8 h-8 ${getEstadoColor(muelle.estado)}`} />
              <div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                  Muelle {muelle.numero}
                </h3>
                <Badge variant={getEstadoBadgeVariant(muelle.estado)}>
                  {LABELS_ESTADO_MUELLE[muelle.estado]}
                </Badge>
              </div>
            </div>
          </div>

          {/* Información General */}
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
              <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                Tipo Compatible
              </div>
              <div className="font-semibold text-gray-900 dark:text-white">
                {muelle.tipoCompatible === 'ambos'
                  ? 'Carga y Descarga'
                  : LABELS_TIPO_OPERACION[muelle.tipoCompatible]}
              </div>
            </div>

            <div className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
              <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                Capacidad Máxima
              </div>
              <div className="font-semibold text-gray-900 dark:text-white">
                {muelle.capacidadMaxima.toLocaleString()} kg
              </div>
            </div>
          </div>

          {/* Camión Asignado */}
          {transportista && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-4 bg-primary-50 dark:bg-primary-900/20 border border-primary-200 dark:border-primary-800 rounded-lg"
            >
              <div className="flex items-center gap-2 mb-3">
                <Package className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                <h4 className="font-semibold text-gray-900 dark:text-white">
                  Camión Asignado
                </h4>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Patente:</span>
                  <span className="font-medium text-gray-900 dark:text-white">
                    {transportista.patente}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Conductor:</span>
                  <span className="font-medium text-gray-900 dark:text-white">
                    {transportista.nombre}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Empresa:</span>
                  <span className="font-medium text-gray-900 dark:text-white">
                    {transportista.empresa}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Operación:</span>
                  <Badge variant="info" size="sm">
                    {LABELS_TIPO_OPERACION[transportista.tipoOperacion]}
                  </Badge>
                </div>
              </div>
            </motion.div>
          )}

          {/* Equipamiento */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Wrench className="w-5 h-5 text-gray-600 dark:text-gray-400" />
              <h4 className="font-semibold text-gray-900 dark:text-white">
                Equipamiento Disponible
              </h4>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {muelle.equipamiento.map((equipo) => (
                <div
                  key={equipo}
                  className="flex items-center gap-2 p-2 bg-gray-50 dark:bg-gray-700/50 rounded-lg"
                >
                  <CheckCircle className="w-4 h-4 text-success-500 flex-shrink-0" />
                  <span className="text-sm text-gray-700 dark:text-gray-300">{equipo}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Mantenimiento */}
          {(muelle.ultimoMantenimiento || muelle.proximoMantenimiento || muelle.estado === 'mantenimiento') && (
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Calendar className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                <h4 className="font-semibold text-gray-900 dark:text-white">
                  Información de Mantenimiento
                </h4>
              </div>
              <div className="space-y-2">
                {muelle.ultimoMantenimiento && (
                  <div className="flex justify-between p-2 bg-gray-50 dark:bg-gray-700/50 rounded">
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      Último mantenimiento:
                    </span>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">
                      {formatearFecha(muelle.ultimoMantenimiento)}
                    </span>
                  </div>
                )}
                {muelle.proximoMantenimiento && (
                  <div className="flex justify-between p-2 bg-gray-50 dark:bg-gray-700/50 rounded">
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      Próximo mantenimiento:
                    </span>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">
                      {formatearFecha(muelle.proximoMantenimiento)}
                    </span>
                  </div>
                )}
                {muelle.estado === 'mantenimiento' && muelle.motivoMantenimiento && (
                  <div className="p-3 bg-danger-50 dark:bg-danger-900/20 border border-danger-200 dark:border-danger-800 rounded-lg">
                    <p className="text-sm font-semibold text-danger-700 dark:text-danger-300 mb-1">
                      Motivo de Mantenimiento:
                    </p>
                    <p className="text-sm text-danger-600 dark:text-danger-400">
                      {muelle.motivoMantenimiento}
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Botones de acción */}
          <div className="flex justify-end gap-3 pt-4 border-t border-gray-200 dark:border-gray-700">
            {muelle.estado !== 'mantenimiento' ? (
              <Button variant="danger" icon={<Hammer />} onClick={handleOpenMaintenanceModal}>
                Poner en Mantenimiento
              </Button>
            ) : (
              <Button variant="success" onClick={handleLiberarMantenimiento}>
                Liberar de Mantenimiento
              </Button>
            )}
            <Button variant="ghost" onClick={onClose}>
              Cerrar
            </Button>
          </div>
        </div>
      </Modal>

      {/* Modal de Confirmación de Mantenimiento */}
      <Modal
        isOpen={showMaintenanceModal}
        onClose={handleCloseMaintenanceModal}
        title={`Muelle ${muelle.numero} - Poner en Mantenimiento`}
        size="sm"
      >
        <div className="space-y-4">
          <p className="text-gray-700 dark:text-gray-300">
            Por favor, introduce el motivo por el cual el muelle {muelle.numero} será puesto en mantenimiento.
            Esto lo dejará inoperativo hasta que sea liberado.
          </p>
          <Input
            id="maintenance-reason"
            placeholder="Motivo del mantenimiento (ej: reparación de rampa, limpieza profunda)"
            value={maintenanceReason}
            onChange={(e) => setMaintenanceReason(e.target.value)}
            className="w-full"
          />
          <div className="flex justify-end gap-3">
            <Button variant="ghost" onClick={handleCloseMaintenanceModal}>
              Cancelar
            </Button>
            <Button variant="danger" onClick={handleConfirmMaintenance} disabled={!maintenanceReason.trim()}>
              Confirmar Mantenimiento
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
};
