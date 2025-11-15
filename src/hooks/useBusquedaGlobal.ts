import { useMemo } from 'react';
import type { Transportista, Muelle } from '../types';

export interface ResultadoBusqueda {
  tipo: 'transportista' | 'muelle';
  id: string;
  titulo: string;
  subtitulo?: string;
  datos: Transportista | Muelle;
}

export const useBusquedaGlobal = (query: string, transportistas: Transportista[], muelles: Muelle[]) => {
  const resultados = useMemo(() => {
    if (!query.trim()) return [];

    const queryLower = query.toLowerCase();
    const resultado: ResultadoBusqueda[] = [];

    // Buscar en transportistas
    transportistas.forEach((t) => {
      if (
        t.nombre.toLowerCase().includes(queryLower) ||
        t.empresa.toLowerCase().includes(queryLower) ||
        t.patente.toLowerCase().includes(queryLower) ||
        t.numeroReferencia.toLowerCase().includes(queryLower)
      ) {
        resultado.push({
          tipo: 'transportista',
          id: t.id,
          titulo: t.nombre,
          subtitulo: `${t.empresa} - ${t.patente}`,
          datos: t,
        });
      }
    });

    // Buscar en muelles
    muelles.forEach((m) => {
      if (m.numero.toLowerCase().includes(queryLower) || m.id.toLowerCase().includes(queryLower)) {
        resultado.push({
          tipo: 'muelle',
          id: m.id,
          titulo: `Muelle ${m.numero}`,
          subtitulo: `Estado: ${m.estado}`,
          datos: m,
        });
      }
    });

    return resultado.slice(0, 10); // Limitar a 10 resultados
  }, [query, transportistas, muelles]);

  return resultados;
};
