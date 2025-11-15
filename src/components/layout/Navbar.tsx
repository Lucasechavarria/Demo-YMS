import { motion } from 'framer-motion';
import { Moon, Sun, Play, Pause, Bell, LogOut, ChevronDown } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useConfiguracionStore } from '../../stores';
import { useSimulacionStore } from '../../stores';
import { useNotificacionStore } from '../../stores';
import { useAutenticacionStore } from '../../stores/useAutenticacionStore';
import { APP_NAME } from '../../constants';
import { BuscadorGlobal } from './BuscadorGlobal';
import toast from 'react-hot-toast';
import NotificationsPanel from '../ui/NotificationsPanel';

export const Navbar = () => {
  const navigate = useNavigate();
  const [mostrarMenu, setMostrarMenu] = useState(false);
  const configuracion = useConfiguracionStore((s) => s.configuracion);
  const toggleModoOscuro = useConfiguracionStore((s) => s.toggleModoOscuro);
  const { estado, iniciar, detener } = useSimulacionStore();
  const { obtenerNoLeidas } = useNotificacionStore();
  const { sesionActual, logout } = useAutenticacionStore();
  const [showNotifications, setShowNotifications] = useState(false);

  const notificacionesNoLeidas = obtenerNoLeidas();

  const handleToggleSimulacion = () => {
    if (estado.activa) {
      detener();
    } else {
      iniciar();
    }
  };

  const handleLogout = () => {
    logout();
    toast.success('Sesión cerrada');
    navigate('/login');
    setMostrarMenu(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 h-16 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 z-50">
      <div className="h-full px-6 flex items-center justify-between">
        {/* Logo y Nombre */}
        <div className="flex items-center gap-3">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20 }}
            className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-700 rounded-lg flex items-center justify-center shadow-md"
          >
            <span className="text-white font-bold text-xl">F</span>
          </motion.div>
          <div>
            <h1 className="text-lg font-bold text-gray-900 dark:text-white">
              {APP_NAME}
            </h1>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Sistema de Gestión de Patio
            </p>
          </div>
        </div>

        {/* Controles */}
        <div className="flex items-center gap-6">
          {/* Buscador Global */}
          <BuscadorGlobal />
          {/* Indicador de Simulación */}
          <div className="flex items-center gap-2">
            <button
              onClick={handleToggleSimulacion}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                estado.activa
                  ? 'bg-success-500 hover:bg-success-600 text-white'
                  : 'bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300'
              }`}
              aria-label={estado.activa ? 'Detener simulación' : 'Iniciar simulación'}
            >
              {estado.activa ? (
                <>
                  <Pause className="w-4 h-4" />
                  <span className="text-sm">Simulación Activa</span>
                </>
              ) : (
                <>
                  <Play className="w-4 h-4" />
                  <span className="text-sm">Iniciar Simulación</span>
                </>
              )}
            </button>

            {estado.activa && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="flex items-center gap-1"
              >
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  className="w-2 h-2 bg-success-500 rounded-full"
                />
              </motion.div>
            )}
          </div>

          {/* Notificaciones */}
          <button
            onClick={() => setShowNotifications(true)}
            className="relative p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            aria-label="Notificaciones"
          >
            <Bell className="w-5 h-5 text-gray-700 dark:text-gray-300" />
            {notificacionesNoLeidas.length > 0 && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -top-1 -right-1 w-5 h-5 bg-danger-500 text-white text-xs font-bold rounded-full flex items-center justify-center"
              >
                {notificacionesNoLeidas.length > 9 ? '9+' : notificacionesNoLeidas.length}
              </motion.span>
            )}
          </button>

          {/* Toggle Modo Oscuro */}
          <button
            onClick={toggleModoOscuro}
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            aria-label={configuracion.modoOscuro ? 'Activar modo claro' : 'Activar modo oscuro'}
          >
            <motion.div
              initial={false}
              animate={{ rotate: configuracion.modoOscuro ? 180 : 0 }}
              transition={{ duration: 0.3 }}
            >
              {configuracion.modoOscuro ? (
                <Sun className="w-5 h-5 text-yellow-500" />
              ) : (
                <Moon className="w-5 h-5 text-gray-700" />
              )}
            </motion.div>
          </button>

          {/* Menú de Usuario */}
          {sesionActual && (
            <div className="relative">
              <button
                onClick={() => setMostrarMenu(!mostrarMenu)}
                className="flex items-center gap-2 px-3 py-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
              >
                <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center text-white text-sm font-semibold">
                  {sesionActual.nombre.charAt(0).toUpperCase()}
                </div>
                <div className="text-sm hidden sm:block">
                  <p className="font-medium text-gray-900 dark:text-white">{sesionActual.nombre}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 capitalize">
                    {sesionActual.rol.replace('_', ' ')}
                  </p>
                </div>
                <ChevronDown className="w-4 h-4 text-gray-700 dark:text-gray-300" />
              </button>

              {/* Dropdown Menu */}
              {mostrarMenu && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 py-2 z-50"
                >
                  <div className="px-4 py-2 border-b border-gray-200 dark:border-gray-700">
                    <p className="text-sm font-semibold text-gray-900 dark:text-white">{sesionActual.nombre}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">{sesionActual.email}</p>
                    {sesionActual.empresa && (
                      <p className="text-xs text-gray-500 dark:text-gray-400">{sesionActual.empresa}</p>
                    )}
                  </div>

                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10 flex items-center gap-2 transition-colors"
                  >
                    <LogOut className="w-4 h-4" />
                    Cerrar Sesión
                  </button>
                </motion.div>
              )}
            </div>
          )}
        </div>
      </div>

      {showNotifications && (
        <NotificationsPanel isOpen={showNotifications} onClose={() => setShowNotifications(false)} />
      )}
    </nav>
  );
};
