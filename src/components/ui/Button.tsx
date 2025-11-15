import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';
import type { ButtonProps } from '../../types';
import { cn } from '../../utils';
import { theme } from '../../styles/theme';

export const Button = ({
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  icon,
  children,
  onClick,
  type = 'button',
  className,
}: ButtonProps) => {
  const baseStyles = 'inline-flex items-center justify-center gap-2 font-medium rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';
  
  const variantStyles = {
    primary: `${theme.colors.primary.base} ${theme.colors.primary.text} ${theme.colors.primary.hover} ${theme.colors.primary.ring} shadow-sm hover:shadow-md`,
    success: `${theme.colors.success.base} ${theme.colors.success.text} ${theme.colors.success.hover} ${theme.colors.success.ring} shadow-sm hover:shadow-md`,
    warning: `${theme.colors.warning.base} ${theme.colors.warning.text} ${theme.colors.warning.hover} ${theme.colors.warning.ring} shadow-sm hover:shadow-md`,
    danger: `${theme.colors.danger.base} ${theme.colors.danger.text} ${theme.colors.danger.hover} ${theme.colors.danger.ring} shadow-sm hover:shadow-md`,
    ghost: `bg-transparent ${theme.colors.neutral.muted} hover:bg-gray-100 dark:hover:bg-gray-800 focus:ring-gray-500`,
    outline: `bg-transparent border-2 ${theme.colors.neutral.border} ${theme.colors.neutral.text} hover:bg-gray-50 dark:hover:bg-gray-800 focus:ring-gray-500`,
  };
  
  const sizeStyles = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-6 py-3 text-lg',
  };

  return (
    <motion.button
      whileHover={{ scale: disabled || loading ? 1 : 1.02 }}
      whileTap={{ scale: disabled || loading ? 1 : 0.98 }}
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={cn(baseStyles, variantStyles[variant], sizeStyles[size], className)}
    >
      {loading ? (
        <Loader2 className="w-4 h-4 animate-spin" />
      ) : icon ? (
        <span className="flex-shrink-0">{icon}</span>
      ) : null}
      {children}
    </motion.button>
  );
};
