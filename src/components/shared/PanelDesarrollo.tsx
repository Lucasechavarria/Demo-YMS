import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  WrenchScrewdriverIcon, 
  PlayIcon, 
  StopIcon,
  ChartBarIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon,
  ClockIcon
} from '@heroicons/react/24/outline';
import { 
  validarEstadoIntegridad, 
  simularFlujoCompleto, 
  pruebaEstres, 
  debugEstado,
  medirRendimiento
} from '../../utils/integracion';

interface MetricasRendimiento {
  tiempoRenderizado: number;
  memoriaUsada: number;
  componentesRenderizados: number;
  timestamp: Date;
}

interface PanelDesarrolloProps {
  visible: boolean;
  onToggle: () => void;
}

const PanelDesarrollo: React.FC<PanelDesarrolloProps> = ({ visible, onToggle }) => {
  const [ejecutandoPrueba, setEjecutandoPrueba] = useState(false);
  const [progresoPrueba, setProgresoPrueba] = useState(0);
  const [resultadoPrueba, setResultadoPrueba] = useState('');
  const [metricas, setMetricas] = useState<MetricasRendimiento | null>(null);

  // Ejecutar validación de integridad
  const ejecutarValidacion = () => {
    const resultado = validarEstadoIntegridad();
    if (resultado.valido) {
      setResultadoPrueba('✅ Estado íntegro - Todas las validaciones pasaron');
    } else {
      setResultadoPrueba(`❌ Errores encontrados:\n${resultado.errores.join('\n')}`);
    }
  };

  // Ejecutar flujo completo
  const ejecutarFlujoCompleto = async () => {
    setEjecutandoPrueba(true);
    setProgresoPrueba(0);
    setResultadoPrueba('Ejecutando flujo completo...');

    const exito = await simularFlujoCompleto((paso, progreso) => {
      setProgresoPrueba(progreso);
      setResultadoPrueba(`${paso} (${progreso}%)`);
    });

    if (exito) {
      setResultadoPrueba('✅ Flujo completo ejecutado exitosamente');
    } else {
      setResultadoPrueba('❌ Error en la ejecución del flujo');
    }

    setEjecutandoPrueba(false);
  };

  // Ejecutar prueba de estrés
  const ejecutarPruebaEstres = async () => {
    setEjecutandoPrueba(true);
    setResultadoPrueba('Ejecutando prueba de estrés...');

    const resultado = await pruebaEstres(20);

    if (resultado.exito) {
      setResultadoPrueba(`✅ Prueba de estrés completada en ${resultado.tiempoTotal}ms`);
    } else {
      setResultadoPrueba(`❌ Prueba de estrés falló:\n${resultado.errores.join('\n')}`);
    }

    setEjecutandoPrueba(false);
  };

  // Medir rendimiento
  const medirRendimientoApp = () => {
    const metricas = medirRendimiento();
    setMetricas(metricas);
    setResultadoPrueba(`📊 Métricas capturadas - Memoria: ${metricas.memoriaUsada}MB`);
  };

  // Debug estado
  const ejecutarDebug = () => {
    debugEstado();
    setResultadoPrueba('🔍 Estado debuggeado - Ver consola del navegador');
  };

  // Limpiar estado
  const limpiarEstado = () => {
    // Resetear a estado inicial
    window.location.reload();
  };

  if (!visible) {
    return (
      <button
        onClick={onToggle}
        className="fixed bottom-4 right-4 z-40 p-3 bg-gray-800 text-white rounded-full shadow-lg hover:bg-gray-700 transition-colors"
        title="Panel de Desarrollo"
      >
        <WrenchScrewdriverIcon className="w-5 h-5" />
      </button>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      className="fixed bottom-4 right-4 z-40 w-80 bg-white dark:bg-gray-800 rounded-lg shadow-xl border border-gray-200 dark:border-gray-700 p-4"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <WrenchScrewdriverIcon className="w-5 h-5 text-gray-600 dark:text-gray-400" />
          <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100">
            Panel de Desarrollo
          </h3>
        </div>
        <button
          onClick={onToggle}
          className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
        >
          <StopIcon className="w-4 h-4" />
        </button>
      </div>

      {/* Botones de prueba */}
      <div className="space-y-2 mb-4">
        <button
          onClick={ejecutarValidacion}
          disabled={ejecutandoPrueba}
          className="w-full text-left px-3 py-2 text-sm bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 rounded hover:bg-blue-100 dark:hover:bg-blue-900/30 disabled:opacity-50 flex items-center space-x-2"
        >
          <CheckCircleIcon className="w-4 h-4" />
          <span>Validar Integridad</span>
        </button>

        <button
          onClick={ejecutarFlujoCompleto}
          disabled={ejecutandoPrueba}
          className="w-full text-left px-3 py-2 text-sm bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-300 rounded hover:bg-green-100 dark:hover:bg-green-900/30 disabled:opacity-50 flex items-center space-x-2"
        >
          <PlayIcon className="w-4 h-4" />
          <span>Flujo Completo</span>
        </button>

        <button
          onClick={ejecutarPruebaEstres}
          disabled={ejecutandoPrueba}
          className="w-full text-left px-3 py-2 text-sm bg-orange-50 dark:bg-orange-900/20 text-orange-700 dark:text-orange-300 rounded hover:bg-orange-100 dark:hover:bg-orange-900/30 disabled:opacity-50 flex items-center space-x-2"
        >
          <ExclamationTriangleIcon className="w-4 h-4" />
          <span>Prueba de Estrés</span>
        </button>

        <button
          onClick={medirRendimientoApp}
          disabled={ejecutandoPrueba}
          className="w-full text-left px-3 py-2 text-sm bg-purple-50 dark:bg-purple-900/20 text-purple-700 dark:text-purple-300 rounded hover:bg-purple-100 dark:hover:bg-purple-900/30 disabled:opacity-50 flex items-center space-x-2"
        >
          <ChartBarIcon className="w-4 h-4" />
          <span>Medir Rendimiento</span>
        </button>

        <button
          onClick={ejecutarDebug}
          disabled={ejecutandoPrueba}
          className="w-full text-left px-3 py-2 text-sm bg-gray-50 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded hover:bg-gray-100 dark:hover:bg-gray-600 disabled:opacity-50 flex items-center space-x-2"
        >
          <WrenchScrewdriverIcon className="w-4 h-4" />
          <span>Debug Estado</span>
        </button>

        <button
          onClick={limpiarEstado}
          disabled={ejecutandoPrueba}
          className="w-full text-left px-3 py-2 text-sm bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300 rounded hover:bg-red-100 dark:hover:bg-red-900/30 disabled:opacity-50 flex items-center space-x-2"
        >
          <StopIcon className="w-4 h-4" />
          <span>Limpiar Estado</span>
        </button>
      </div>

      {/* Barra de progreso */}
      {ejecutandoPrueba && (
        <div className="mb-4">
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
            <motion.div
              className="bg-blue-500 h-2 rounded-full"
              initial={{ opacity: 0, y: 100 }}
              style={{ width: `${progresoPrueba}%` }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </div>
      )}

      {/* Resultado */}
      {resultadoPrueba && (
        <div className="bg-gray-50 dark:bg-gray-700 rounded p-3">
          <pre className="text-xs text-gray-700 dark:text-gray-300 whitespace-pre-wrap">
            {resultadoPrueba}
          </pre>
        </div>
      )}

      {/* Métricas */}
      {metricas && (
        <div className="mt-3 text-xs text-gray-600 dark:text-gray-400">
          <div className="flex items-center space-x-1">
            <ClockIcon className="w-3 h-3" />
            <span>{metricas.timestamp.toLocaleTimeString()}</span>
          </div>
        </div>
      )}

      {/* Estado actual */}
      <div className="mt-4 pt-3 border-t border-gray-200 dark:border-gray-600 text-xs text-gray-500 dark:text-gray-400">
        {/* El estado ahora se maneja dentro de las utilidades con Zustand, por lo que no se muestra aquí directamente */}
      </div>
    </motion.div>
  );
};

export default PanelDesarrollo;
