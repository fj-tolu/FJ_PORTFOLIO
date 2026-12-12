import React, { useState } from 'react';
import { cn } from '@/src/lib/utils';

/**
 * Progressive image component with responsive srcSet support, async decoding,
 * lazy loading by default, and a subtle skeleton placeholder while loading.
 */
export const OptimizedImage = ({
  src,
  thumbSrc,
  alt,
  className = '',
  wrapperClassName = '',
  sizes = '(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 420px',
  priority = false,
  onClick,
}) => {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  const srcSet = thumbSrc && thumbSrc !== src ? `${thumbSrc} 640w, ${src} 1400w` : undefined;

  return (
    <div
      onClick={onClick}
      className={cn(
        'relative overflow-hidden bg-ink',
        onClick && 'cursor-zoom-in',
        wrapperClassName
      )}
    >
      {!loaded && !failed && (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-br from-white/[0.04] via-white/[0.08] to-white/[0.03] animate-pulse"
        />
      )}

      {failed ? (
        <div className="w-full h-full min-h-[160px] flex items-center justify-center text-white/30 text-xs font-mono uppercase tracking-widest p-4 text-center">
          Image unavailable
        </div>
      ) : (
        <img
          src={src}
          srcSet={srcSet}
          sizes={srcSet ? sizes : undefined}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          fetchPriority={priority ? 'high' : 'auto'}
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={cn(
            'w-full h-full object-cover transition-opacity duration-300',
            loaded ? 'opacity-100' : 'opacity-0',
            className
          )}
        />
      )}
    </div>
  );
};
