import { Navigate } from 'react-router-dom';
import { useAutenticacionStore } from '../../stores/useAutenticacionStore';
import type { RolUsuario } from '../../types';

interface RutaProtegidaProps {
  children: React.ReactNode;
  rolesPermitidos?: RolUsuario[];
}

export const RutaProtegida: React.FC<RutaProtegidaProps> = ({ children, rolesPermitidos }) => {
  const { isAutenticado, sesionActual } = useAutenticacionStore();

  // Si no está autenticado, redirigir a login
  if (!isAutenticado) {
    return <Navigate to="/login" replace />;
  }

  // Si hay roles específicos y el usuario no tiene uno de ellos, redirigir
  if (rolesPermitidos && sesionActual && !rolesPermitidos.includes(sesionActual.rol)) {
    return <Navigate to="/acceso-denegado" replace />;
  }

  return <>{children}</>;
};
