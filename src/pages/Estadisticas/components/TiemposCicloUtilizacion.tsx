import { Card } from "../../../components/ui/Card";
import { Clock, PieChart, BarChart2 } from "lucide-react";
import { useYMSStore } from "../../../stores";
import { motion } from "framer-motion";

// Pequeño helper para generar un arco de torta en SVG (centro=24, radio=40)
const pieArc = (value: number, startAngle: number, radius = 40, cx = 48, cy = 48) => {
  const endAngle = startAngle + (value / 100) * 360;
  const large = endAngle - startAngle > 180 ? 1 : 0;
  const start = polarToCartesian(cx, cy, radius, endAngle);
  const end = polarToCartesian(cx, cy, radius, startAngle);
  return `M ${cx} ${cy} L ${start.x} ${start.y} A ${radius} ${radius} 0 ${large} 0 ${end.x} ${end.y} Z`;
};

const polarToCartesian = (cx: number, cy: number, r: number, angleDeg: number) => {
  const angleRad = ((angleDeg - 90) * Math.PI) / 180.0;
  return { x: cx + r * Math.cos(angleRad), y: cy + r * Math.sin(angleRad) };
};

const TiemposCicloUtilizacion = () => {
  const metricas = useYMSStore((s) => s.metricas);

  // Datos basados en métricas del store, con fallbacks
  const tiempoPromedioMuelle = metricas.tiempoPromedioCarga || 45;
  const tiempoPromedioEspera = metricas.tiempoPromedioEspera || 25;
  const utilizacionMuelles = metricas.ocupacionMuelles || 75;

  // Detalle de ciclo: usamos valores fijos para checkin y checkout (si no hay datos detallados)
  const detalleCiclos = [
    { nombre: "Check-in a Asignación", tiempo: 10 },
    { nombre: "Espera de Muelle", tiempo: tiempoPromedioEspera },
    { nombre: "Operación en Muelle", tiempo: tiempoPromedioMuelle },
    { nombre: "Check-out", tiempo: 5 },
  ];

  const total = detalleCiclos.reduce((acc, d) => acc + d.tiempo, 0);
  // convertir en porcentaje
  const porcentaje = detalleCiclos.map((d) => ({ ...d, pct: (d.tiempo / total) * 100 }));

  // Colores para la torta
  const colors = ["#60a5fa", "#f59e0b", "#10b981", "#ef4444"];

  return (
    <Card className="p-4 md:p-6 bg-slate-50 dark:bg-gray-800">
      <h3 className="text-lg font-semibold mb-4 flex items-center text-gray-900 dark:text-white">
        <Clock className="mr-2" />
        Tiempos de Ciclo y Utilización
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white/60 dark:bg-gray-800 p-4 rounded-lg text-center">
          <p className="text-sm text-gray-700 dark:text-white">Tiempo Promedio en Muelle</p>
          <motion.p
            className="text-2xl font-bold text-gray-900 dark:text-white"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {tiempoPromedioMuelle} minutos
          </motion.p>
        </div>
        <div className="bg-white/60 dark:bg-gray-800 p-4 rounded-lg text-center">
          <p className="text-sm text-gray-700 dark:text-white">Tiempo Promedio de Espera</p>
          <motion.p className="text-2xl font-bold text-gray-900 dark:text-white" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}>
            {tiempoPromedioEspera} minutos
          </motion.p>
        </div>
        <div className="bg-white/60 dark:bg-gray-800 p-4 rounded-lg text-center">
          <p className="text-sm text-gray-700 dark:text-white">Utilización de Muelles</p>
          <motion.p className="text-2xl font-bold text-gray-900 dark:text-white" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}>
            {utilizacionMuelles} %
          </motion.p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <h4 className="font-semibold mb-2 flex items-center text-gray-900 dark:text-white">
            <BarChart2 className="mr-2" />
            Desglose del Ciclo de Visita (Promedio)
          </h4>
          <div className="space-y-3">
            {detalleCiclos.map((ciclo, idx) => (
              <div key={ciclo.nombre} className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3">
                    <span style={{ width: 10, height: 10, background: colors[idx], display: 'inline-block', borderRadius: 3 }} />
                    <span className="text-sm text-gray-700 dark:text-white">{ciclo.nombre}</span>
                  </div>
                </div>
                <div className="w-40 text-right">
                  <div className="text-sm text-gray-700 dark:text-white">{ciclo.tiempo} minutos</div>
                  <div className="text-xs text-gray-700 dark:text-white font-semibold">{Math.round((ciclo.tiempo / total) * 100)} %</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-semibold mb-2 flex items-center text-gray-900 dark:text-white">
            <PieChart className="mr-2" />
            Distribución del Tiempo
          </h4>
          <div className="w-full h-48 rounded-lg flex items-center justify-center">
            <svg width="96" height="96" viewBox="0 0 96 96" role="img" aria-label="Distribución del tiempo por etapas">
              <defs />
              {porcentaje.reduce((acc, p, i) => {
                const start = i === 0 ? 0 : porcentaje.slice(0, i).reduce((s, x) => s + x.pct, 0);
                const d = pieArc(p.pct, start / 100 * 360, 40, 48, 48);
                return acc.concat(
                  <path key={i} d={d} fill={colors[i]} stroke="#ffffff" strokeWidth={0.5} />
                );
              }, [] as any)}
              <circle cx="48" cy="48" r="18" fill="#111827" />
              <text x="48" y="52" textAnchor="middle" fontSize="10" fill="#ffffff">{Math.round(total)} min</text>
            </svg>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default TiemposCicloUtilizacion;
