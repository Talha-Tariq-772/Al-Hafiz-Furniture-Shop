import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { useIsMobile } from '../hooks/useIsMobile';

export default function Reveal({
  children,
  delay = 0,
  duration = 0.65,
  className = '',
  once = true,
  threshold = 0.12,
  direction = 'up',
}) {
  const [ref, inView] = useInView({ triggerOnce: once, threshold });
  const reduced = usePrefersReducedMotion();
  const isMobile = useIsMobile();

  // Shorter travel distance on mobile for snappier reveals
  const distance = isMobile ? 20 : 36;

  const dirVariants = {
    hidden: reduced
      ? { opacity: 1 }
      : {
          opacity: 0,
          y: direction === 'up' ? distance : direction === 'down' ? -distance : 0,
          x: direction === 'left' ? distance : direction === 'right' ? -distance : 0,
        },
    visible: { opacity: 1, y: 0, x: 0 },
  };

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      variants={dirVariants}
      transition={reduced ? { duration: 0 } : { duration, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
