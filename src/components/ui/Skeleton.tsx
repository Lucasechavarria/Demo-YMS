import { motion } from 'framer-motion';
import { cn } from '../../utils';
import { theme } from '../../styles/theme';

interface SkeletonProps {
  variant?: 'text' | 'circular' | 'rectangular';
  width?: string | number;
  height?: string | number;
  className?: string;
}

export const Skeleton = ({
  variant = 'text',
  width,
  height,
  className,
}: SkeletonProps) => {
  const variantStyles = {
    text: 'rounded',
    circular: 'rounded-full',
    rectangular: 'rounded-lg',
  };

  const defaultHeight = {
    text: '1rem',
    circular: '3rem',
    rectangular: '8rem',
  };

  return (
    <motion.div
      animate={{
        opacity: [0.5, 1, 0.5],
      }}
      transition={{
        duration: 1.5,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
      className={cn(
        `${theme.colors.neutral.default}`,
        variantStyles[variant],
        className
      )}
      style={{
        width: width || (variant === 'circular' ? defaultHeight[variant] : '100%'),
        height: height || defaultHeight[variant],
      }}
    />
  );
};

// Componente auxiliar para múltiples líneas de texto
export const SkeletonText = ({ lines = 3 }: { lines?: number }) => {
  return (
    <div className="space-y-2">
      {Array.from({ length: lines }).map((_, index) => (
        <Skeleton
          key={index}
          variant="text"
          width={index === lines - 1 ? '70%' : '100%'}
        />
      ))}
    </div>
  );
};
