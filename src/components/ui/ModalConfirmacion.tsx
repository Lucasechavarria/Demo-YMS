import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, X } from 'lucide-react';
import { cn } from '../../utils';
import { theme } from '../../styles/theme';

interface ModalConfirmacionProps {
  isOpen: boolean;
  titulo: string;
  mensaje: string;
  descripcion?: string;
  botonConfirmar?: string;
  botonCancelar?: string;
  tipo?: 'danger' | 'warning' | 'info';
  cargando?: boolean;
  onConfirmar: () => void;
  onCancelar: () => void;
}

const coloresPorTipo = {
  danger: {
    icon: 'text-red-600',
    bg: 'bg-red-50 dark:bg-red-500/10',
    boton: 'bg-red-600 hover:bg-red-700',
  },
  warning: {
    icon: 'text-orange-600',
    bg: 'bg-orange-50 dark:bg-orange-500/10',
    boton: 'bg-orange-600 hover:bg-orange-700',
  },
  info: {
    icon: 'text-blue-600',
    bg: 'bg-blue-50 dark:bg-blue-500/10',
    boton: 'bg-blue-600 hover:bg-blue-700',
  },
};

export const ModalConfirmacion: React.FC<ModalConfirmacionProps> = ({
  isOpen,
  titulo,
  mensaje,
  descripcion,
  botonConfirmar = 'Confirmar',
  botonCancelar = 'Cancelar',
  tipo = 'warning',
  cargando = false,
  onConfirmar,
  onCancelar,
}) => {
  const colores = coloresPorTipo[tipo];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onCancelar}
            className="fixed inset-0 bg-black/50 z-[60]"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-sm mx-4 z-[70]"
          >
            <div className={`${theme.colors.surface.card} rounded-lg shadow-xl overflow-hidden`}>
              {/* Header con icono */}
              <div className={cn('p-6', colores.bg)}>
                <div className="flex items-center gap-4">
                  <div className={cn('flex-shrink-0', colores.icon)}>
                    <AlertTriangle className="w-8 h-8" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                      {titulo}
                    </h3>
                  </div>
                  <button
                    onClick={onCancelar}
                    className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
                    disabled={cargando}
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>
              </div>

              {/* Contenido */}
              <div className="p-6">
                <p className="text-gray-700 dark:text-gray-300 mb-2">
                  {mensaje}
                </p>
                {descripcion && (
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                    {descripcion}
                  </p>
                )}
              </div>

              {/* Botones */}
              <div className="bg-gray-50 dark:bg-gray-700/50 px-6 py-4 flex gap-3 justify-end">
                <button
                  onClick={onCancelar}
                  disabled={cargando}
                  className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 font-medium hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {botonCancelar}
                </button>
                <button
                  onClick={onConfirmar}
                  disabled={cargando}
                  className={cn(
                    'px-4 py-2 rounded-lg text-white font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2',
                    colores.boton
                  )}
                >
                  {cargando && (
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  )}
                  {botonConfirmar}
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
