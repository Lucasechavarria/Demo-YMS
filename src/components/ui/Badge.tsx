import { motion } from 'framer-motion';
import type { BadgeProps } from '../../types';
import { cn } from '../../utils';
import { theme } from '../../styles/theme';

export const Badge = ({
  variant,
  children,
  size = 'md',
  className,
}: BadgeProps) => {
  const baseStyles = 'inline-flex items-center justify-center font-medium rounded-full';
  
  const variantStyles = {
    success: `bg-success-100 text-success-800 dark:bg-success-900 dark:text-success-200`,
    warning: `bg-warning-100 text-warning-800 dark:bg-warning-900 dark:text-warning-200`,
    danger: `bg-danger-100 text-danger-800 dark:bg-danger-900 dark:text-danger-200`,
    info: `bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200`,
    default: `${theme.colors.neutral.default} ${theme.colors.neutral.text}`,
  };
  
  const sizeStyles = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-2.5 py-0.5 text-sm',
    lg: 'px-3 py-1 text-base',
  };

  return (
    <motion.span
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ type: 'spring', stiffness: 500, damping: 30 }}
      className={cn(baseStyles, variantStyles[variant], sizeStyles[size], className)}
    >
      {children}
    </motion.span>
  );
};
