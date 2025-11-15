import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { AlertCircle, Eye, EyeOff, LogIn } from 'lucide-react';
import { useAutenticacionStore } from '../../stores/useAutenticacionStore';
import toast from 'react-hot-toast';
import type { Credenciales } from '../../types';
import { USUARIOS_DEMO } from '../../types';

export const LoginPage = () => {
  const navigate = useNavigate();
  const { login, cargando, error } = useAutenticacionStore();
  const [mostrPassword, setMostrPassword] = useState(false);
  const [credenciales, setCredenciales] = useState<Credenciales>({
    email: '',
    password: '',
  });

  const handleChangeInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setCredenciales((prev: Credenciales) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!credenciales.email || !credenciales.password) {
      toast.error('Por favor complete todos los campos');
      return;
    }

    try {
      await login(credenciales);
      toast.success('Sesión iniciada correctamente');
      navigate('/turnos');
    } catch {
      toast.error('Error al iniciar sesión');
    }
  };

  const handleLoginRapido = (email: string, password: string) => {
    setCredenciales({ email, password });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-blue-500 to-blue-700 flex items-center justify-center p-4">
      <main className="w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl w-full mx-auto">
        {/* Panel Izquierdo - Información */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="hidden lg:flex flex-col justify-center text-white"
        >
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-white/20 p-3 rounded-lg">
                <LogIn className="w-8 h-8" />
              </div>
              <h1 className="text-4xl font-bold">YMS Enterprise</h1>
            </div>
            <p className="text-xl text-blue-100">Yard Management System</p>
          </div>

          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-semibold mb-2">Gestión Inteligente de Patios</h2>
              <p className="text-blue-100">
                Sistema empresarial para optimización logística de patios, muelles y operaciones.
              </p>
            </div>

            <div className="space-y-3 text-blue-100">
              <div className="flex items-start gap-2">
                <span className="text-green-300 mt-1">✓</span>
                <span>Asignación automática de muelles</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-green-300 mt-1">✓</span>
                <span>Monitoreo en tiempo real</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-green-300 mt-1">✓</span>
                <span>Dashboard de métricas y KPIs</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-green-300 mt-1">✓</span>
                <span>Control de acceso por roles</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Panel Derecho - Formulario de Login */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-2xl shadow-2xl p-8"
        >
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900">Iniciar Sesión</h1>
            <p className="text-gray-600 mt-2">Accede a tu cuenta YMS Enterprise</p>
          </div>

          {/* Mensaje de Error */}
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6 flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
              <p className="text-red-800 text-sm">{error}</p>
            </div>
          )}

          {/* Formulario */}
          <form onSubmit={handleSubmit} className="space-y-6 mb-8">
            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                Correo Electrónico
              </label>
              <input
                id="email"
                type="email"
                name="email"
                value={credenciales.email}
                onChange={handleChangeInput}
                placeholder="tu@email.com"
                disabled={cargando}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all disabled:bg-gray-100 disabled:cursor-not-allowed"
              />
            </div>

            {/* Password */}
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                Contraseña
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={mostrPassword ? 'text' : 'password'}
                  name="password"
                  value={credenciales.password}
                  onChange={handleChangeInput}
                  placeholder="••••••••"
                  disabled={cargando}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all disabled:bg-gray-100 disabled:cursor-not-allowed"
                />
                <button
                  type="button"
                  onClick={() => setMostrPassword(!mostrPassword)}
                  disabled={cargando}
                  aria-label={mostrPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                  aria-pressed={mostrPassword}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 disabled:opacity-50"
                >
                  {mostrPassword ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>
              </div>
            </div>

            {/* Botón Submit */}
            <button
              type="submit"
              disabled={cargando}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 disabled:cursor-not-allowed text-white font-semibold py-2.5 px-4 rounded-lg transition-all duration-200 flex items-center justify-center gap-2"
            >
              {cargando ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Iniciando sesión...
                </>
              ) : (
                <>
                  <LogIn className="w-5 h-5" />
                  Iniciar Sesión
                </>
              )}
            </button>
          </form>

          {/* Separador */}
          <div className="relative mb-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-gray-500">Cuentas de Demo</span>
            </div>
          </div>

          {/* Botones de Login Rápido */}
          <div className="space-y-2">
            <div className="text-xs text-gray-600 mb-3">
              Haz clic en una cuenta para autocompletar los campos
            </div>

            {Object.entries(USUARIOS_DEMO).map(([key, data]) => {
              const { email, password, usuario } = data;
              return (
                <motion.button
                  key={key}
                  type="button"
                  onClick={() => {
                    handleLoginRapido(email, password);
                    setTimeout(() => {
                      document.querySelector('form')?.requestSubmit();
                    }, 100);
                  }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  disabled={cargando}
                  className="w-full text-left p-3 border border-gray-300 rounded-lg hover:bg-blue-50 hover:border-blue-300 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <div className="font-medium text-gray-900">{usuario.nombre}</div>
                  <div className="text-xs text-gray-600 mt-1">
                    <span className="inline-block bg-blue-100 text-blue-700 px-2 py-0.5 rounded mr-2">
                      {usuario.rol.replace('_', ' ').toUpperCase()}
                    </span>
                    {email}
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Footer */}
          <div className="mt-8 pt-6 border-t border-gray-200">
            <p className="text-xs text-gray-600 text-center">
              Esta es una aplicación de demostración. Los datos se resetean al recargar.
            </p>
          </div>
        </motion.div>
        </div>
      </main>
    </div>
  );
};
