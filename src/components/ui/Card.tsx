import { motion } from 'framer-motion';
import type { CardProps } from '../../types';
import { cn } from '../../utils';
import { theme } from '../../styles/theme';

export const Card = ({
  title,
  subtitle,
  children,
  className,
  hoverable = false,
  onClick,
}: CardProps) => {
  const Component = hoverable || onClick ? motion.div : 'div';
  
  const motionProps = hoverable || onClick ? {
    whileHover: { scale: 1.02, boxShadow: '0 8px 24px rgba(0, 0, 0, 0.12)' },
    transition: { duration: 0.2 },
  } : {};

  return (
    <Component
      onClick={onClick}
      className={cn(
        `${theme.colors.surface.card} rounded-lg shadow-soft p-6 transition-all duration-200`,
        hoverable || onClick ? 'cursor-pointer' : '',
        className
      )}
      {...motionProps}
    >
      {(title || subtitle) && (
        <div className="mb-4">
          {title && (
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              {title}
            </h3>
          )}
          {subtitle && (
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
              {subtitle}
            </p>
          )}
        </div>
      )}
      {children}
    </Component>
  );
};
