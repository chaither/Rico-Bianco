import { useEffect, useState } from 'react';
import { useReducedMotion } from 'motion/react';

/**
 * Returns whether rich multi-layer parallax transforms should run.
 * Automatically simplifies on narrow mobile viewports or when the user
 * requests reduced motion.
 */
export function useParallaxSafe() {
  const prefersReduced = useReducedMotion();
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 768px)').matches : false,
  );

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  return {
    prefersReduced: Boolean(prefersReduced),
    enableParallax: !prefersReduced && isDesktop,
  };
}
