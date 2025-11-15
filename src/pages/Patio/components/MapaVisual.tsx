import { motion } from 'framer-motion';
import { Truck, MapPin } from 'lucide-react';
import { Card, Tooltip } from '../../../components/ui';
import { useYMSStore } from '../../../stores';
import type { Transportista } from '../../../types';
import { obtenerColorEstado, formatearHora } from '../../../utils';
import { LABELS_ESTADO_TRANSPORTISTA, PATIO } from '../../../constants';

export const MapaVisual = () => {
  const { transportistas } = useYMSStore();

  // Filtrar solo camiones activos (no completados)
  const camionesActivos = transportistas.filter((t) => t.estado !== 'completado');

  // Asignar posiciones automáticas si no tienen
  const camionesConPosicion = camionesActivos.map((camion, index) => {
    if (!camion.posicionPatio) {
      const fila = Math.floor(index / PATIO.COLUMNAS);
      const columna = index % PATIO.COLUMNAS;
      return {
        ...camion,
        posicionPatio: {
          x: columna,
          y: fila,
          zona: PATIO.ZONAS[fila % PATIO.ZONAS.length],
        },
      };
    }
    return camion;
  });

  const renderCamion = (camion: Transportista) => {
    const colorEstado = obtenerColorEstado(camion.estado);

    return (
      <Tooltip
        key={camion.id}
        content={
          <div className="space-y-1">
            <div className="font-semibold">{camion.patente}</div>
            <div className="text-xs">{camion.empresa}</div>
            <div className="text-xs">{LABELS_ESTADO_TRANSPORTISTA[camion.estado]}</div>
            {camion.muelleAsignado && (
              <div className="text-xs">Muelle: {camion.muelleAsignado}</div>
            )}
            <div className="text-xs">Hora: {formatearHora(camion.fechaHora)}</div>
          </div>
        }
      >
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          whileHover={{ scale: 1.1, zIndex: 10 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          className="relative cursor-pointer"
          style={{
            gridColumn: (camion.posicionPatio?.x || 0) + 1,
            gridRow: (camion.posicionPatio?.y || 0) + 1,
          }}
        >
          <div
            className="w-full h-full rounded-lg p-2 flex flex-col items-center justify-center gap-1 transition-all duration-200 shadow-md hover:shadow-lg"
            style={{ backgroundColor: colorEstado }}
          >
            <Truck className="w-6 h-6 text-white" />
            <span className="text-xs font-bold text-white truncate w-full text-center">
              {camion.patente}
            </span>
            {camion.muelleAsignado && (
              <div className="absolute -top-1 -right-1 w-5 h-5 bg-white rounded-full flex items-center justify-center shadow-md">
                <MapPin className="w-3 h-3 text-primary-500" />
              </div>
            )}
          </div>
        </motion.div>
      </Tooltip>
    );
  };

  return (
    <Card
      title="Mapa Visual del Patio"
      subtitle={`${camionesActivos.length} camiones en el patio`}
    >
      <div className="space-y-4">
        {/* Leyenda */}
        <div className="flex flex-wrap items-center gap-4 p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-success-500 rounded"></div>
            <span className="text-sm text-gray-700 dark:text-gray-300">En horario</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-warning-500 rounded"></div>
            <span className="text-sm text-gray-700 dark:text-gray-300">Retraso leve</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-danger-500 rounded"></div>
            <span className="text-sm text-gray-700 dark:text-gray-300">Retraso severo</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-blue-500 rounded"></div>
            <span className="text-sm text-gray-700 dark:text-gray-300">En espera</span>
          </div>
          <div className="flex items-center gap-2 ml-auto">
            <MapPin className="w-4 h-4 text-primary-500" />
            <span className="text-sm text-gray-700 dark:text-gray-300">Muelle asignado</span>
          </div>
        </div>

        {/* Grid del Patio */}
        {camionesActivos.length > 0 ? (
          <div
            className="grid gap-2 p-4 bg-gray-100 dark:bg-gray-800 rounded-lg border-2 border-dashed border-gray-300 dark:border-gray-600"
            style={{
              gridTemplateColumns: `repeat(${PATIO.COLUMNAS}, minmax(0, 1fr))`,
              gridTemplateRows: `repeat(${PATIO.FILAS}, minmax(80px, 1fr))`,
            }}
          >
            {camionesConPosicion.map((camion) => renderCamion(camion))}
          </div>
        ) : (
          <div className="text-center py-12">
            <Truck className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              No hay camiones en el patio
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Los camiones aparecerán aquí cuando se reserven turnos
            </p>
          </div>
        )}

        {/* Información del patio */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t border-gray-200 dark:border-gray-700">
          <div className="text-center">
            <div className="text-2xl font-bold text-gray-900 dark:text-white">
              {PATIO.FILAS} × {PATIO.COLUMNAS}
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Dimensiones</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-gray-900 dark:text-white">
              {PATIO.CAPACIDAD_TOTAL}
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Capacidad</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-gray-900 dark:text-white">
              {camionesActivos.length}
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Ocupados</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-gray-900 dark:text-white">
              {Math.round((camionesActivos.length / PATIO.CAPACIDAD_TOTAL) * 100)}%
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Ocupación</div>
          </div>
        </div>
      </div>
    </Card>
  );
};
