import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Lock, ArrowLeft } from 'lucide-react';
import { useAutenticacionStore } from '../../stores/useAutenticacionStore';

export const AccesoDenegadoPage = () => {
  const navigate = useNavigate();
  const { sesionActual } = useAutenticacionStore();

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-600 via-red-500 to-red-700 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full text-center"
      >
        <div className="mb-6">
          <motion.div
            animate={{ rotate: [0, -10, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="inline-block p-4 bg-red-100 rounded-full mb-4"
          >
            <Lock className="w-8 h-8 text-red-600" />
          </motion.div>
          <h1 className="text-3xl font-bold text-gray-900">Acceso Denegado</h1>
        </div>

        <p className="text-gray-600 mb-6">
          No tienes permisos para acceder a esta sección.
        </p>

        {sesionActual && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-8">
            <p className="text-sm text-gray-700 mb-2">
              <strong>Usuario:</strong> {sesionActual.nombre}
            </p>
            <p className="text-sm text-gray-700">
              <strong>Rol:</strong> <span className="capitalize">{sesionActual.rol.replace('_', ' ')}</span>
            </p>
          </div>
        )}

        <p className="text-sm text-gray-600 mb-8">
          Si crees que esto es un error, contacta al administrador del sistema.
        </p>

        <button
          onClick={() => navigate('/turnos')}
          className="w-full inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 px-4 rounded-lg transition-all duration-200"
        >
          <ArrowLeft className="w-5 h-5" />
          Volver al Inicio
        </button>
      </motion.div>
    </div>
  );
};
