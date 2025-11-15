import { defineConfig, presetUno, presetAttributify } from 'unocss';

export default defineConfig({
  presets: [
    presetUno(),
    presetAttributify(),
  ],
  theme: {
    colors: {
      primary: {
        '50': '#eef2ff',
        '100': '#e0e7ff',
        '200': '#c7d2fe',
        '300': '#a5b4fc',
        '400': '#818cf8',
        '500': '#6366f1', // Main primary color - a modern indigo
        '600': '#4f46e5',
        '700': '#4338ca',
        '800': '#3730a3',
        '900': '#312e81',
      },
      secondary: {
        '50': '#fdf2f8',
        '100': '#fce7f3',
        '200': '#fbcfe8',
        '300': '#f9a8d4',
        '400': '#f472b6',
        '500': '#ec4899', // Main secondary color - a vibrant pink
        '600': '#db2777',
        '700': '#be185d',
        '800': '#9d174d',
        '900': '#831843',
      },
      neutral: {
        '50': '#f8fafc',
        '100': '#f1f5f9', // Light backgrounds
        '200': '#e2e8f0', // Borders
        '300': '#cbd5e1',
        '400': '#94a3b8', // Medium text
        '500': '#64748b',
        '600': '#475569',
        '700': '#334155', // Dark text
        '800': '#1e293b',
        '900': '#0f172a', // Dark backgrounds
      },
      success: {
        '50': '#f0fdf4',
        '100': '#dcfce7',
        '200': '#bbf7d0',
        '300': '#86efac',
        '400': '#4ade80',
        '500': '#22c55e', // Main success color
        '600': '#16a34a',
        '700': '#15803d',
        '800': '#166534',
        '900': '#14532d',
      },
      warning: {
        '50': '#fffbeb',
        '100': '#fef3c7',
        '200': '#fde68a',
        '300': '#fcd34d',
        '400': '#fbbf24',
        '500': '#f59e0b', // Main warning color
        '600': '#d97706',
        '700': '#b45309',
        '800': '#92400e',
        '900': '#78350f',
      },
      danger: {
        '50': '#fef2f2',
        '100': '#fee2e2',
        '200': '#fecaca',
        '300': '#fca5a5',
        '400': '#f87171',
        '500': '#ef4444', // Main danger color
        '600': '#dc2626',
        '700': '#b91c1c',
        '800': '#991b1b',
        '900': '#7f1d1d',
      },
    },
    fontFamily: {
      sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', '"Helvetica Neue"', 'Arial', '"Noto Sans"', 'sans-serif'],
    },
    borderRadius: {
      'sm': '0.25rem',
      'md': '0.5rem',
      'lg': '0.75rem',
      'full': '9999px',
    },
  },
  shortcuts: {
    // General
    'bg-base': 'bg-neutral-100 dark:bg-neutral-900',
    'text-base': 'text-neutral-700 dark:text-neutral-300',
    'border-base': 'border-neutral-200 dark:border-neutral-800',
    'card-base': 'bg-white dark:bg-neutral-800/50 border border-base rounded-lg',

    // Shadows
    'shadow-soft': 'shadow-[0_2px_8px_rgba(0,0,0,0.08)]',
    'shadow-medium': 'shadow-[0_4px_16px_rgba(0,0,0,0.12)]',
    'shadow-hard': 'shadow-[0_8px_24px_rgba(0,0,0,0.16)]',

    // Buttons
    'btn': 'px-4 py-2 rounded-md font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2',
    'btn-primary': 'bg-primary-500 text-white hover:bg-primary-600 focus:ring-primary-500',
    'btn-secondary': 'bg-secondary-500 text-white hover:bg-secondary-600 focus:ring-secondary-500',
    'btn-ghost': 'text-neutral-600 hover:bg-neutral-100 dark:text-neutral-300 dark:hover:bg-neutral-800',
  },
})
