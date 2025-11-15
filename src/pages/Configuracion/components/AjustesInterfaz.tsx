import React from 'react';
import { useConfiguracionStore } from "../../../stores/useConfiguracionStore";
import { Card } from "../../../components/ui/Card";
import { Moon, Sun, Volume2, VolumeX, Info, Accessibility } from "lucide-react";

const SwitchInner = ({ checked, onChange, label, icon, id }: { checked: boolean; onChange: () => void; label: string; icon: React.ReactNode; id: string }) => (
  <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-md">
    <label htmlFor={id} className="flex items-center text-sm font-medium text-gray-700 dark:text-gray-300">
      {icon}
      <span className="ml-3">{label}</span>
    </label>
    <label className="relative inline-flex items-center h-6 rounded-full w-11">
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="sr-only"
        aria-checked={checked}
        role="switch"
      />
      <span className={`${checked ? 'bg-blue-600' : 'bg-gray-300 dark:bg-gray-600'} block w-11 h-6 rounded-full transition-colors duration-200`} />
      <span className={`${checked ? 'translate-x-6' : 'translate-x-1'} absolute left-0 inline-block w-4 h-4 transform bg-white rounded-full transition-transform duration-200`} />
    </label>
  </div>
);

const Switch = React.memo(SwitchInner);

export const AjustesInterfaz = () => {
  const modoOscuro = useConfiguracionStore((s) => s.configuracion.modoOscuro);
  const notificacionesAudio = useConfiguracionStore((s) => s.configuracion.notificacionesAudio);
  const mostrarTooltips = useConfiguracionStore((s) => s.configuracion.mostrarTooltips);
  const animacionesReducidas = useConfiguracionStore((s) => s.configuracion.animacionesReducidas);
  const toggleModoOscuro = useConfiguracionStore((s) => s.toggleModoOscuro);
  const toggleNotificacionesAudio = useConfiguracionStore((s) => s.toggleNotificacionesAudio);
  const toggleTooltips = useConfiguracionStore((s) => s.toggleTooltips);
  const toggleAnimacionesReducidas = useConfiguracionStore((s) => s.toggleAnimacionesReducidas);

  return (
    <Card>
      <h3 className="text-lg font-semibold mb-4">
        Ajustes de Interfaz y Accesibilidad
      </h3>
      <div className="space-y-4">
        <Switch
            id="modo-oscuro"
            label="Modo Oscuro"
            icon={modoOscuro ? <Moon /> : <Sun />}
            checked={modoOscuro}
            onChange={toggleModoOscuro}
        />
        <Switch
            id="audio-notificaciones"
            label="Notificaciones con Sonido"
            icon={notificacionesAudio ? <Volume2 /> : <VolumeX />}
            checked={notificacionesAudio}
            onChange={toggleNotificacionesAudio}
        />
        <Switch
            id="mostrar-tooltips"
            label="Mostrar Tooltips de Ayuda"
            icon={<Info />}
            checked={mostrarTooltips}
            onChange={toggleTooltips}
        />
        <Switch
            id="animaciones-reducidas"
            label="Reducir Animaciones"
            icon={<Accessibility />}
            checked={animacionesReducidas}
            onChange={toggleAnimacionesReducidas}
        />
      </div>
    </Card>
  );
};
