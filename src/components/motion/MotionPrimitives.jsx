import { motion } from 'framer-motion';
import { EASE_ARCHITECTURAL, VIEWPORT_ONCE } from './motionConfig';

/**
 * Editorial reveal with subtle vertical travel and architectural easing.
 */
export function Reveal({
  children,
  className = '',
  delay = 0,
  duration = 0.65,
  y = 18,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration, delay, ease: EASE_ARCHITECTURAL }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Masked text reveal for headlines and editorial statements.
 */
export function LineMask({
  children,
  className = '',
  delay = 0,
  duration = 0.72,
}) {
  return (
    <motion.span
      className={`block overflow-hidden ${className}`}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
    >
      <motion.span
        className="block"
        variants={{
          hidden: { y: '105%', opacity: 0.2 },
          visible: {
            y: '0%',
            opacity: 1,
            transition: { duration, delay, ease: EASE_ARCHITECTURAL },
          },
        }}
      >
        {children}
      </motion.span>
    </motion.span>
  );
}

/**
 * Draws a structural 1px rule across the container width.
 */
export function HairlineExpand({
  className = '',
  dark = false,
  delay = 0,
}) {
  return (
    <motion.div
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 0.75, delay, ease: EASE_ARCHITECTURAL }}
      style={{ transformOrigin: 'left center' }}
      className={`h-px w-full ${
        dark ? 'bg-[var(--color-rule-dark)]' : 'bg-[var(--color-rule-light)]'
      } ${className}`}
    />
  );
}

/**
 * Coordinated container for sequential editorial rows or grid items.
 */
export function StaggerGroup({ children, className = '', stagger = 0.065 }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: stagger,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className = '', y = 14 }) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.55, ease: EASE_ARCHITECTURAL },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
