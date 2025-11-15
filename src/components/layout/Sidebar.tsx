import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { theme } from '../../styles/theme';
import { 
  Clock, 
  Warehouse, 
  Map, 
  BarChart3, 
  Settings,
  Truck,
  LogIn,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { RUTAS } from '../../constants';

interface SidebarProps {
  isCollapsed: boolean;
  onToggle: () => void;
}

const navigationItems = [
  { 
    path: RUTAS.TURNOS, 
    icon: Clock, 
    label: 'Turnos', 
    description: 'Reserva y gestión' 
  },
  { 
    path: RUTAS.MUELLES, 
    icon: Warehouse, 
    label: 'Muelles', 
    description: 'Asignación y estado' 
  },
  { 
    path: RUTAS.PATIO, 
    icon: Map, 
    label: 'Patio', 
    description: 'Monitoreo visual' 
  },
  { 
    path: RUTAS.ESTADISTICAS, 
    icon: BarChart3, 
    label: 'Estadísticas', 
    description: 'Métricas y KPIs' 
  },
  { 
    path: RUTAS.TRANSPORTISTAS, 
    icon: Truck, 
    label: 'Portal Transportista', 
    description: 'Citas y solicitudes' 
  },
  { 
    path: RUTAS.PORTERIA, 
    icon: LogIn, 
    label: 'Portería', 
    description: 'Check-in de camiones' 
  },
  { 
    path: RUTAS.CONFIGURACION, 
    icon: Settings, 
    label: 'Configuración', 
    description: 'Preferencias' 
  },
];

export const Sidebar = ({ isCollapsed, onToggle }: SidebarProps) => {
  return (
    <motion.aside
      initial={false}
      animate={{ width: isCollapsed ? 80 : 280 }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
      className={`fixed left-0 top-16 h-[calc(100vh-4rem)] ${theme.colors.surface.card} ${theme.colors.neutral.border} z-40 flex flex-col`}
    >
      {/* Toggle Button */}
      <button
        onClick={onToggle}
        className="absolute -right-3 top-6 w-6 h-6 bg-primary-500 hover:bg-primary-600 text-white rounded-full flex items-center justify-center shadow-md transition-colors z-50"
        aria-label={isCollapsed ? 'Expandir sidebar' : 'Colapsar sidebar'}
      >
        {isCollapsed ? (
          <ChevronRight className="w-4 h-4" />
        ) : (
          <ChevronLeft className="w-4 h-4" />
        )}
      </button>

      {/* Navigation Items */}
      <nav className="flex-1 py-6 px-3 overflow-y-auto">
        <ul className="space-y-2">
          {navigationItems.map((item) => (
            <li key={item.path}>
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-3 rounded-lg transition-all duration-200 group ${
                    isActive
                      ? 'bg-primary-500 text-white shadow-md'
                      : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <item.icon 
                      className={`w-5 h-5 flex-shrink-0 ${
                        isActive ? 'text-white' : 'text-gray-500 dark:text-gray-400 group-hover:text-primary-500'
                      }`}
                    />
                    {!isCollapsed && (
                      <motion.div
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -10 }}
                        transition={{ duration: 0.2 }}
                        className="flex-1 min-w-0"
                      >
                        <div className={`font-medium text-sm ${isActive ? 'text-white' : theme.colors.neutral.text}`}>
                          {item.label}
                        </div>
                        <div className={`text-xs ${
                          isActive 
                            ? 'text-white/80' 
                            : theme.colors.neutral.muted
                        }`}>
                          {item.description}
                        </div>
                      </motion.div>
                    )}
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      {/* Footer */}
      {!isCollapsed && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="p-4 border-t border-gray-200 dark:border-gray-700"
        >
          <div className="text-xs text-gray-500 dark:text-gray-400 text-center">
            YMS Enterprise v1.0.0
          </div>
        </motion.div>
      )}
    </motion.aside>
  );
};
