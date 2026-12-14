import React from 'react';
import { useApp } from '../context/AppContext';

interface BrandMarkProps {
  compact?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const BrandMark: React.FC<BrandMarkProps> = ({
  compact = false,
  size = 'md',
  className = ''
}) => {
  const { theme, colorMode } = useApp();
  const isDark = colorMode === 'dark';

  const logoSrc =
    theme === 'green'
      ? isDark
        ? '/assets/aistudio/go-ai-hub-main-logo-green-dark.webp'
        : '/assets/aistudio/go-ai-hub-main-logo-green.webp'
      : isDark
      ? '/assets/aistudio/go-ai-hub-main-logo-blue-dark.webp'
      : '/assets/aistudio/go-ai-hub-main-logo-blue.webp';

  const resolvedSize = compact ? 'sm' : size;
  const heightClass =
    resolvedSize === 'sm'
      ? 'h-6'
      : resolvedSize === 'lg'
      ? 'h-8 sm:h-9'
      : 'h-7 sm:h-[30px]';

  return (
    <div className={`inline-flex items-center select-none ${className}`}>
      <img
        src={logoSrc}
        alt="Go AI Hub"
        className={`${heightClass} w-auto object-contain brand-logo-img block`}
        draggable={false}
      />
    </div>
  );
};
