import { useState } from 'react';
import { useYMSStore } from '../../../stores/useYMSStore';
import { useNotificacionStore } from '../../../stores/useNotificacionStore';
import { Card } from '../../../components/ui/Card';
import { Input } from '../../../components/ui/Input';
import { Select } from '../../../components/ui/Select';
import { Button } from '../../../components/ui/Button';
import { LABELS_TIPO_OPERACION, MENSAJES } from '../../../constants';
import { generarNumeroReferencia } from '../../../utils';
import type { TipoOperacion } from '../../../types';

const TRANSPORTISTA_LOGUEADO = 'ExpressCargo';
const EMPRESA_TRANSPORTISTA = 'Express Cargo SA';

export const FormularioSolicitudTurno = () => {
  const agregarTransportista = useYMSStore((state) => state.agregarTransportista);
  const mostrarNotificacion = useNotificacionStore((state) => state.mostrar);
  
  const [patente, setPatente] = useState('');
  const [tipoOperacion, setTipoOperacion] = useState<TipoOperacion>('carga');
  const [fechaHora, setFechaHora] = useState('');
  const [observaciones, setObservaciones] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!patente || !fechaHora) {
      mostrarNotificacion({
        mensaje: MENSAJES.CAMPO_REQUERIDO,
        tipo: 'error',
      });
      return;
    }

    agregarTransportista({
      nombre: TRANSPORTISTA_LOGUEADO,
      empresa: EMPRESA_TRANSPORTISTA,
      patente,
      tipoOperacion,
      fechaHora: new Date(fechaHora),
      estado: 'en_espera', // Las nuevas solicitudes inician en espera de aprobación
      numeroReferencia: generarNumeroReferencia(),
      prioridad: 'normal',
      observaciones,
    });

    mostrarNotificacion({
      mensaje: 'Solicitud de turno enviada correctamente.',
      tipo: 'success',
    });

    // Reset form
    setPatente('');
    setTipoOperacion('carga');
    setFechaHora('');
    setObservaciones('');
  };

  return (
    <Card>
      <div className="p-4">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Solicitar Nuevo Turno
        </h2>
      </div>
      <form onSubmit={handleSubmit} className="p-4 border-t border-gray-200 dark:border-gray-700 space-y-4">
        <Input
          label="Patente del Camión"
          id="patente-solicitud"
          value={patente}
          onChange={(e) => setPatente(e.target.value)}
          placeholder="AA123BB"
          required
        />
        <Select
          label="Tipo de Operación"
          id="tipoOperacion-solicitud"
          value={tipoOperacion}
          onChange={(e) => setTipoOperacion(e.target.value as TipoOperacion)}
          options={Object.entries(LABELS_TIPO_OPERACION).map(([value, label]) => ({ value, label }))}
        />
        <Input
          label="Fecha y Hora de Cita"
          id="fechaHora-solicitud"
          type="datetime-local"
          value={fechaHora}
          onChange={(e) => setFechaHora(e.target.value)}
          required
        />
        <Input
          label="Observaciones (Opcional)"
          id="observaciones-solicitud"
          value={observaciones}
          onChange={(e) => setObservaciones(e.target.value)}
          placeholder="Ej: Carga frágil"
        />
        <div className="flex justify-end">
          <Button type="submit">
            Enviar Solicitud
          </Button>
        </div>
      </form>
    </Card>
  );
};
