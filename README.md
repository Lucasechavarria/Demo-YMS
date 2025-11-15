# YMS Enterprise - Yard Management System

Sistema empresarial de gestión de patio y turnos para optimización logística.

## 🚀 Características

- **Gestión de Turnos**: Reserva y validación visual de disponibilidad
- **Asignación de Muelles**: Panel interactivo con estados en tiempo real
- **Monitoreo del Patio**: Visualización de camiones con estados coloreados
- **Dashboard de Métricas**: Gráficos y KPIs en tiempo real con Recharts
- **Simulación en Tiempo Real**: Motor automático de actualización cada 10 segundos
- **Notificaciones**: Sistema toast con animaciones y sonidos opcionales
- **Modo Oscuro/Claro**: Tema personalizable con transiciones suaves
- **Responsive**: Diseño adaptativo para desktop, tablet y móvil

## 🛠️ Stack Tecnológico

- **React 19** con TypeScript
- **Vite** para build y desarrollo
- **React Router DOM** para navegación
- **Zustand** para gestión de estado global
- **Framer Motion** para animaciones
- **Recharts** para gráficos y dashboards
- **TailwindCSS** para estilos empresariales
- **Lucide React** para iconografía
- **React Hot Toast** para notificaciones

## 📦 Instalación

```bash
npm install
```

## 🏃 Desarrollo

```bash
npm run dev
```

## 🏗️ Build

```bash
npm run build
```

## 📁 Estructura del Proyecto

```
src/
├── components/       # Componentes reutilizables
│   ├── ui/          # Componentes base (Button, Card, etc.)
│   ├── layout/      # Layout (Sidebar, Navbar)
│   └── shared/      # Componentes compartidos
├── pages/           # Vistas principales
│   ├── Turnos/      # Módulo de turnos
│   ├── Muelles/     # Gestión de muelles
│   ├── Patio/       # Monitoreo visual
│   ├── Estadisticas/# Dashboard de métricas
│   └── Configuracion/# Configuraciones
├── stores/          # Zustand stores
├── hooks/           # Custom hooks
├── utils/           # Utilidades
├── types/           # Tipos TypeScript
├── constants/       # Constantes
└── assets/          # Recursos estáticos
```

## 🎨 Paleta de Colores

- **Primary Blue**: #2c446b - Fondo principal
- **Success Green**: #43d17e - Estado activo/en horario
- **Warning Orange**: #f8a300 - Retraso leve/precaución
- **Danger Red**: #e63946 - Retraso severo/alerta
- **Gray**: #f4f4f4 - Paneles y tarjetas

## 📄 Licencia

Folkode Logistics © 2025
