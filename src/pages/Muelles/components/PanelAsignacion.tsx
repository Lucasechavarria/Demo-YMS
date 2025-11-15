import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Truck, ArrowRight, MapPin, AlertCircle } from 'lucide-react';
import { Card, Button, Select, Badge } from '../../../components/ui';
import { useYMSStore, useNotificacionStore } from '../../../stores';
import { wmsService } from '../../../services/wmsService';
import { MENSAJES, LABELS_TIPO_OPERACION } from '../../../constants';

export const PanelAsignacion = () => {
  const { transportistas, muelles, asignarMuelle } = useYMSStore();
  const { mostrarToast } = useNotificacionStore();

  const [transportistaSeleccionado, setTransportistaSeleccionado] = useState('');
  const [muelleSeleccionado, setMuelleSeleccionado] = useState('');

  // Filtrar transportistas sin muelle asignado
  const transportistasDisponibles = transportistas.filter(
    (t) => !t.muelleAsignado && t.estado !== 'completado'
  );

  // Filtrar muelles disponibles
  const muellesDisponibles = muelles.filter((m) => m.estado === 'disponible');

  const handleAsignar = () => {
    if (!transportistaSeleccionado || !muelleSeleccionado) {
      mostrarToast('warning', 'Seleccione un camión y un muelle');
      return;
    }

    const transportista = transportistas.find((t) => t.id === transportistaSeleccionado);
    const muelle = muelles.find((m) => m.id === muelleSeleccionado);

    if (!transportista || !muelle) return;

    // Verificar compatibilidad de tipo
    if (
      muelle.tipoCompatible !== 'ambos' &&
      muelle.tipoCompatible !== transportista.tipoOperacion
    ) {
      mostrarToast(
        'error',
        `El muelle ${muelle.numero} no es compatible con operaciones de ${LABELS_TIPO_OPERACION[transportista.tipoOperacion]}`
      );
      return;
    }

    asignarMuelle(muelleSeleccionado, transportistaSeleccionado);
    mostrarToast(
      'success',
      `Camión ${transportista.patente} asignado al muelle ${muelle.numero}`,
      MENSAJES.MUELLE_ASIGNADO
    );

    // Resetear selección
    setTransportistaSeleccionado('');
    setMuelleSeleccionado('');
  };

  const transportistaInfo = transportistas.find((t) => t.id === transportistaSeleccionado);
  const muelleInfo = muelles.find((m) => m.id === muelleSeleccionado);

  return (
    <Card
      title="Asignación de Muelles"
      subtitle="Asigne camiones a muelles disponibles. Ahora puede asignar un muelle directamente por la patente seleccionada (rápido, sin pasos adicionales)."
    >
      <div className="space-y-6">
        {/* Nota contextual: reemplazo del texto genérico por información sobre asignación por patente */}
        {/* Alertas */}
        {transportistasDisponibles.length === 0 && (
          <div className="flex items-center gap-3 p-4 bg-warning-50 dark:bg-warning-900/20 border border-warning-200 dark:border-warning-800 rounded-lg">
            <AlertCircle className="w-5 h-5 text-warning-600 dark:text-warning-400 flex-shrink-0" />
            <p className="text-sm text-warning-700 dark:text-warning-300">
              No hay camiones en espera de asignación
            </p>
          </div>
        )}

        {muellesDisponibles.length === 0 && (
          <div className="flex items-center gap-3 p-4 bg-danger-50 dark:bg-danger-900/20 border border-danger-200 dark:border-danger-800 rounded-lg">
            <AlertCircle className="w-5 h-5 text-danger-600 dark:text-danger-400 flex-shrink-0" />
            <p className="text-sm text-danger-700 dark:text-danger-300">
              No hay muelles disponibles en este momento
            </p>
          </div>
        )}

        {/* Selectores */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Selector de Camión */}
          <div>
            <Select
              label="Seleccionar Camión"
              value={transportistaSeleccionado}
              onChange={(e) => setTransportistaSeleccionado(e.target.value)}
              placeholder="Seleccione un camión..."
              options={[
                { value: '', label: 'Seleccione un camión...', disabled: true },
                ...transportistasDisponibles.map((t) => ({
                  value: t.id,
                  label: `${t.patente} - ${t.empresa} (${LABELS_TIPO_OPERACION[t.tipoOperacion]})`,
                })),
              ]}
              disabled={transportistasDisponibles.length === 0}
            />
          </div>

          {/* Selector de Muelle */}
          <div>
            <Select
              label="Seleccionar Muelle"
              value={muelleSeleccionado}
              onChange={(e) => setMuelleSeleccionado(e.target.value)}
              placeholder="Seleccione un muelle..."
              options={[
                { value: '', label: 'Seleccione un muelle...', disabled: true },
                ...muellesDisponibles.map((m) => ({
                  value: m.id,
                  label: `Muelle ${m.numero} - ${
                    m.tipoCompatible === 'ambos'
                      ? 'Carga/Descarga'
                      : LABELS_TIPO_OPERACION[m.tipoCompatible]
                  }`,
                })),
              ]}
              disabled={muellesDisponibles.length === 0}
            />
          </div>
        </div>

        {/* Vista previa de asignación */}
        <AnimatePresence>
          {transportistaSeleccionado && muelleSeleccionado && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <div className="p-4 bg-violet-50 dark:bg-violet-900/20 border border-violet-200 dark:border-violet-800 rounded-lg">
                <div className="flex items-center justify-around gap-4">
                  {/* Camión */}
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <Truck className="w-5 h-5 text-violet-600 dark:text-violet-400" />
                      <span className="font-bold text-lg text-gray-900 dark:text-white">
                        {transportistaInfo?.patente}
                      </span>
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      {transportistaInfo?.empresa}
                    </div>
                    <Badge variant="default" size="sm" className="mt-2">
                      {transportistaInfo && LABELS_TIPO_OPERACION[transportistaInfo.tipoOperacion]}
                    </Badge>
                  </div>

                  {/* Flecha */}
                  <ArrowRight className="w-6 h-6 text-violet-500 flex-shrink-0" />

                  {/* Muelle */}
                  <div className="flex-1 text-right">
                    <div className="flex items-center justify-end gap-2 mb-2">
                      <span className="font-bold text-lg text-gray-900 dark:text-white">
                        Muelle {muelleInfo?.numero}
                      </span>
                      <MapPin className="w-5 h-5 text-violet-600 dark:text-violet-400" />
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      Capacidad: {muelleInfo?.capacidadMaxima.toLocaleString()} kg
                    </div>
                    <Badge variant="success" size="sm" className="mt-2">
                      {muelleInfo?.tipoCompatible === 'ambos'
                        ? 'Carga/Descarga'
                        : muelleInfo && LABELS_TIPO_OPERACION[muelleInfo.tipoCompatible]}
                    </Badge>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Botón de asignación */}
        <div className="flex gap-3">
          <Button
            variant="primary"
            className="flex-1"
            onClick={handleAsignar}
            disabled={!transportistaSeleccionado || !muelleSeleccionado}
          >
            <MapPin className="w-4 h-4" />
            Asignar Muelle
          </Button>

          <Button
            variant="success"
            className="flex-1"
            onClick={async () => {
              if (!transportistaSeleccionado) {
                mostrarToast('warning', 'Seleccione la patente del camión antes de asignar');
                return;
              }

              // Buscar transportista completo
              const transportista = transportistas.find((t) => t.id === transportistaSeleccionado);
              if (!transportista) {
                mostrarToast('error', 'Transportista no encontrado');
                return;
              }

              mostrarToast('info', 'Solicitando muelle sugerido...');
              try {
                const resp = await wmsService.solicitarAsignacionMuelle(transportista, '');
                // Resp.muelleAsignado puede ser algo como 'MUELLE-3' -> extraer número
                let objetivo: string | undefined;
                if (resp.muelleAsignado) {
                  const m = resp.muelleAsignado.match(/(\d+)$/);
                  if (m) {
                    const numero = Number(m[1]);
                    const encontrado = muelles.find(x => x.numero === numero);
                    if (encontrado) objetivo = encontrado.id;
                  }
                }

                // Si no encontró sugerido, tomar primer muelle disponible
                const fallback = muelles.find(m => m.estado === 'disponible');
                if (!objetivo && fallback) objetivo = fallback.id;

                if (!objetivo) {
                  mostrarToast('error', 'No hay muelles disponibles para asignar');
                  return;
                }

                asignarMuelle(objetivo, transportistaSeleccionado);
                mostrarToast('success', `Patente ${transportista.patente} asignada al muelle sugerido.`);
                setTransportistaSeleccionado('');
                setMuelleSeleccionado('');
              } catch (err) {
                console.error(err);
                mostrarToast('error', 'Error al solicitar muelle sugerido');
              }
            }}
            disabled={!transportistaSeleccionado}
          >
            Asignar por Patente (rápido)
          </Button>
        </div>

        {/* Estadísticas */}
        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-200 dark:border-gray-700">
          <div className="text-center">
            <div className="text-2xl font-bold text-gray-900 dark:text-white">
              {transportistasDisponibles.length}
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">
              Camiones en espera
            </div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-gray-900 dark:text-white">
              {muellesDisponibles.length}
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">
              Muelles disponibles
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
};
