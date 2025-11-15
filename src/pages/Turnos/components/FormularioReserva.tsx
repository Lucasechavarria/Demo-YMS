import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Truck, Building2, Car, Eraser, Clock, Star, ShieldAlert, ShieldCheck } from 'lucide-react';
import { Button, Input, Select, Card } from '../../../components/ui';
import { useYMSStore, useNotificacionStore } from '../../../stores';
import type { FormularioTurno, TipoOperacion, Prioridad } from '../../../types';
import { generarNumeroReferencia, validarPatente } from '../../../utils';
import { MENSAJES, LABELS_TIPO_OPERACION } from '../../../constants';

interface FormularioReservaProps {
  onSuccess?: () => void;
  fechaHoraInicial?: Date | null;
}

const formatearFechaParaInput = (fecha: Date): string => {
  const anio = fecha.getFullYear();
  const mes = (fecha.getMonth() + 1).toString().padStart(2, '0');
  const dia = fecha.getDate().toString().padStart(2, '0');
  return `${anio}-${mes}-${dia}`;
};

const formatearHoraParaInput = (fecha: Date): string => {
  return `${fecha.getHours().toString().padStart(2, '0')}:${fecha.getMinutes().toString().padStart(2, '0')}`;
};

const prioridades: { value: Prioridad; label: string; icon: React.ReactNode; color: string }[] = [
  { value: 'normal', label: 'Normal', icon: <ShieldCheck className="w-4 h-4" />, color: 'border-gray-300 dark:border-gray-600' },
  { value: 'alta', label: 'Alta', icon: <ShieldAlert className="w-4 h-4" />, color: 'border-warning-500' },
  { value: 'critica', label: 'Crítica', icon: <Star className="w-4 h-4" />, color: 'border-danger-500' },
];

export const FormularioReserva = ({ onSuccess, fechaHoraInicial }: FormularioReservaProps) => {
  const { agregarTransportista } = useYMSStore();
  const { mostrarToast } = useNotificacionStore();

  const [formData, setFormData] = useState<FormularioTurno>({
    nombre: '',
    empresa: '',
    patente: '',
    tipoOperacion: 'carga',
    fecha: formatearFechaParaInput(new Date()),
    hora: '',
    prioridad: 'normal',
    observaciones: '',
  });

  useEffect(() => {
    if (fechaHoraInicial) {
      setFormData(prev => ({
        ...prev,
        fecha: formatearFechaParaInput(fechaHoraInicial),
        hora: formatearHoraParaInput(fechaHoraInicial),
      }));
    }
  }, [fechaHoraInicial]);

  const [errors, setErrors] = useState<Partial<Record<keyof FormularioTurno, string>>>({});

  const handleChange = (field: keyof FormularioTurno, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    // Limpiar error del campo al escribir
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Partial<Record<keyof FormularioTurno, string>> = {};

    if (!formData.nombre.trim()) {
      newErrors.nombre = MENSAJES.CAMPO_REQUERIDO;
    }
    if (!formData.empresa.trim()) {
      newErrors.empresa = MENSAJES.CAMPO_REQUERIDO;
    }
    if (!formData.patente.trim()) {
      newErrors.patente = MENSAJES.CAMPO_REQUERIDO;
    } else if (!validarPatente(formData.patente.trim())) {
      newErrors.patente = MENSAJES.FORMATO_INVALIDO;
    }
    if (!formData.fecha) {
      newErrors.fecha = MENSAJES.CAMPO_REQUERIDO;
    }
    if (!formData.hora) {
      newErrors.hora = MENSAJES.CAMPO_REQUERIDO;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      mostrarToast('error', 'Por favor, complete todos los campos requeridos.');
      return;
    }

    // Crear fecha y hora combinadas
    const [year, month, day] = formData.fecha.split('-').map(Number);
    const [hours, minutes] = formData.hora.split(':').map(Number);
    const fechaHora = new Date(year, month - 1, day, hours, minutes);

    // Agregar transportista
    agregarTransportista({
      nombre: formData.nombre,
      empresa: formData.empresa,
      patente: formData.patente.toUpperCase(),
      tipoOperacion: formData.tipoOperacion as TipoOperacion,
      fechaHora,
      estado: 'en_espera',
      numeroReferencia: generarNumeroReferencia(),
      prioridad: formData.prioridad as Prioridad,
      observaciones: formData.observaciones,
      horaLlegada: undefined,
    });

    mostrarToast('success', MENSAJES.TURNO_CREADO, 'Turno Confirmado');

    // Resetear formulario
    setFormData({
      nombre: '',
      empresa: '',
      patente: '',
      tipoOperacion: 'carga',
      fecha: formatearFechaParaInput(new Date()),
      hora: '',
      prioridad: 'normal',
      observaciones: '',
    });

    onSuccess?.();
  };

  return (
    <Card title="Reservar Nuevo Turno" subtitle="Complete los datos del transportista">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Nombre */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <Input
              label="Nombre del Conductor"
              placeholder="Ej: Juan Pérez"
              value={formData.nombre}
              onChange={(e) => handleChange('nombre', e.target.value)}
              error={errors.nombre}
              required
              icon={<Truck className="w-4 h-4" />}
            />
          </motion.div>

          {/* Empresa */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
            <Input
              label="Empresa Transportista"
              placeholder="Ej: Transportes ABC"
              value={formData.empresa}
              onChange={(e) => handleChange('empresa', e.target.value)}
              error={errors.empresa}
              required
              icon={<Building2 className="w-4 h-4" />}
            />
          </motion.div>

          {/* Patente */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <Input
              label="Patente del Camión / Matrícula"
              placeholder="Ej: AA123AA o ABC123"
              value={formData.patente}
              onChange={(e) => handleChange('patente', e.target.value.toUpperCase())}
              error={errors.patente}
              icon={<Car className="w-4 h-4" />}
              required
            />
          </motion.div>

          {/* Tipo de Operación */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
            <Select
              label="Tipo de Operación"
              value={formData.tipoOperacion}
              onChange={(e) => handleChange('tipoOperacion', e.target.value)}
              options={[
                { value: 'carga', label: LABELS_TIPO_OPERACION.carga },
                { value: 'descarga', label: LABELS_TIPO_OPERACION.descarga },
                { value: 'carga_y_descarga', label: LABELS_TIPO_OPERACION.carga_y_descarga },
              ]}
              required
            />
          </motion.div>

          {/* Fecha */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            <Input
              type="date"
              label="Fecha"
              value={formData.fecha}
              onChange={(e) => handleChange('fecha', e.target.value)}
              error={errors.fecha}
              disabled={!!fechaHoraInicial}
              icon={<Calendar className="w-4 h-4" />}
              required
              min={formatearFechaParaInput(new Date())}
            />
          </motion.div>

          {/* Hora */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}>
            <Input
              type="time"
              label="Hora"
              value={formData.hora}
              onChange={(e) => handleChange('hora', e.target.value)}
              error={errors.hora}
              icon={<Clock className="w-4 h-4" />}
              disabled={!!fechaHoraInicial}
              required
            />
          </motion.div>

          {/* Prioridad */}
          <motion.div className="md:col-span-2" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4}}>
            <div>
              <label className="block text-base font-medium text-gray-700 dark:text-gray-300 mb-2">
                Prioridad
              </label>
              <div className="grid grid-cols-3 gap-3">
                {prioridades.map(({ value, label, icon, color }) => (
                  <button
                    type="button"
                    key={value}
                    onClick={() => handleChange('prioridad', value)}
                    className={`flex items-center justify-center gap-2 p-3 border-2 rounded-lg transition-all duration-200 ${
                      formData.prioridad === value
                        ? `${color} ring-2 ring-offset-2 dark:ring-offset-gray-900 ring-primary-500 bg-primary-50 dark:bg-primary-900/30`
                        : `${color} bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700`
                    }`}
                  >
                    {icon}
                    <span className="font-semibold dark:text-gray-100">{label}</span>
                  </button>
                ))}
              </div>
              <p className="mt-2 text-base text-gray-500 dark:text-gray-400">
                Seleccione la prioridad según la urgencia de la operación.
              </p>
            </div>
          </motion.div>

          {/* Observaciones */}
          <motion.div className="md:col-span-2" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45}}>
            <label className="block text-base font-medium text-gray-700 dark:text-gray-300 mb-1">
              Observaciones
            </label>
            <textarea
              value={formData.observaciones}
              onChange={(e) => handleChange('observaciones', e.target.value)}
              placeholder="Información adicional (opcional)"
              rows={4}
              maxLength={500}
              className="w-full px-4 py-2 text-base border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200"
            />
          </motion.div>
        </div>

        {/* Botones */}
        <motion.div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-gray-200 dark:border-gray-700" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
            <Button type="submit" variant="primary" className="flex-1 text-base py-2.5">
              <Calendar className="w-4 h-4" />
              Reservar Turno
            </Button>
            <Button
              type="button"
              variant="outline"
              className="flex-1 sm:flex-none text-base py-2.5"
              onClick={() => {
                setFormData({
                  nombre: '',
                  empresa: '',
                  patente: '',
                  tipoOperacion: 'carga',
                  fecha: formatearFechaParaInput(new Date()),
                  hora: '',
                  prioridad: 'normal',
                  observaciones: '',
                });
                setErrors({});
              }}
            >
              <Eraser className="w-4 h-4" />
              Limpiar
            </Button>
        </motion.div>
      </form>
    </Card>
  );
};
