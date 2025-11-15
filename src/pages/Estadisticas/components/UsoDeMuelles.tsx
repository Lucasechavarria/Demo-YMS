import { Card } from "../../../components/ui/Card";
import { BarChartHorizontal, Users, Truck } from "lucide-react";

const UsoDeMuelles = () => {
  // Datos de ejemplo
  const datos = {
    horasPico: "10:00 - 14:00",
    muellesMasUsados: [
      { id: "M-03", usos: 120 },
      { id: "M-05", usos: 115 },
      { id: "M-01", usos: 100 },
    ],
    transportistasFrecuentes: [
        {nombre: "Transportes Veloz", viajes: 89},
        {nombre: "Logística Rápida", viajes: 75},
        {nombre: "Carga Segura SA", viajes: 62},
    ]
  };

  return (
    <Card className="p-4 md:p-6">
      <h3 className="text-lg font-semibold mb-4 flex items-center text-gray-900 dark:text-white">
        <BarChartHorizontal className="mr-2" />
        Patrones de Uso y Tendencias
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Horas Pico */}
        <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 p-4 rounded-lg hover:shadow-md dark:hover:shadow-blue-900/30 transition-all duration-200">
          <h4 className="font-semibold mb-2 text-gray-900 dark:text-white">Horas Pico de Operación</h4>
          <p className="text-2xl font-bold text-blue-600 dark:text-blue-300">{datos.horasPico}</p>
          <p className="text-sm text-gray-600 dark:text-gray-300">Mayor congestión y actividad</p>
        </div>

        {/* Muelles más usados */}
        <div>
          <h4 className="font-semibold mb-2 flex items-center text-gray-900 dark:text-white"><Truck className="mr-2"/>Muelles Más Usados</h4>
          <div className="space-y-2">
            {datos.muellesMasUsados.map((muelle) => (
              <div key={muelle.id} className="flex justify-between items-center bg-gray-100 dark:bg-gray-700 p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors duration-200">
                <span className="font-semibold text-gray-900 dark:text-white">{muelle.id}</span>
                <span className="text-sm text-gray-700 dark:text-gray-200 font-medium">{muelle.usos} usos</span>
              </div>
            ))}
          </div>
        </div>
        
        {/* Transportistas frecuentes */}
        <div>
            <h4 className="font-semibold mb-2 flex items-center text-gray-900 dark:text-white"><Users className="mr-2"/>Top Transportistas</h4>
            <div className="space-y-2">
                {datos.transportistasFrecuentes.map(t => (
                    <div key={t.nombre} className="flex justify-between items-center bg-gray-100 dark:bg-gray-700 p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors duration-200">
                        <span className="text-sm text-gray-900 dark:text-white font-medium">{t.nombre}</span>
                        <span className="font-bold text-gray-900 dark:text-white">{t.viajes}</span>
                    </div>
                ))}
            </div>
        </div>

      </div>
    </Card>
  );
};

export default UsoDeMuelles;
