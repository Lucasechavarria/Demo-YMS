import { useYMSStore } from '../stores/useYMSStore';

// Validaciones de integridad del estado
export const validarEstadoIntegridad = (): { valido: boolean; errores: string[] } => {
  const { transportistas, muelles } = useYMSStore.getState();
  const errores: string[] = [];

  // Validar consistencia entre transportistas y muelles
  transportistas.forEach(transportista => {
    if (transportista.muelleAsignado) {
      const muelle = muelles.find(m => m.id === transportista.muelleAsignado);
      
      if (!muelle) {
        errores.push(`Transportista ${transportista.id} asignado a muelle inexistente: ${transportista.muelleAsignado}`);
      } else if (muelle.camionAsignado !== transportista.id) {
        errores.push(`Inconsistencia: Transportista ${transportista.id} dice estar en muelle ${muelle.id}, pero el muelle no lo tiene asignado`);
      }
    }
  });

  // Validar que muelles ocupados tengan camiones asignados
  muelles.forEach(muelle => {
    if (muelle.estado === 'ocupado') {
      if (!muelle.camionAsignado) {
        errores.push(`Muelle ${muelle.numero} marcado como ocupado pero sin camión asignado`);
      } else {
        const transportista = transportistas.find(t => t.id === muelle.camionAsignado);
        if (!transportista) {
          errores.push(`Muelle ${muelle.numero} asignado a transportista inexistente: ${muelle.camionAsignado}`);
        } else if (transportista.muelleAsignado !== muelle.id) {
          errores.push(`Inconsistencia: Muelle ${muelle.numero} dice tener asignado a ${transportista.id}, pero el transportista no está en ese muelle`);
        }
      }
    }
  });

  return {
    valido: errores.length === 0,
    errores
  };
};

// Simulador de flujo completo
export const simularFlujoCompleto = async (
  onProgress?: (paso: string, progreso: number) => void
): Promise<boolean> => {
  const { agregarTransportista, asignarMuelle, liberarMuelle, obtenerMuellesDisponibles } = useYMSStore.getState();

  try {
    // Paso 1: Crear transportista
    onProgress?.('Creando reserva de turno...', 10);
    const nuevoTransportistaData = {
      nombre: 'Test Usuario',
      empresa: 'Test Company',
      patente: 'TEST123',
      tipoOperacion: 'carga' as const,
      fechaHora: new Date(Date.now() + 60000), // 1 minuto en el futuro
      estado: 'en_espera' as const,
      prioridad: 'normal' as const,
      numeroReferencia: `REF-${Date.now()}`
    };
    agregarTransportista(nuevoTransportistaData);
    await new Promise(resolve => setTimeout(resolve, 500));

    // Encontrar el transportista que acabamos de agregar
    const { transportistas } = useYMSStore.getState();
    const transportistaCreado = transportistas.find(t => t.patente === 'TEST123');

    if (!transportistaCreado) {
      throw new Error("No se pudo encontrar el transportista recién creado.");
    }

    // Paso 2: Asignar muelle
    onProgress?.('Asignando muelle...', 30);
    const muellesDisponibles = obtenerMuellesDisponibles();
    if (muellesDisponibles.length === 0) {
      throw new Error("No hay muelles disponibles para la simulación.");
    }
    const muelleAsignar = muellesDisponibles[0];
    asignarMuelle(muelleAsignar.id, transportistaCreado.id);
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Paso 3: Cambiar estado a operando (simulado por asignarMuelle)
    onProgress?.('Iniciando operación...', 50);
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Paso 4: Completar operación y liberar muelle
    onProgress?.('Completando operación y liberando muelle...', 80);
    liberarMuelle(muelleAsignar.id);
    await new Promise(resolve => setTimeout(resolve, 1000));

    onProgress?.('Flujo completado exitosamente', 100);
    return true;

  } catch (error) {
    console.error('Error en simulación de flujo:', error);
    onProgress?.(`Error: ${(error as Error).message}`, 100);
    return false;
  }
};

// Métricas de rendimiento
export const medirRendimiento = () => {
  const metricas = {
    tiempoRenderizado: 0,
    memoriaUsada: 0,
    componentesRenderizados: 0,
    timestamp: new Date()
  };

  // Medir memoria (si está disponible)
  if ('memory' in performance) {
    const memoria = (performance as Performance & { memory: PerformanceMemory }).memory;
    metricas.memoriaUsada = Math.round(memoria.usedJSHeapSize / 1024 / 1024); // MB
  }

  // Medir tiempo de renderizado (simulado, ya que el observer es asíncrono)
  metricas.tiempoRenderizado = Math.random() * 15; // Simula un valor

  return metricas;
};

// Pruebas de estrés
export const pruebaEstres = async (
  numeroOperaciones: number = 20
): Promise<{ exito: boolean; tiempoTotal: number; errores: string[] }> => {
  const { agregarTransportista } = useYMSStore.getState();
  const inicio = Date.now();
  const errores: string[] = [];

  try {
    // Crear múltiples transportistas rápidamente
    for (let i = 0; i < numeroOperaciones; i++) {
      const transportista = {
        nombre: `Test ${i}`,
        empresa: `Company ${i}`,
        patente: `T${i.toString().padStart(3, '0')}`,
        tipoOperacion: Math.random() > 0.5 ? 'carga' as const : 'descarga' as const,
        fechaHora: new Date(Date.now() + i * 1000),
        estado: 'en_espera' as const,
        prioridad: 'normal' as const,
        numeroReferencia: `REF-STRESS-${i}`
      };
      agregarTransportista(transportista);

      // Pequeño delay para no saturar el hilo principal en un loop síncrono
      if (i % 10 === 0) {
        await new Promise(resolve => setTimeout(resolve, 50));
      }
    }

    const tiempoTotal = Date.now() - inicio;

    return {
      exito: true,
      tiempoTotal,
      errores
    };

  } catch (error) {
    errores.push(`Error en prueba de estrés: ${error}`);
    return {
      exito: false,
      tiempoTotal: Date.now() - inicio,
      errores
    };
  }
};

// Utilidades de debugging
export const debugEstado = () => {
  const { transportistas, muelles, metricas } = useYMSStore.getState();
  
  console.group('🔍 Debug Estado YMS (Zustand)');
  console.log('📊 Métricas:', metricas);
  console.log('🚛 Transportistas:', transportistas);
  console.log('🏢 Muelles:', muelles);
  
  const validacion = validarEstadoIntegridad();
  if (!validacion.valido) {
    console.warn('⚠️ Errores de integridad:', validacion.errores);
  } else {
    console.log('✅ Estado íntegro');
  }
  
  console.groupEnd();
};