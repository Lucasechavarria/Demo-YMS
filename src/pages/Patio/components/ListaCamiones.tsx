import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Truck, Filter, Search, Clock, ArrowUpDown } from 'lucide-react';
import { Card, Badge, Input, Select, Button, Modal } from '../../../components/ui';
import { useYMSStore } from '../../../stores';
import type { Transportista, EstadoTransportista } from '../../../types';
import { formatearFechaHora, obtenerColorEstado } from '../../../utils';
import { LABELS_ESTADO_TRANSPORTISTA, LABELS_TIPO_OPERACION } from '../../../constants';
import { useTiempoTranscurrido } from '../../../hooks';
import { PanelAsignacion } from '../../Muelles/components/PanelAsignacion';

type CriterioOrden = 'horaLlegada' | 'tiempoEnEstado' | 'prioridad';

const CamionListItem = ({ camion, index }: { camion: Transportista; index: number }) => {
  const tiempoTranscurrido = useTiempoTranscurrido(camion.ultimoCambioEstado);
  const [modalAsignacionAbierto, setModalAsignacionAbierto] = useState(false);

  const getEstadoBadgeVariant = (estado: Transportista['estado']) => {
    switch (estado) {
      case 'en_horario': return 'success';
      case 'retraso_leve': return 'warning';
      case 'retraso_severo': return 'danger';
      case 'en_espera': return 'info';
      default: return 'default';
    }
  };

  const handleAsignarClick = () => {
    setModalAsignacionAbierto(true);
  };

  const handleCerrarModal = () => {
    setModalAsignacionAbierto(false);
  };

  return (
    <>
      <motion.div
        key={camion.id}
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: index * 0.03 }}
        className="p-3 border border-gray-200 dark:border-gray-700 rounded-lg hover:border-primary-500 dark:hover:border-primary-500 transition-all duration-200"
        style={{
          borderLeftWidth: '4px',
          borderLeftColor: obtenerColorEstado(camion.estado),
        }}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3 flex-1">
            <div
              className="p-2 rounded-lg flex-shrink-0"
              style={{ backgroundColor: `${obtenerColorEstado(camion.estado)}20` }}
            >
              <Truck
                className="w-5 h-5"
                style={{ color: obtenerColorEstado(camion.estado) }}
              />
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1 flex-wrap">
                <h4 className="font-semibold text-gray-900 dark:text-white">
                  {camion.patente}
                </h4>
                <Badge variant={getEstadoBadgeVariant(camion.estado)} size="sm">
                  {LABELS_ESTADO_TRANSPORTISTA[camion.estado]}
                </Badge>
              </div>

              <div className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
                <div>{camion.nombre} ({camion.empresa})</div>
                <div className="flex items-center gap-3 flex-wrap">
                  <span>{LABELS_TIPO_OPERACION[camion.tipoOperacion]}</span>
                  <span>•</span>
                  <span>{formatearFechaHora(camion.fechaHora)}</span>
                  {camion.muelleAsignado && (
                    <>
                      <span>•</span>
                      <span className="font-medium text-primary-600 dark:text-primary-400">
                        Muelle {camion.muelleAsignado}
                      </span>
                    </>
                  )}
                </div>
                <div className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400 mt-1">
                  <Clock className="w-3 h-3" />
                  <span>
                    Tiempo en estado actual: {tiempoTranscurrido}
                  </span>
                </div>
              </div>
            </div>
          </div>
          {!camion.muelleAsignado && camion.estado !== 'completado' && (
            <Button size="sm" onClick={handleAsignarClick}>
              Asignar
            </Button>
          )}
        </div>
      </motion.div>

      <Modal
        isOpen={modalAsignacionAbierto}
        onClose={handleCerrarModal}
        title={`Asignar Muelle a ${camion.patente}`}
      >
        <PanelAsignacion />
      </Modal>
    </>
  );
};


export const ListaCamiones = () => {
  const { transportistas } = useYMSStore();
  const [filtroEstado, setFiltroEstado] = useState<EstadoTransportista | 'todos'>('todos');
  const [busqueda, setBusqueda] = useState('');
  const [criterioOrden, setCriterioOrden] = useState<CriterioOrden>('horaLlegada');

  const camionesActivos = useMemo(() => transportistas.filter((t) => t.estado !== 'completado'), [transportistas]);

  const camionesFiltradosYOrdenados = useMemo(() => {
    const filtrados = camionesActivos.filter((camion) => {
      const cumpleFiltroEstado = filtroEstado === 'todos' || camion.estado === filtroEstado;
      const cumpleBusqueda =
        busqueda === '' ||
        camion.patente.toLowerCase().includes(busqueda.toLowerCase()) ||
        camion.empresa.toLowerCase().includes(busqueda.toLowerCase()) ||
        camion.nombre.toLowerCase().includes(busqueda.toLowerCase());
      return cumpleFiltroEstado && cumpleBusqueda;
    });

    return [...filtrados].sort((a, b) => {
      switch (criterioOrden) {
        case 'prioridad':
          const prioridadOrder = { alta: 0, media: 1, normal: 2, critica: -1 };
          return prioridadOrder[a.prioridad] - prioridadOrder[b.prioridad];
        case 'tiempoEnEstado':
          return (b.ultimoCambioEstado?.getTime() ?? 0) - (a.ultimoCambioEstado?.getTime() ?? 0);
        case 'horaLlegada':
        default:
          return (a.horaLlegada?.getTime() ?? 0) - (b.horaLlegada?.getTime() ?? 0);
      }
    });
  }, [camionesActivos, filtroEstado, busqueda, criterioOrden]);


  return (
    <Card
      title="Lista de Camiones"
      subtitle={`${camionesFiltradosYOrdenados.length} de ${camionesActivos.length} camiones`}
    >
      <div className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="md:col-span-2">
            <Input
              placeholder="Buscar por patente, empresa o conductor..."
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              icon={<Search className="w-4 h-4" />}
            />
          </div>
          <Select
            value={filtroEstado}
            onChange={(e) => setFiltroEstado(e.target.value as EstadoTransportista | 'todos')}
            options={[
              { value: 'todos', label: 'Todos los estados' },
              { value: 'en_espera', label: LABELS_ESTADO_TRANSPORTISTA.en_espera },
              { value: 'en_horario', label: LABELS_ESTADO_TRANSPORTISTA.en_horario },
              { value: 'retraso_leve', label: LABELS_ESTADO_TRANSPORTISTA.retraso_leve },
              { value: 'retraso_severo', label: LABELS_ESTADO_TRANSPORTISTA.retraso_severo },
            ]}
          />
        </div>
        
        <div className="flex items-center justify-end gap-2">
            <span className="text-sm text-gray-600 dark:text-gray-400">Ordenar por:</span>
            <Select
                value={criterioOrden}
                onChange={(e) => setCriterioOrden(e.target.value as CriterioOrden)}
                options={[
                    { value: 'horaLlegada', label: 'Hora de Llegada' },
                    { value: 'tiempoEnEstado', label: 'Tiempo en Estado' },
                    { value: 'prioridad', label: 'Prioridad' },
                ]}
                icon={<ArrowUpDown className="w-4 h-4" />}
            />
        </div>

        <div className="space-y-2 max-h-[600px] overflow-y-auto pr-2">
          {camionesFiltradosYOrdenados.length > 0 ? (
            camionesFiltradosYOrdenados.map((camion, index) => (
              <CamionListItem key={camion.id} camion={camion} index={index} />
            ))
          ) : (
            <div className="text-center py-8">
              <Filter className="w-12 h-12 text-gray-400 mx-auto mb-3" />
              <p className="text-gray-600 dark:text-gray-400">
                No se encontraron camiones con los filtros aplicados
              </p>
            </div>
          )}
        </div>
      </div>
    </Card>
  );
};
