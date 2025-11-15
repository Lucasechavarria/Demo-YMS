import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Truck, Warehouse, X } from 'lucide-react';
import { useBusquedaGlobal } from '../../hooks/useBusquedaGlobal';
import { useYMSStore } from '../../stores';

export const BuscadorGlobal = () => {
  const [query, setQuery] = useState('');
  const [mostrarResultados, setMostrarResultados] = useState(false);
  const { transportistas, muelles } = useYMSStore();
  const resultados = useBusquedaGlobal(query, transportistas, muelles);
  const ref = useRef<HTMLDivElement>(null);

  // Cerrar resultados al hacer clic fuera
  useEffect(() => {
    const handleClickAfuera = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setMostrarResultados(false);
      }
    };

    document.addEventListener('mousedown', handleClickAfuera);
    return () => document.removeEventListener('mousedown', handleClickAfuera);
  }, []);

  return (
    <div ref={ref} className="relative w-full max-w-xs">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
        <input
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setMostrarResultados(true);
          }}
          onFocus={() => setMostrarResultados(true)}
          placeholder="Buscar transportista, muelle..."
          className="w-full pl-9 pr-8 py-2 bg-gray-100 dark:bg-gray-700 border border-transparent dark:border-gray-600 rounded-lg text-sm text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white dark:focus:bg-gray-600 transition-all"
        />
        {query && (
          <button
            onClick={() => {
              setQuery('');
              setMostrarResultados(false);
            }}
            className="absolute right-2 top-1/2 -translate-y-1/2 p-1 hover:bg-gray-200 dark:hover:bg-gray-600 rounded transition-colors"
          >
            <X className="w-4 h-4 text-gray-500" />
          </button>
        )}
      </div>

      {/* Resultados */}
      <AnimatePresence>
        {mostrarResultados && (resultados.length > 0 || query.trim()) && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.15 }}
            className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg z-50 max-h-96 overflow-y-auto"
          >
            {resultados.length > 0 ? (
              <div className="py-2">
                {resultados.map((resultado) => (
                  <button
                    key={`${resultado.tipo}-${resultado.id}`}
                    onClick={() => {
                      // Aquí iría la lógica de navegación o acción
                      setQuery('');
                      setMostrarResultados(false);
                    }}
                    className="w-full text-left px-4 py-3 hover:bg-blue-50 dark:hover:bg-blue-500/10 transition-colors border-b border-gray-100 dark:border-gray-700 last:border-b-0"
                  >
                    <div className="flex items-start gap-3">
                      <div className="mt-1">
                        {resultado.tipo === 'transportista' ? (
                          <Truck className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                        ) : (
                          <Warehouse className="w-4 h-4 text-green-600 dark:text-green-400" />
                        )}
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                          {resultado.titulo}
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                          {resultado.subtitulo}
                        </p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            ) : (
              <div className="px-4 py-6 text-center">
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {query ? 'No se encontraron resultados' : 'Comienza a escribir para buscar'}
                </p>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
