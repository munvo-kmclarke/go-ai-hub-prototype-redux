import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { ArrowUp } from 'lucide-react';

export const ToTheTopButton: React.FC = () => {
  const { t } = useApp();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const foldThreshold = window.innerHeight ? window.innerHeight * 0.5 : 350;
      setIsVisible(window.scrollY > foldThreshold);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <button
      onClick={scrollToTop}
      type="button"
      className={`fixed bottom-6 right-6 z-40 btn-secondary flex items-center justify-center w-10 h-10 rounded-lg shadow-float cursor-pointer transition-[transform,opacity] duration-150 ease-unslop ${
        isVisible
          ? 'opacity-100 translate-y-0 pointer-events-auto'
          : 'opacity-0 translate-y-3 pointer-events-none'
      }`}
      aria-label={t.toTheTop}
      title={t.toTheTop}
    >
      <ArrowUp className="w-4 h-4" strokeWidth={1.5} />
    </button>
  );
};
