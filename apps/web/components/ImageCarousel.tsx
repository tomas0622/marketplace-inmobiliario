'use client';

import { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface Image {
  url: string;
  alt: string;
}

interface ImageCarouselProps {
  images: Image[];
}

export default function ImageCarousel({ images }: ImageCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrevious = useCallback(() => {
    setCurrentIndex((prevIndex) => (prevIndex === 0 ? images.length - 1 : prevIndex - 1));
  }, [images.length]);

  const handleNext = useCallback(() => {
    setCurrentIndex((prevIndex) => (prevIndex === images.length - 1 ? 0 : prevIndex + 1));
  }, [images.length]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') handlePrevious();
      if (e.key === 'ArrowRight') handleNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleNext, handlePrevious]);

  const getGradientStyle = (url: string) => {
    if (url === 'gradient-1') return 'linear-gradient(to bottom right, #f1f5f9, #cbd5e1)';
    if (url === 'gradient-2') return 'linear-gradient(to bottom right, #e2e8f0, #94a3b8)';
    if (url === 'gradient-3') return 'linear-gradient(to bottom right, #f8fafc, #64748b)';
    if (url === 'gradient-4') return 'linear-gradient(to bottom right, #f1f5f9, #475569)';
    if (url === 'gradient-5') return 'linear-gradient(to bottom right, #e2e8f0, #334155)';
    return 'linear-gradient(to bottom right, #e0e7ff, #818cf8)';
  };

  if (!images || images.length === 0) {
    return (
      <div
        className="w-full aspect-[16/9] max-h-[500px] flex items-center justify-center rounded-2xl overflow-hidden shadow-sm"
        style={{ background: getGradientStyle('gradient-default') }}
      >
        <span className="text-slate-500/80 font-medium text-lg">No hay imágenes disponibles</span>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="relative w-full aspect-[16/9] max-h-[500px] rounded-2xl overflow-hidden group shadow-sm bg-slate-100">
        {images.map((img, idx) => {
          const isGradient = img.url.startsWith('gradient-');
          return (
            <div
              key={idx}
              className={`absolute inset-0 transition-opacity duration-500 ease-in-out ${idx === currentIndex ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
              style={isGradient ? { background: getGradientStyle(img.url) } : {}}
            >
              {!isGradient && (
                <img src={img.url} alt={img.alt} className="w-full h-full object-cover" />
              )}
            </div>
          );
        })}

        {images.length > 1 && (
          <>
            <button
              onClick={handlePrevious}
              className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 flex items-center justify-center rounded-full bg-white/30 hover:bg-white/50 backdrop-blur-md text-slate-800 opacity-0 group-hover:opacity-100 transition-all duration-300 shadow-sm"
              aria-label="Imagen anterior"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={handleNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 flex items-center justify-center rounded-full bg-white/30 hover:bg-white/50 backdrop-blur-md text-slate-800 opacity-0 group-hover:opacity-100 transition-all duration-300 shadow-sm"
              aria-label="Siguiente imagen"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            <div className="absolute bottom-4 right-4 z-20 px-3 py-1.5 rounded-full bg-black/40 backdrop-blur-md text-white text-xs font-medium tracking-wide">
              {currentIndex + 1} / {images.length}
            </div>
          </>
        )}
      </div>

      {/* Thumbnails */}
      {images.length > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {images.map((img, idx) => {
            const isGradient = img.url.startsWith('gradient-');
            return (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`relative flex-shrink-0 w-20 h-20 rounded-xl overflow-hidden border-2 transition-all duration-200 ${idx === currentIndex ? 'border-primary-500 opacity-100 scale-100' : 'border-transparent opacity-60 hover:opacity-100 scale-95'}`}
                style={isGradient ? { background: getGradientStyle(img.url) } : {}}
                aria-label={`Ver imagen ${idx + 1}`}
              >
                {!isGradient && (
                  <img
                    src={img.url}
                    alt={`Miniatura ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
