import { motion } from 'motion/react';

export const BOUTIQUE_EASE = [0.16, 1, 0.3, 1];
export const BOUTIQUE_DURATION = 0.55;
export const BOUTIQUE_CARD_DURATION = 0.48;
export const BOUTIQUE_VIEWPORT = { once: true, amount: 0.08 };

export function RevealBlock({ children, className = '', delay = 0, y = 22 }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={BOUTIQUE_VIEWPORT}
      transition={{ duration: BOUTIQUE_DURATION, delay, ease: BOUTIQUE_EASE }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerGrid({ children, className = '' }) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.05 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.055,
          },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className = '' }) {
  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, y: 18 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: BOUTIQUE_CARD_DURATION, ease: BOUTIQUE_EASE },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

export function RevealRowItem({ children, index = 0, columns = 4, className = '' }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{
        duration: BOUTIQUE_CARD_DURATION,
        delay: (index % columns) * 0.055,
        ease: BOUTIQUE_EASE,
      }}
    >
      {children}
    </motion.div>
  );
}

export function CurtainImage({ children, className = '', delay = 0 }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0.2, clipPath: 'inset(6% 0% 0% 0%)' }}
      whileInView={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
      viewport={BOUTIQUE_VIEWPORT}
      transition={{ duration: 0.62, delay, ease: BOUTIQUE_EASE }}
    >
      {children}
    </motion.div>
  );
}
