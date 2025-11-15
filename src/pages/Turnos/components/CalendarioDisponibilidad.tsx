import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, CheckCircle, XCircle, ChevronLeft, ChevronRight } from 'lucide-react';
import { Card } from '../../../components/ui';
import { useYMSStore } from '../../../stores';
import { HORARIOS } from '../../../constants';

interface CalendarioDisponibilidadProps {
  onHorarioSelect: (fecha: Date) => void;
  onDiaSelect?: (fecha: Date) => void;
}

export const CalendarioDisponibilidad = ({ onHorarioSelect, onDiaSelect }: CalendarioDisponibilidadProps) => {
  const { transportistas } = useYMSStore();
  const [fechaSeleccionada, setFechaSeleccionada] = useState(new Date());
  const [periodo, setPeriodo] = useState<'manana' | 'tarde' | 'noche'>('manana');

  // Generar horarios disponibles
  const horarios = useMemo(() => {
    fechaSeleccionada.setHours(0, 0, 0, 0); // Normalizar al inicio del día
    const slots = [];
    // Cambiado para operar 24 horas
    for (let hora = 0; hora < 24; hora++) {
      for (let minuto = 0; minuto < 60; minuto += HORARIOS.INTERVALO_TURNOS) {
        const horaStr = `${hora.toString().padStart(2, '0')}:${minuto.toString().padStart(2, '0')}`;
        
        // Contar turnos en la fecha y hora seleccionadas
        const turnosEnHorario = transportistas.filter((t) => {
          const fechaTurno = new Date(t.fechaHora);
          return (
            fechaTurno.getFullYear() === fechaSeleccionada.getFullYear() &&
            fechaTurno.getMonth() === fechaSeleccionada.getMonth() &&
            fechaTurno.getDate() === fechaSeleccionada.getDate() &&
            fechaTurno.getHours() === hora &&
            fechaTurno.getMinutes() === minuto
          );
        }).length;

        const disponible = turnosEnHorario < HORARIOS.CAPACIDAD_POR_TURNO;

        slots.push({
          hora: horaStr,
          disponible,
          turnosReservados: turnosEnHorario,
          capacidadMaxima: HORARIOS.CAPACIDAD_POR_TURNO,
        });
      }
    }
    return slots;
  }, [transportistas, fechaSeleccionada]);

  const horariosFiltrados = useMemo(() => {
    const filtrados = horarios.filter(slot => {
      const hora = parseInt(slot.hora.split(':')[0], 10);
      switch (periodo) {
        case 'manana':
          return hora >= 6 && hora < 14;
        case 'tarde':
          return hora >= 14 && hora < 22;
        case 'noche':
          return hora >= 22 || hora < 6;
        default:
          return true;
      }
    });

    // Ordenamiento especial para el periodo nocturno
    if (periodo === 'noche') {
      return filtrados.sort((a, b) => {
        const horaA = parseInt(a.hora.split(':')[0], 10);
        const horaB = parseInt(b.hora.split(':')[0], 10);
        // Tratar las horas de la madrugada (0-5) como si fueran > 24 para el orden
        const valorOrdenA = horaA < 6 ? horaA + 24 : horaA;
        const valorOrdenB = horaB < 6 ? horaB + 24 : horaB;
        return valorOrdenA - valorOrdenB;
      });
    }
    return filtrados;
  }, [horarios, periodo]);


  const turnosDisponibles = horarios.filter((h) => h.disponible).length;
  const turnosOcupados = horarios.filter((h) => !h.disponible).length;

  const cambiarDia = (dias: number) => {
    setFechaSeleccionada(prevFecha => {
      const nuevaFecha = new Date(prevFecha);
      nuevaFecha.setDate(nuevaFecha.getDate() + dias);
      onDiaSelect?.(nuevaFecha);
      return nuevaFecha;
    });
  };

  const esHoy = () => {
    const hoy = new Date();
    return (
      fechaSeleccionada.getFullYear() === hoy.getFullYear() &&
      fechaSeleccionada.getMonth() === hoy.getMonth() &&
      fechaSeleccionada.getDate() === hoy.getDate()
    );
  };

  const formatoFechaLarga = new Intl.DateTimeFormat('es-ES', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

  return (
    <Card
      title="Disponibilidad de Horarios"
      subtitle="Capacidad de turnos por franja horaria"
    >
      <div className="space-y-4">
        {/* Resumen */}
        <div className="grid grid-cols-2 gap-4">
          <div className="flex items-center gap-3 p-3 bg-success-50 dark:bg-success-900/20 rounded-lg">
            <CheckCircle className="w-8 h-8 text-success-500" />
            <div>
              <div className="text-2xl font-bold text-success-700 dark:text-success-400">
                {turnosDisponibles}
              </div>
              <div className="text-sm text-success-600 dark:text-success-500">
                Horarios disponibles
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 bg-danger-50 dark:bg-danger-900/20 rounded-lg">
            <XCircle className="w-8 h-8 text-danger-500" />
            <div>
              <div className="text-2xl font-bold text-danger-700 dark:text-danger-400">
                {turnosOcupados}
              </div>
              <div className="text-sm text-danger-600 dark:text-danger-500">
                Horarios completos
              </div>
            </div>
          </div>
        </div>

        {/* Selector de Fecha */}
        <div className="flex items-center justify-between p-2 bg-gray-100 dark:bg-gray-800 rounded-lg">
          <button
            onClick={() => cambiarDia(-1)}
            disabled={esHoy()}
            className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            title="Día anterior"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <span className="font-semibold text-center text-gray-800 dark:text-gray-200 capitalize">
            {formatoFechaLarga.format(fechaSeleccionada)}
          </span>
          <button
            onClick={() => cambiarDia(1)}
            className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
            title="Día siguiente"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Selector de Periodo */}
        <div className="flex justify-center bg-gray-100 dark:bg-gray-800 p-1 rounded-lg">
          {(['manana', 'tarde', 'noche'] as const).map((p) => (
            <button
              key={p}
              onClick={() => setPeriodo(p)}
              className={`w-full py-2 px-4 text-sm font-semibold rounded-md transition-colors duration-200 capitalize ${
                periodo === p
                  ? 'bg-white dark:bg-gray-700 text-primary-600 dark:text-primary-400 shadow'
                  : 'text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700/50'
              }`}
            >
              {p === 'manana' && 'Mañana'}
              {p === 'tarde' && 'Tarde'}
              {p === 'noche' && 'Noche'}
            </button>
          ))}
        </div>


        {/* Leyenda */}
        <div className="flex items-center gap-4 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-success-500 rounded"></div>
            <span className="text-gray-600 dark:text-gray-400">Disponible</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-warning-500 rounded"></div>
            <span className="text-gray-600 dark:text-gray-400">Parcial</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-danger-500 rounded"></div>
            <span className="text-gray-600 dark:text-gray-400">Completo</span>
          </div>
        </div>

        {/* Grid de horarios */}
        <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-2 p-1">
          {horariosFiltrados.map((slot, index) => {
            const porcentajeOcupacion = (slot.turnosReservados / slot.capacidadMaxima) * 100;
            
            let colorClass = 'bg-success-500 hover:bg-success-600';
            if (porcentajeOcupacion >= 100) {
              colorClass = 'bg-danger-500 cursor-not-allowed';
            } else if (porcentajeOcupacion >= 66) {
              colorClass = 'bg-warning-500 hover:bg-warning-600';
            }

            return (
              <motion.div
                key={slot.hora}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.01 }}
                className={`relative p-3 rounded-lg text-white text-center transition-all duration-200 ${colorClass}`}
                title={`${slot.hora} - ${slot.turnosReservados}/${slot.capacidadMaxima} turnos`}
                onClick={() => {
                  if (porcentajeOcupacion < 100) {
                    const [hora, minuto] = slot.hora.split(':').map(Number);
                    const fechaConHora = new Date(fechaSeleccionada);
                    fechaConHora.setHours(hora, minuto, 0, 0);
                    onHorarioSelect(fechaConHora);
                  }
                }}
              >
                <div className="text-base font-bold">{slot.hora}</div>
                <div className="text-xs opacity-80">
                  {slot.turnosReservados}/{slot.capacidadMaxima}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Información adicional */}
        <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
            <Clock className="w-4 h-4" />
            <span>
              Horario de operación: 00:00 - 23:59
            </span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 mt-1">
            <Calendar className="w-4 h-4" />
            <span>
              Capacidad por turno: {HORARIOS.CAPACIDAD_POR_TURNO} camiones cada {HORARIOS.INTERVALO_TURNOS} minutos
            </span>
          </div>
        </div>
      </div>
    </Card>
  );
};
