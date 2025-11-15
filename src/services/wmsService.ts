/**
 * Servicio Mock para WMS Integration
 * Simula la comunicación con un Sistema de Gestión de Almacenes (WMS)
 * 
 * Esta es una implementación de demostración que puede ser reemplazada
 * por una integración real con un WMS cuando sea necesario.
 */

import type { Transportista } from '../types';

export interface NotificacionWMS {
  id: string;
  tipoOperacion: 'carga' | 'descarga';
  numeroReferencia: string;
  transportista: {
    nombre: string;
    empresa: string;
    patente: string;
  };
  mercancia: {
    sku: string;
    cantidad: number;
    peso: number;
    volumen: number;
  };
  requerimientos: string[];
  fechaHoraProgramada: Date;
}

export interface RespuestaAsignacionMuelle {
  exito: boolean;
  muelleAsignado?: string;
  zona?: string;
  instrucciones?: string;
  estimadoMinutos?: number;
}

export interface RespuestaOperacion {
  exito: boolean;
  idOperacion: string;
  timestamp: Date;
  mensaje: string;
}

class WMSService {
  private tiempoSimulado = 500; // ms de delay simulado

  /**
   * Notificar al WMS que un camión llegó al patio
   */
  async notificarLlegada(transportista: Transportista): Promise<RespuestaOperacion> {
    // Simular delay de red
    await this.simularDelay();

    // Simular respuesta exitosa
    return {
      exito: true,
      idOperacion: `OP-${Date.now()}`,
      timestamp: new Date(),
      mensaje: `Operación registrada en WMS: ${transportista.nombre}`,
    };
  }

  /**
   * Solicitar asignación inteligente de muelle basada en ubicación de inventario
   */
  async solicitarAsignacionMuelle(
    transportista: Transportista,
    idOrden: string
  ): Promise<RespuestaAsignacionMuelle> {
    // Parámetros recibidos pero no utilizados en implementación mock
    void transportista;
    void idOrden;
    await this.simularDelay();

    // Simular que el WMS responde con una zona de almacenamiento
    const zonas = ['A', 'B', 'C', 'D'];
    const zonaAsignada = zonas[Math.floor(Math.random() * zonas.length)];

    return {
      exito: true,
      muelleAsignado: `MUELLE-${Math.floor(Math.random() * 8) + 1}`,
      zona: zonaAsignada,
      instrucciones: `Dirigirse a zona ${zonaAsignada} para completar operación`,
      estimadoMinutos: Math.floor(Math.random() * 120) + 30,
    };
  }

  /**
   * Notificar al WMS cuando comienza la carga/descarga
   */
  async notificarInicioOperacion(
    _idTransportista: string,
    _idMuelle: string,
    idOrden: string
  ): Promise<RespuestaOperacion> {
    await this.simularDelay();

    return {
      exito: true,
      idOperacion: `OP-${Date.now()}`,
      timestamp: new Date(),
      mensaje: `Inicio de operación registrado en WMS para orden ${idOrden}`,
    };
  }

  /**
   * Notificar al WMS cuando finaliza la carga/descarga
   */
  async notificarFinOperacion(
    _idTransportista: string,
    _idMuelle: string,
    _idOrden: string,
    confirmacionMercancia: {
      skusProcessados: string[];
      cantidadTotal: number;
      pesoTotal: number;
      discrepancias?: string[];
    }
  ): Promise<RespuestaOperacion> {
    await this.simularDelay();

    return {
      exito: true,
      idOperacion: `OP-${Date.now()}`,
      timestamp: new Date(),
      mensaje: `Fin de operación registrado. ${confirmacionMercancia.cantidadTotal} items procesados`,
    };
  }

  /**
   * Notificar al WMS que el camión salió
   */
  async notificarSalida(
    idTransportista: string,
    idOrden: string,
    horaReal: Date
  ): Promise<RespuestaOperacion> {
    // Parámetros recibidos pero no utilizados en implementación mock
    void idTransportista;
    void horaReal;
    await this.simularDelay();

    return {
      exito: true,
      idOperacion: `OP-${Date.now()}`,
      timestamp: new Date(),
      mensaje: `Salida registrada en WMS para orden ${idOrden}`,
    };
  }

  /**
   * Obtener estado de una orden en el WMS
   */
  async obtenerEstadoOrden(): Promise<{
    exito: boolean;
    estado: string;
    ubicacion?: string;
    ultimaActualizacion?: Date;
  }> {
    await this.simularDelay();

    const estados = ['pendiente', 'procesando', 'completada', 'en_espera'];
    const ubicaciones = ['Recepción', 'Zona A', 'Zona B', 'Zona C', 'Despacho'];

    return {
      exito: true,
      estado: estados[Math.floor(Math.random() * estados.length)],
      ubicacion: ubicaciones[Math.floor(Math.random() * ubicaciones.length)],
      ultimaActualizacion: new Date(),
    };
  }

  /**
   * Obtener inventario disponible en almacén para carga
   */
  async obtenerInventarioDisponible(): Promise<{
    exito: boolean;
    items: Array<{
      sku: string;
      descripcion: string;
      cantidad: number;
      peso: number;
      zona: string;
    }>;
  }> {
    await this.simularDelay();

    return {
      exito: true,
      items: [
        { sku: 'SKU-001', descripcion: 'Producto A', cantidad: 50, peso: 2500, zona: 'A' },
        { sku: 'SKU-002', descripcion: 'Producto B', cantidad: 30, peso: 1500, zona: 'B' },
        { sku: 'SKU-003', descripcion: 'Producto C', cantidad: 20, peso: 1000, zona: 'C' },
      ],
    };
  }

  /**
   * Simular delay de red
   */
  private async simularDelay(): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, this.tiempoSimulado));
  }

  /**
   * Cambiar tiempo simulado de respuesta
   */
  setTiempoSimulado(ms: number): void {
    this.tiempoSimulado = ms;
  }
}

// Exportar instancia singleton
export const wmsService = new WMSService();
