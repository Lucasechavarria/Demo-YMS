import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { useEffect } from 'react';

// Constants
import { RUTAS } from './constants';

// Stores
import { useAutenticacionStore } from './stores/useAutenticacionStore';

// Componentes de Autenticación
import { RutaProtegida } from './components/auth';

// Páginas de Autenticación
import { LoginPage } from './pages/Login';
import { AccesoDenegadoPage } from './pages/AccesoDenegado';

// Layout
import { MainLayout } from './components/layout';

// Pages
import { TurnosPage } from './pages/Turnos';
import { MuellesPage } from './pages/Muelles';
import { PatioPage } from './pages/Patio';
import { EstadisticasPage } from './pages/Estadisticas';
import { TransportistasPage } from './pages/Transportistas/TransportistasPage';
import { PorteriaPage } from './pages/Porteria/PorteriaPage';
import { ConfiguracionPage } from './pages/Configuracion';

function App() {
  const { verificarAutenticacion } = useAutenticacionStore();

  // Verificar autenticación al montar
  useEffect(() => {
    verificarAutenticacion();
  }, [verificarAutenticacion]);

  return (
    <BrowserRouter>
      <Toaster position="top-right" />
      <Routes>
        {/* Rutas de Autenticación */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/acceso-denegado" element={<AccesoDenegadoPage />} />

        {/* Rutas Protegidas */}
        <Route
          element={
            <RutaProtegida>
              <MainLayout />
            </RutaProtegida>
          }
        >
          <Route path={RUTAS.HOME} element={<Navigate to={RUTAS.TURNOS} replace />} />
          <Route path={RUTAS.TURNOS} element={<TurnosPage />} />
          <Route path={RUTAS.MUELLES} element={<RutaProtegida rolesPermitidos={['admin', 'jefe_patio']}><MuellesPage /></RutaProtegida>} />
          <Route path={RUTAS.PATIO} element={<PatioPage />} />
          <Route path={RUTAS.ESTADISTICAS} element={<RutaProtegida rolesPermitidos={['admin', 'jefe_patio']}><EstadisticasPage /></RutaProtegida>} />
          <Route path={RUTAS.TRANSPORTISTAS} element={<TransportistasPage />} />
          <Route path={RUTAS.PORTERIA} element={<RutaProtegida rolesPermitidos={['admin', 'jefe_patio', 'portero']}><PorteriaPage /></RutaProtegida>} />
          <Route path={RUTAS.CONFIGURACION} element={<RutaProtegida rolesPermitidos={['admin']}><ConfiguracionPage /></RutaProtegida>} />
        </Route>

        {/* Rutas fallback */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;