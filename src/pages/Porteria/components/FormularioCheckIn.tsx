import { useState } from 'react';
import { useYMSStore } from '../../../stores/useYMSStore';
import { useNotificacionStore } from '../../../stores/useNotificacionStore';
import { Input } from '../../../components/ui/Input';
import { Button } from '../../../components/ui/Button';
import { Card } from '../../../components/ui/Card';

export const FormularioCheckIn = () => {
  const [patente, setPatente] = useState('');
  const transportistas = useYMSStore((state) => state.transportistas);
  const actualizarTransportista = useYMSStore((state) => state.actualizarTransportista);
  const mostrarNotificacion = useNotificacionStore((state) => state.mostrar);

  const handleCheckIn = (e: React.FormEvent) => {
    e.preventDefault();
    if (!patente) {
      mostrarNotificacion({ mensaje: 'Debe ingresar una patente.', tipo: 'error' });
      return;
    }

    const patenteNormalizada = patente.toUpperCase().replace(/\s/g, '');
    const transportista = transportistas.find(
      (t) => t.patente.toUpperCase().replace(/\s/g, '') === patenteNormalizada && !t.horaLlegada
    );

    if (transportista) {
      actualizarTransportista(transportista.id, {
        estado: 'en_espera',
        horaLlegada: new Date(),
      });
      mostrarNotificacion({
        mensaje: `Camión ${transportista.patente} registrado. Pasa a la zona de espera.`,
        tipo: 'success',
      });
      setPatente('');
    } else {
      mostrarNotificacion({
        mensaje: 'No se encontró un turno pendiente para esta patente o ya fue registrado.',
        tipo: 'error',
      });
    }
  };

  return (
    <Card>
      <h2 className="text-lg font-semibold text-gray-900 dark:text-white p-4">
        Registrar Llegada
      </h2>
      <form onSubmit={handleCheckIn} className="p-4 border-t border-gray-200 dark:border-gray-700 space-y-4">
        <Input
          label="Patente del Camión"
          id="patente-checkin"
          value={patente}
          onChange={(e) => setPatente(e.target.value)}
          placeholder="AA123BB"
          required
        />
        <div className="flex justify-end">
          <Button type="submit">
            Registrar Llegada
          </Button>
        </div>
      </form>
    </Card>
  );
};
