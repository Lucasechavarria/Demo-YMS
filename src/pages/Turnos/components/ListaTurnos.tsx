import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { theme } from '../../../styles/theme';
import { Clock, Building2, MapPin, AlertCircle, CheckCircle2, Trash2, Search, Filter, FileText, User, Hash } from 'lucide-react';
import { Card, Badge, Button, Tooltip, Input, Select, Modal } from '../../../components/ui';
import { useYMSStore, useNotificacionStore } from '../../../stores';
import type { Transportista, TipoOperacion } from '../../../types';
import { formatearFechaHora } from '../../../utils';
import { LABELS_ESTADO_TRANSPORTISTA, LABELS_TIPO_OPERACION, MENSAJES } from '../../../constants';
import { DetallesTurno } from './DetallesTurno';

interface ListaTurnosProps {
  fechaFiltro?: Date | null;
}

export const ListaTurnos = ({ fechaFiltro }: ListaTurnosProps) => {
  const { transportistas, eliminarTransportista } = useYMSStore();
  const { mostrarToast } = useNotificacionStore();
  const [filtroOperacion, setFiltroOperacion] = useState<TipoOperacion | 'todos'>('todos');
  const [busqueda, setBusqueda] = useState('');
  const [turnoSeleccionado, setTurnoSeleccionado] = useState<Transportista | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [turnoAEliminar, setTurnoAEliminar] = useState<Transportista | null>(null);

  const turnosFiltrados = useMemo(() => {
    let turnosActivos = transportistas
      .filter((t) => t.estado !== 'completado')
      .sort((a, b) => new Date(a.fechaHora).getTime() - new Date(b.fechaHora).getTime());

    // Filtro por fecha
    if (fechaFiltro) {
      const inicioDia = new Date(fechaFiltro);
      inicioDia.setHours(0, 0, 0, 0);
      const finDia = new Date(fechaFiltro);
      finDia.setHours(23, 59, 59, 999);
      turnosActivos = turnosActivos.filter(t => {
        const fechaTurno = new Date(t.fechaHora);
        return fechaTurno >= inicioDia && fechaTurno <= finDia;
      });
    }

    // Filtro por tipo de operación y búsqueda
    return turnosActivos.filter((turno) => {
      const cumpleFiltroOperacion = filtroOperacion === 'todos' || turno.tipoOperacion === filtroOperacion;
      const cumpleBusqueda =
        busqueda === '' ||
        turno.patente.toLowerCase().includes(busqueda.toLowerCase()) ||
        turno.empresa.toLowerCase().includes(busqueda.toLowerCase()) ||
        turno.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
        turno.numeroReferencia.toLowerCase().includes(busqueda.toLowerCase());
      return cumpleFiltroOperacion && cumpleBusqueda;
    });
  }, [transportistas, fechaFiltro, filtroOperacion, busqueda]);

  const handleEliminar = (id: string) => {
    eliminarTransportista(id);
    mostrarToast('success', MENSAJES.TURNO_CANCELADO);
    setTurnoAEliminar(null);
  };

  const handleVerDetalles = (turno: Transportista) => {
    setTurnoSeleccionado(turno);
    setIsModalOpen(true);
  };

  const getBadgeVariant = (estado: Transportista['estado']) => {
    switch (estado) {
      case 'en_horario':
        return 'success';
      case 'retraso_leve':
        return 'warning';
      case 'retraso_severo':
        return 'danger';
      case 'en_espera':
        return 'info';
      default:
        return 'default';
    }
  };

  const getIconoEstado = (estado: Transportista['estado']) => {
    switch (estado) {
      case 'en_horario':
        return <CheckCircle2 className="w-4 h-4" />;
      case 'retraso_leve':
      case 'retraso_severo':
        return <AlertCircle className="w-4 h-4" />;
      default:
        return <Clock className="w-4 h-4" />;
    }
  };

  if (transportistas.filter(t => t.estado !== 'completado').length === 0) {
    return (
      <Card>
        <div className="text-center py-12">
          <Clock className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
            No hay turnos programados
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            Reserve un nuevo turno usando el formulario
          </p>
        </div>
      </Card>
    );
  }

    return (
    <>
      <div className="space-y-3">
        {/* Filtros */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pb-3">
          <Input
            placeholder="Buscar por patente, empresa, conductor o ref..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            icon={<Search className="w-4 h-4" />}
          />
          <Select
            value={filtroOperacion}
            onChange={(e) => setFiltroOperacion(e.target.value as TipoOperacion | 'todos')}
            options={[
              { value: 'todos', label: 'Todos los tipos de operación' },
              { value: 'carga', label: LABELS_TIPO_OPERACION.carga },
              { value: 'descarga', label: LABELS_TIPO_OPERACION.descarga },
              { value: 'carga_y_descarga', label: LABELS_TIPO_OPERACION.carga_y_descarga },
            ]}
          />
        </div>

        {turnosFiltrados.length === 0 && (
          <div className={`text-center py-8 ${theme.colors.neutral.muted}`}><Filter className="w-12 h-12 mx-auto mb-2" />No se encontraron turnos con los filtros aplicados.</div>
        )}

        <div className="space-y-3 max-h-[60vh] overflow-y-auto pr-2">
            {turnosFiltrados.map((turno: Transportista, index: number) => (
            <motion.div
              key={turno.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className={`p-4 border ${theme.colors.neutral.border} rounded-lg hover:shadow-md transition-all duration-200 ${theme.colors.surface.card}`}
            >
              <div className="flex flex-col sm:flex-row items-start justify-between gap-4">
                <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-3">
                  {/* Columna Izquierda: Info Transportista */}
                  <div className="space-y-2">
                    <h4 className={`text-xl font-bold tracking-wider ${theme.colors.neutral.text}`}>
                      {turno.patente}
                    </h4>
                    <div className={`flex items-center gap-2 text-sm ${theme.colors.neutral.muted}`}>
                      <User className="w-4 h-4 flex-shrink-0" />
                      <span>{turno.nombre}</span>
                    </div>
                    <div className={`flex items-center gap-2 text-sm ${theme.colors.neutral.muted}`}>
                      <Building2 className="w-4 h-4 flex-shrink-0" />
                      <span>{turno.empresa}</span>
                    </div>
                  </div>

                  {/* Columna Derecha: Info Turno */}
                    <div className="space-y-2">
                     <div className="flex items-center gap-2">
                      <motion.span initial={{ scale: 0.9 }} animate={{ scale: 1 }} transition={{ duration: 0.15 }}>
                        <Badge variant={getBadgeVariant(turno.estado)} size="sm">
                          {getIconoEstado(turno.estado)}
                          {LABELS_ESTADO_TRANSPORTISTA[turno.estado]}
                        </Badge>
                      </motion.span>
                      <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.05 }}>
                        <Badge variant="default" size="sm">
                          {LABELS_TIPO_OPERACION[turno.tipoOperacion]}
                        </Badge>
                      </motion.span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                      <Clock className="w-4 h-4 flex-shrink-0" />
                      <span>{formatearFechaHora(turno.fechaHora)}</span>
                    </div>
                    {turno.muelleAsignado && (
                      <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                        <MapPin className="w-4 h-4 flex-shrink-0" />
                        <span className="font-semibold">Muelle {turno.muelleAsignado}</span>
                      </div>
                    )}
                    <div className="flex items-center gap-2 text-xs text-gray-500">
                      <Hash className="w-3 h-3" />
                      <span>{turno.numeroReferencia}</span>
                    </div>
                  </div>
                </div>

                {/* Acciones */}
                <div className="flex flex-col sm:flex-row sm:items-start gap-2 pt-1">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleVerDetalles(turno)}
                    className="flex items-center gap-2"
                  >
                    <FileText className="w-4 h-4" />
                    <span>Detalles</span>
                  </Button>
                  <Tooltip content="Cancelar turno">
                    <Button
                      variant="danger"
                      size="sm"
                      onClick={() => setTurnoAEliminar(turno)}
                    >
                      <Trash2 className="w-4 h-4 text-white" />
                    </Button>
                  </Tooltip>
                </div>
              </div>
            </motion.div>
        ))}
        </div>
      </div>

      <DetallesTurno
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        turno={turnoSeleccionado}
      />

      <Modal
        isOpen={!!turnoAEliminar}
        onClose={() => setTurnoAEliminar(null)}
        title="Confirmar Cancelación"
        size="sm"
      >
        <div className="space-y-4">
          <p>
            ¿Está seguro de que desea cancelar el turno para el camión con patente{' '}
            <strong className="font-bold text-danger-600 dark:text-danger-400">{turnoAEliminar?.patente}</strong>?
          </p>
          <p className="text-sm text-gray-500">Esta acción no se puede deshacer.</p>
          <div className="flex justify-end gap-3 pt-4">
            <Button variant="ghost" onClick={() => setTurnoAEliminar(null)}>
              Volver
            </Button>
            <Button variant="danger" onClick={() => turnoAEliminar && handleEliminar(turnoAEliminar.id)}>
              Confirmar Cancelación
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
};
