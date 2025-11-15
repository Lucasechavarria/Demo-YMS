// Tokens de color centralizados para uso en componentes UI
export const theme = {
  colors: {
    primary: {
      base: 'bg-primary-500',
      hover: 'hover:bg-primary-600',
      ring: 'focus:ring-primary-500',
      text: 'text-white',
    },
    success: {
      base: 'bg-success-500',
      hover: 'hover:bg-success-600',
      ring: 'focus:ring-success-500',
      text: 'text-white',
    },
    warning: {
      base: 'bg-warning-500',
      hover: 'hover:bg-warning-600',
      ring: 'focus:ring-warning-500',
      text: 'text-white',
    },
    danger: {
      base: 'bg-danger-500',
      hover: 'hover:bg-danger-600',
      ring: 'focus:ring-danger-500',
      text: 'text-white',
    },
    neutral: {
      default: 'bg-gray-100 dark:bg-gray-700',
      border: 'border-gray-300 dark:border-gray-600',
      text: 'text-gray-900 dark:text-white',
      muted: 'text-gray-600 dark:text-gray-400',
    },
    surface: {
      card: 'bg-white dark:bg-gray-800',
    },
  },
};

export type Theme = typeof theme;
