import { useState, useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Navbar } from './Navbar';
import { Sidebar } from './Sidebar';
import { useConfiguracionStore, useYMSStore } from '../../stores';
import { useAutenticacionStore } from '../../stores/useAutenticacionStore';
import { useDatosDemo } from '../../hooks/useDatosDemo';

export const MainLayout = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const { cargarConfiguracion } = useConfiguracionStore();
  const { inicializarDatos } = useYMSStore();
  const { verificarAutenticacion } = useAutenticacionStore();

  // Cargar datos demo
  useDatosDemo();

  useEffect(() => {
    // Verificar autenticación
    verificarAutenticacion();
    // Cargar configuración al montar
    cargarConfiguracion();
    // Inicializar datos desde localStorage
    inicializarDatos();
  }, [cargarConfiguracion, inicializarDatos, verificarAutenticacion]);

  const handleToggleSidebar = () => {
    setSidebarCollapsed(!sidebarCollapsed);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
      {/* Navbar */}
      <Navbar />

      {/* Sidebar */}
      <Sidebar isCollapsed={sidebarCollapsed} onToggle={handleToggleSidebar} />

      {/* Main Content */}
      <motion.main
        initial={false}
        animate={{
          marginLeft: sidebarCollapsed ? 80 : 280,
        }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
        className="pt-16 min-h-screen"
      >
        <div className="p-6">
          <AnimatePresence mode="wait">
            <Outlet />
          </AnimatePresence>
        </div>
      </motion.main>
    </div>
  );
};
