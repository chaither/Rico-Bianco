import { useRef, useState, type ReactNode } from 'react';
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'motion/react';
import { useParallaxSafe } from '../hooks/useParallaxSafe';

export const PARALLAX_SPRING = {
  stiffness: 120,
  damping: 26,
  mass: 0.45,
} as const;

export const EDITORIAL_EASE = [0.16, 1, 0.3, 1] as const;

/**
 * Wraps a section's scrollYProgress in a smooth spring so wheel-stepped
 * scrolling translates into fluid, cinematic parallax motion.
 */
export function useSmoothScrollProgress(
  target: React.RefObject<HTMLElement | null>,
  offset: NonNullable<Parameters<typeof useScroll>[0]>['offset'] = [
    'start end',
    'end start',
  ],
): MotionValue<number> {
  const { scrollYProgress } = useScroll({ target, offset });
  return useSpring(scrollYProgress, PARALLAX_SPRING);
}

interface ParallaxImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  /** Vertical travel in % from start to end of viewport traversal. Default: 10 */
  speed?: number;
  /** Slight scale range to prevent edge gaps during vertical travel. */
  scaleRange?: [number, number];
  /** Optional horizontal drift in % */
  horizontalDrift?: number;
  fallback?: ReactNode;
  ariaHidden?: boolean;
}

/**
 * Self-contained parallax image frame with automatic overflow clipping,
 * spring-smoothed scroll motion, reduced-motion safety, and graceful fallback.
 */
export function ParallaxImage({
  src,
  alt,
  className = '',
  imgClassName = 'h-full w-full object-cover',
  speed = 10,
  scaleRange = [1.12, 1.04],
  horizontalDrift = 0,
  fallback,
  ariaHidden = false,
}: ParallaxImageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hasError, setHasError] = useState(false);
  const { enableParallax } = useParallaxSafe();

  const smoothProgress = useSmoothScrollProgress(containerRef);
  const y = useTransform(smoothProgress, [0, 1], [`-${speed}%`, `${speed}%`]);
  const x = useTransform(
    smoothProgress,
    [0, 1],
    [`${-horizontalDrift}%`, `${horizontalDrift}%`],
  );
  const scale = useTransform(smoothProgress, [0, 0.5, 1], [
    scaleRange[0],
    scaleRange[1],
    scaleRange[0],
  ]);

  return (
    <div ref={containerRef} className={`relative overflow-hidden ${className}`}>
      <motion.div
        style={
          enableParallax
            ? { y, x: horizontalDrift ? x : undefined, scale }
            : undefined
        }
        className="h-full w-full will-change-transform"
      >
        {!hasError ? (
          <img
            src={src}
            alt={alt}
            aria-hidden={ariaHidden || undefined}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            onError={() => setHasError(true)}
            className={imgClassName}
          />
        ) : (
          fallback ?? <div className="h-full w-full bg-charcoal" />
        )}
      </motion.div>
    </div>
  );
}

interface ParallaxFloatProps {
  children: ReactNode;
  /** Pixel offset from start to end of scroll traversal. Positive drifts down, negative drifts up. */
  offset?: number;
  className?: string;
}

/**
 * Applies smooth differential vertical scroll drift to cards, columns, or decorative elements.
 */
export function ParallaxFloat({
  children,
  offset = 32,
  className = '',
}: ParallaxFloatProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { enableParallax } = useParallaxSafe();
  const smoothProgress = useSmoothScrollProgress(ref);
  const y = useTransform(smoothProgress, [0, 1], [offset, -offset]);

  return (
    <div ref={ref} className={className}>
      <motion.div
        style={enableParallax ? { y } : undefined}
        className="h-full will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}

interface ParallaxWatermarkProps {
  text: string;
  className?: string;
  direction?: 'left' | 'right';
  distance?: number;
}

/**
 * Oversized low-opacity architectural watermark that drifts horizontally
 * across the background plane as the user scrolls past.
 */
export function ParallaxWatermark({
  text,
  className = '',
  direction = 'left',
  distance = 90,
}: ParallaxWatermarkProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { enableParallax } = useParallaxSafe();
  const smoothProgress = useSmoothScrollProgress(ref);
  const x = useTransform(
    smoothProgress,
    [0, 1],
    direction === 'left' ? [distance, -distance] : [-distance, distance],
  );

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`pointer-events-none select-none overflow-hidden ${className}`}
    >
      <motion.span
        style={enableParallax ? { x } : undefined}
        className="font-display block whitespace-nowrap font-bold uppercase leading-none tracking-tight will-change-transform"
      >
        {text}
      </motion.span>
    </div>
  );
}
