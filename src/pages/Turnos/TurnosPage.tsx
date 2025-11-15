import { useState } from 'react';
import { Calendar, Clock, List } from 'lucide-react';
import { PageHeader } from '../../components/layout/PageHeader';
import { CalendarioDisponibilidad } from './components/CalendarioDisponibilidad';
import { FormularioReserva } from './components/FormularioReserva';
import { ListaTurnos } from './components/ListaTurnos';
import { cn } from '../../utils';

type Tab = 'reserva' | 'disponibilidad' | 'proximos' | 'completados';

export const TurnosPage = () => {
  const [activeTab, setActiveTab] = useState<Tab>('reserva');
  const [fechaHoraSeleccionada, setFechaHoraSeleccionada] = useState<Date | null>(null);
  const [fechaFiltroLista, setFechaFiltroLista] = useState<Date>(new Date());

  const tabs = [
    { id: 'reserva', label: 'Reservar Turno', icon: Calendar },
    { id: 'disponibilidad', label: 'Disponibilidad', icon: Clock },
    { id: 'proximos', label: 'Turnos Próximos', icon: List },
  ];

  const handleHorarioSeleccionado = (fecha: Date) => {
    setFechaHoraSeleccionada(fecha);
    setActiveTab('reserva');
  };

  return (
    <div className="space-y-6 text-lg">
      <PageHeader
        title="Gestión de Turnos"
        description="Reserve, consulte disponibilidad y vea los próximos turnos"
        icon={Calendar}
      />

      {/* Pestañas de Navegación */}
      <div className="border-b border-gray-200 dark:border-gray-700">
        <nav className="-mb-px flex space-x-6" aria-label="Tabs">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as Tab)}
              className={cn(
                'group inline-flex items-center gap-2 py-2 px-4 rounded-t-lg border-b-2 font-semibold text-lg transition-all',
                activeTab === tab.id
                      ? 'border-violet-500 bg-violet-100 text-violet-700 dark:bg-violet-500/20 dark:text-violet-300'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-200 dark:hover:border-gray-600'
              )}
            >
              <tab.icon className="w-5 h-5" />
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Contenido de las Pestañas */}
      <div>
        {activeTab === 'reserva' && (
          <div className="max-w-4xl mx-auto">
            <FormularioReserva onSuccess={() => setActiveTab('proximos')} fechaHoraInicial={fechaHoraSeleccionada} />
          </div>
        )}
        {activeTab === 'disponibilidad' && (
          <div className="max-w-4xl mx-auto">
            <CalendarioDisponibilidad 
              onHorarioSelect={handleHorarioSeleccionado} 
              onDiaSelect={(fecha) => { setFechaFiltroLista(fecha); setActiveTab('proximos'); }}
            />
          </div>
        )}
        {activeTab === 'proximos' && (
          <div className="max-w-7xl mx-auto">
            <ListaTurnos fechaFiltro={fechaFiltroLista} />
          </div>
        )}
      </div>
    </div>
  );
};