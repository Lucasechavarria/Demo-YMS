import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Card, Button, Modal, Badge, ProgressBar } from '../../../components/ui';
import { theme } from '../../../styles/theme';
import { useYMSStore, useNotificacionStore } from '../../../stores';
import { useTiempoTranscurrido } from '../../../hooks';
import type { Muelle } from '../../../types';
import { MENSAJES, LABELS_ESTADO_MUELLE } from '../../../constants';
import { obtenerColorEstadoMuelle } from '../../../utils';
import { Truck, Building2, Wrench, Check, User, Timer } from 'lucide-react';

const TIEMPO_OPERACION_ESTIMADO_MIN = 120; // 2 horas

interface MuelleCardProps {
  muelle: Muelle;
  onSelectMuelle?: (muelle: Muelle) => void;
  onLiberarClick: (muelle: Muelle) => void;
  onPonerEnMantenimientoClick: (muelle: Muelle) => void;
  onHabilitarClick: (id: string, estado: Muelle['estado']) => void;
}

const MuelleCard = ({ muelle, onSelectMuelle, onLiberarClick, onPonerEnMantenimientoClick, onHabilitarClick }: MuelleCardProps) => {
  const { transportistas } = useYMSStore();
  const transportistaAsignado = useMemo(() => 
    muelle.camionAsignado ? transportistas.find((t) => t.id === muelle.camionAsignado) : null,
    [muelle.camionAsignado, transportistas]
  );

  const tiempoTranscurrido = useTiempoTranscurrido(muelle.ultimoCambioEstado);
  
  const color = obtenerColorEstadoMuelle(muelle.estado);
  const itemVariants = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } };

  const progresoOperacion = useMemo(() => {
    if (muelle.estado === 'ocupado' && transportistaAsignado?.horaLlegada) {
      const ahora = new Date();
      const inicio = new Date(transportistaAsignado.horaLlegada);
      const transcurrido = (ahora.getTime() - inicio.getTime()) / (1000 * 60);
      return Math.min(100, (transcurrido / TIEMPO_OPERACION_ESTIMADO_MIN) * 100);
    }
    return 0;
  }, [muelle.estado, transportistaAsignado?.horaLlegada]);

  return (
    <motion.div
      variants={itemVariants}
      className={`flex flex-col p-4 border rounded-lg shadow-sm ${theme.colors.surface.card} hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer`}
      style={{ borderLeft: `5px solid ${color}` }}
      onClick={onSelectMuelle ? () => onSelectMuelle(muelle) : undefined}
      animate={muelle.estado === 'disponible' ? {
        borderColor: [color, '#10B981', color],
        transition: { duration: 2, repeat: Infinity, ease: "easeInOut" }
      } : {}}
    >
      <div className="flex justify-between items-center mb-3">
        <h4 className={`text-lg font-bold ${theme.colors.neutral.text}`}>Muelle {muelle.numero}</h4>
        <motion.span initial={{ scale: 0.9 }} animate={{ scale: 1 }} transition={{ duration: 0.12 }}>
          <Badge variant={muelle.estado === 'disponible' ? 'success' : muelle.estado === 'ocupado' ? 'warning' : 'danger'}>
            {LABELS_ESTADO_MUELLE[muelle.estado]}
          </Badge>
        </motion.span>
      </div>

      <div className="flex-grow space-y-3 text-sm text-gray-600 dark:text-gray-400 mb-4 min-h-[120px]">
        {muelle.estado === 'ocupado' && transportistaAsignado ? (
          <div className="space-y-2">
            <div className="p-3 bg-gray-50 dark:bg-gray-700/50 rounded-md">
              <div className="flex items-center gap-2 font-semibold text-gray-800 dark:text-gray-200">
                <Truck className="w-4 h-4" />
                <span>{transportistaAsignado.patente}</span>
              </div>
              <div className="flex items-center gap-2"><User className="w-4 h-4" /><span>{transportistaAsignado.nombre}</span></div>
              <div className="flex items-center gap-2"><Building2 className="w-4 h-4" /><span>{transportistaAsignado.empresa}</span></div>
            </div>
            <div className="px-1 space-y-2">
              <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
                <div className="flex items-center gap-1"><Timer className="w-3 h-3" /> <span>{useTiempoTranscurrido(transportistaAsignado.horaLlegada)}</span></div>
                <span>{Math.round(progresoOperacion)}%</span>
              </div>
              <ProgressBar value={progresoOperacion} variant="warning" />
            </div>
          </div>
        ) : muelle.estado === 'disponible' ? (
          <div className="flex flex-col items-center justify-center text-center h-full p-3 text-success-600 dark:text-success-400">
            <Check className="w-10 h-10 mb-2" />
            <span className="font-semibold text-gray-900 dark:text-white">Operativo y esperando vehículo</span>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center text-center h-full p-3 text-danger-600 dark:text-danger-400">
            <Wrench className="w-10 h-10 mb-2" />
            <span className="font-semibold italic text-gray-900 dark:text-white">"{muelle.motivoMantenimiento || 'Fuera de servicio'}"</span>
            {muelle.ultimoCambioEstado && <span className="text-xs mt-1 text-gray-700 dark:text-gray-300">Desde hace: {tiempoTranscurrido}</span>}
          </div>
        )}
      </div>

      <div className="mt-auto flex justify-end">
        {muelle.estado === 'ocupado' && (
          <Button variant="danger" size="sm" onClick={(e) => { e.stopPropagation(); onLiberarClick(muelle); }}>
            Liberar
          </Button>
        )}
        {muelle.estado === 'disponible' && (
          <Button variant="warning" outline size="sm" onClick={(e) => { e.stopPropagation(); onPonerEnMantenimientoClick(muelle); }}>
            A Mantenimiento
          </Button>
        )}
        {muelle.estado === 'mantenimiento' && (
          <Button variant="success" size="sm" onClick={(e) => { e.stopPropagation(); onHabilitarClick(muelle.id, 'disponible'); }}>
            Habilitar
          </Button>
        )}
      </div>
    </motion.div>
  );
};


interface GridMuellesProps {
  onSelectMuelle?: (muelle: Muelle) => void;
}

export const GridMuelles = ({ onSelectMuelle }: GridMuellesProps) => {
  const { muelles, liberarMuelle, actualizarEstadoMuelle, ponerEnMantenimiento } = useYMSStore();
  const { mostrarToast } = useNotificacionStore();
  const [muelleAProcesar, setMuelleAProcesar] = useState<Muelle | null>(null);
  const [muelleParaMantenimiento, setMuelleParaMantenimiento] = useState<Muelle | null>(null);
  const [razonMantenimiento, setRazonMantenimiento] = useState('');

  const handleLiberar = (muelleId: string) => {
    liberarMuelle(muelleId);
    mostrarToast('success', MENSAJES.MUELLE_LIBERADO);
    setMuelleAProcesar(null);
  };

  const handleAbrirModalMantenimiento = (muelle: Muelle) => {
    setMuelleParaMantenimiento(muelle);
  };

  const handleConfirmarMantenimiento = () => {
    if (!muelleParaMantenimiento || !razonMantenimiento.trim()) {
      mostrarToast('error', 'Debe proporcionar un motivo para el mantenimiento.');
      return;
    }
    ponerEnMantenimiento(muelleParaMantenimiento.id, razonMantenimiento);
    mostrarToast('info', `El muelle ${muelleParaMantenimiento.numero} ha sido puesto en mantenimiento.`);
    setMuelleParaMantenimiento(null);
    setRazonMantenimiento('');
  };

  const handleHabilitarMuelle = (muelleId: string) => {
    actualizarEstadoMuelle(muelleId, 'disponible');
    const muelle = muelles.find(m => m.id === muelleId);
    if (muelle) {
      mostrarToast('success', `El muelle ${muelle.numero} ha sido habilitado.`);
    }
  };

  const containerVariants = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.05 } } };
  
  const muellesDisponibles = muelles.filter(m => m.estado === 'disponible').length;

  return (
    <>
      <Card title="Estado de Muelles" subtitle={`${muelles.length} muelles en total | ${muellesDisponibles} disponibles ahora`}>
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
          variants={containerVariants}
          initial="hidden"
          animate="show"
        >
          {muelles.map((muelle) => (
            <MuelleCard 
              key={muelle.id}
              muelle={muelle}
              onSelectMuelle={onSelectMuelle}
              onLiberarClick={setMuelleAProcesar}
              onPonerEnMantenimientoClick={handleAbrirModalMantenimiento}
              onHabilitarClick={handleHabilitarMuelle}
            />
          ))}
        </motion.div>
      </Card>

      {/* Modal de Liberación */}
      <Modal isOpen={!!muelleAProcesar} onClose={() => setMuelleAProcesar(null)} title={`Confirmar Liberación - Muelle ${muelleAProcesar?.numero}`} size="sm">
        <div className="space-y-4">
          <p>¿Está seguro de que desea liberar el muelle <strong className="font-bold">{muelleAProcesar?.numero}</strong>? El camión será marcado como completado.</p>
          <p className="text-sm text-gray-500">Esta acción es irreversible.</p>
          <div className="flex justify-end gap-3 pt-4">
            <Button variant="ghost" onClick={() => setMuelleAProcesar(null)}>Cancelar</Button>
            <Button variant="danger" onClick={() => muelleAProcesar && handleLiberar(muelleAProcesar.id)}>Sí, Liberar Muelle</Button>
          </div>
        </div>
      </Modal>

      {/* Modal de Mantenimiento */}
      <Modal isOpen={!!muelleParaMantenimiento} onClose={() => setMuelleParaMantenimiento(null)} title={`Poner en Mantenimiento - Muelle ${muelleParaMantenimiento?.numero}`} size="md">
        <div className="space-y-4">
          <p>Por favor, especifique el motivo por el cual el muelle <strong className="font-bold">{muelleParaMantenimiento?.numero}</strong> entra en mantenimiento.</p>
          <textarea
            id="razon-mantenimiento"
            className="w-full p-2 border rounded-md dark:bg-gray-700 dark:border-gray-600 focus:ring-2 focus:ring-blue-500"
            rows={4}
            value={razonMantenimiento}
            onChange={(e) => setRazonMantenimiento(e.target.value)}
            placeholder="Ej: Falla en el sistema hidráulico, limpieza programada, etc."
          />
          <div className="flex justify-end gap-3 pt-4">
            <Button variant="ghost" onClick={() => { setMuelleParaMantenimiento(null); setRazonMantenimiento(''); }}>Cancelar</Button>
            <Button variant="warning" onClick={handleConfirmarMantenimiento}>Confirmar Mantenimiento</Button>
          </div>
        </div>
      </Modal>
    </>
  );
};
