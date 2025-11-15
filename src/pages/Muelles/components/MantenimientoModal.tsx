import React, { useState, useEffect } from 'react';
import { Modal } from '../../../components/ui/Modal';
import { Input } from '../../../components/ui/Input';
import { Button } from '../../../components/ui/Button';

interface MantenimientoModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (razon: string) => void;
  muelleNumero: number;
}

export const MantenimientoModal: React.FC<MantenimientoModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  muelleNumero,
}) => {
  const [razonMantenimiento, setRazonMantenimiento] = useState('');

  useEffect(() => {
    if (!isOpen) {
      setRazonMantenimiento(''); // Resetear la razón cuando el modal se cierra
    }
  }, [isOpen]);

  const handleConfirm = () => {
    if (razonMantenimiento.trim()) {
      onConfirm(razonMantenimiento);
      onClose();
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={`Mantenimiento del Muelle ${muelleNumero}`}
    >
      <div className="p-4">
        <p className="text-gray-700 dark:text-gray-300 mb-4">
          Por favor, introduce la razón por la que el muelle {muelleNumero} será puesto en mantenimiento.
          Esto ayudará a otros usuarios a entender por qué no está disponible.
        </p>
        <Input
          id="razonMantenimiento"
          placeholder="Ej: Reparación de sistema hidráulico, limpieza profunda..."
          value={razonMantenimiento}
          onChange={(e) => setRazonMantenimiento(e.target.value)}
          className="mb-4"
        />
        <div className="flex justify-end gap-2">
          <Button variant="outline" onClick={onClose}>
            Cancelar
          </Button>
          <Button onClick={handleConfirm} disabled={!razonMantenimiento.trim()}>
            Confirmar
          </Button>
        </div>
      </div>
    </Modal>
  );
};
