// Re-exportar tipos de autenticación
export type { RolUsuario, Usuario, SesionUsuario, Credenciales } from './auth';
export { USUARIOS_DEMO, PERMISOS_POR_ROL } from './auth';

// ============================================
// ENUMS Y TIPOS BASE
// ============================================

export type EstadoTransportista = 'en_horario' | 'retraso_leve' | 'retraso_severo' | 'completado' | 'en_espera';

export type EstadoMuelle = 'disponible' | 'ocupado' | 'mantenimiento';

export type TipoOperacion = 'carga' | 'descarga' | 'carga_y_descarga';

export type Prioridad = 'normal' | 'alta' | 'critica';

export type TipoNotificacion = 'success' | 'warning' | 'error' | 'info';

export type Idioma = 'es' | 'en';

// ============================================
// INTERFACES PRINCIPALES
// ============================================

export interface Transportista {
  id: string;
  nombre: string;
  empresa: string;
  patente: string;
  tipoOperacion: TipoOperacion;
  fechaHora: Date;
  estado: EstadoTransportista;
  muelleAsignado?: string;
  numeroReferencia: string;
  tiempoEspera?: number; // en minutos
  tiempoOperacion?: number; // en minutos
  prioridad: Prioridad;
  horaLlegada?: Date;
  ultimoCambioEstado?: Date;
  horaSalida?: Date;
  posicionPatio?: PosicionPatio;
  observaciones?: string;
}

export interface Muelle {
  id: string;
  numero: string;
  estado: EstadoMuelle;
  tipoCompatible: TipoOperacion | 'ambos';
  camionAsignado?: string;
  ultimoCambioEstado?: Date;
  motivoMantenimiento?: string;
  tiempoOperacion?: number;
  capacidadMaxima: number;
  equipamiento: readonly string[];
  ultimoMantenimiento?: Date;
  proximoMantenimiento?: Date;
}

export interface PosicionPatio {
  x: number;
  y: number;
  zona: string;
}

export interface MetricasPatio {
  camionesEnEspera: number;
  camionesAtendidos: number;
  turnosRetrasados: number;
  eficienciaPatio: number; // porcentaje 0-100
  tiempoPromedioEspera: number; // en minutos
  tiempoPromedioCarga: number; // en minutos
  ocupacionMuelles: number; // porcentaje 0-100
  throughputHorario: number; // camiones por hora
  totalCamionesHoy: number;
  tiempoPromedioTotal: number; // espera + operación
}

export type PreferenciasNotificaciones = {
  asignacionMuelle: boolean;
  retrasoDetectado: boolean;
  operacionCompletada: boolean;
  nuevoTurnoDisponible: boolean;
  cancelacionTurno: boolean;
  errorSistema: boolean;
};

export interface ConfiguracionSistema {
  modoOscuro: boolean;
  simulacionActiva: boolean;
  intervaloSimulacion: number; // en milisegundos
  notificacionesAudio: boolean;
  idioma: Idioma;
  alertasPersonalizadas: AlertaConfig[];
  mostrarTooltips: boolean;
  animacionesReducidas: boolean;
  preferenciasNotificaciones: PreferenciasNotificaciones;
}

export interface AlertaConfig {
  id: string;
  tipo: TipoNotificacion;
  condicion: string;
  mensaje: string;
  activa: boolean;
  sonido: boolean;
}

export interface Notificacion {
  id: string;
  tipo: TipoNotificacion;
  titulo: string;
  mensaje: string;
  categoria?: keyof PreferenciasNotificaciones;
  timestamp: Date;
  leida: boolean;
  accion?: NotificacionAccion;
}

export interface NotificacionAccion {
  label: string;
  callback: () => void;
}

// ============================================
// INTERFACES DE SIMULACIÓN
// ============================================

export interface EstadoSimulacion {
  activa: boolean;
  intervalo: number;
  ultimaActualizacion: Date;
  eventosGenerados: number;
  ciclosCompletados: number;
}

export interface EventoSimulacion {
  id: string;
  tipo: 'llegada' | 'asignacion' | 'inicio_carga' | 'fin_carga' | 'salida' | 'retraso' | 'averia';
  transportistaId?: string;
  muelleId?: string;
  timestamp: Date;
  descripcion: string;
}

// ============================================
// INTERFACES DE ESTADÍSTICAS
// ============================================

export interface DatosGrafico {
  nombre: string;
  valor: number;
  color?: string;
}

export interface DatosGraficoTemporal {
  hora: string;
  llegadas: number;
  salidas: number;
  enProceso: number;
}

export interface DatosGraficoBarras {
  categoria: string;
  tiempoEspera: number;
  tiempoCarga: number;
}

export interface EstadisticasMuelle {
  muelleId: string;
  numeroMuelle: string;
  operacionesCompletadas: number;
  tiempoPromedioOperacion: number;
  eficiencia: number;
  tiempoInactivo: number;
}

// ============================================
// INTERFACES DE FORMULARIOS
// ============================================

export interface FormularioTurno {
  nombre: string;
  empresa: string;
  patente: string;
  tipoOperacion: TipoOperacion;
  fecha: string;
  hora: string;
  prioridad: Prioridad;
  observaciones?: string;
}

export interface DisponibilidadHoraria {
  hora: string;
  disponible: boolean;
  turnosReservados: number;
  capacidadMaxima: number;
}

// ============================================
// INTERFACES DE UI
// ============================================

export interface OpcionSelect {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface FiltroTabla {
  campo: string;
  valor: string | number | boolean;
  operador: 'igual' | 'contiene' | 'mayor' | 'menor';
}

export interface ConfiguracionTabla {
  paginacion: boolean;
  itemsPorPagina: number;
  ordenamiento: boolean;
  filtros: boolean;
}

// ============================================
// TIPOS DE COMPONENTES
// ============================================

export interface ButtonProps {
  variant?: 'primary' | 'success' | 'warning' | 'danger' | 'ghost' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  loading?: boolean;
  icon?: React.ReactNode;
  outline?: boolean;
  children: React.ReactNode;
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  type?: 'button' | 'submit' | 'reset';
  className?: string;
}

export interface CardProps {
  title?: string;
  subtitle?: string;
  children: React.ReactNode;
  className?: string;
  hoverable?: boolean;
  onClick?: () => void;
}

export interface BadgeProps {
  variant: 'success' | 'warning' | 'danger' | 'info' | 'default';
  children: React.ReactNode;
  size?: 'sm' | 'md' | 'lg';
  color?: string;
  className?: string;
}

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showCloseButton?: boolean;
}

export interface TooltipProps {
  content: React.ReactNode;
  children: React.ReactNode;
  position?: 'top' | 'bottom' | 'left' | 'right';
}

// ============================================
// TIPOS DE STORES
// ============================================

export interface TransportistaStore {
  transportistas: Transportista[];
  agregarTransportista: (transportista: Omit<Transportista, 'id'>) => void;
  actualizarTransportista: (id: string, datos: Partial<Transportista>) => void;
  eliminarTransportista: (id: string) => void;
  obtenerTransportista: (id: string) => Transportista | undefined;
  obtenerTransportistasPorEstado: (estado: EstadoTransportista) => Transportista[];
  obtenerTransportistasRetrasados: () => Transportista[];
}

export interface MuelleStore {
  muelles: Muelle[];
  asignarCamion: (muelleId: string, transportistaId: string) => void;
  liberarMuelle: (muelleId: string) => void;
  actualizarEstadoMuelle: (muelleId: string, estado: EstadoMuelle) => void;
  obtenerMuellesDisponibles: () => Muelle[];
  obtenerMuellePorId: (id: string) => Muelle | undefined;
}

export interface SimulacionStore {
  estado: EstadoSimulacion;
  eventos: EventoSimulacion[];
  iniciar: () => void;
  detener: () => void;
  pausar: () => void;
  reanudar: () => void;
  actualizarEstados: () => void;
  generarEvento: (evento: Omit<EventoSimulacion, 'id' | 'timestamp'>) => void;
  limpiarEventos: () => void;
}

export interface ConfiguracionStore {
  configuracion: ConfiguracionSistema;
  actualizarConfiguracion: (config: Partial<ConfiguracionSistema>) => void;
  toggleModoOscuro: () => void;
  toggleSimulacion: () => void;
  toggleNotificacionesAudio: () => void;
  resetearConfiguracion: () => void;
}

export interface NotificacionStore {
  notificaciones: Notificacion[];
  agregarNotificacion: (notificacion: Omit<Notificacion, 'id' | 'timestamp' | 'leida'>) => void;
  marcarComoLeida: (id: string) => void;
  eliminarNotificacion: (id: string) => void;
  limpiarNotificaciones: () => void;
  obtenerNoLeidas: () => Notificacion[];
}

// ============================================
// TIPOS AUXILIARES
// ============================================

export type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P];
};

export type Nullable<T> = T | null;

export type Optional<T> = T | undefined;
