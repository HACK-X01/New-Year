import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { CelestialCanvas } from './CelestialCanvas';

interface MidnightTransitionProps {
  onComplete: () => void;
}

export function MidnightTransition({ onComplete }: MidnightTransitionProps) {
  useEffect(() => {
    const timer = window.setTimeout(onComplete, 4200);
    return () => window.clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.9 }}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 60,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'radial-gradient(circle at center, rgba(74, 16, 37, 0.55) 0%, #09070D 70%)',
        textAlign: 'center',
        padding: '2rem',
      }}
    >
      <CelestialCanvas fireworks petals={false} />

      <motion.div
        initial={{ scale: 0.82, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        style={{ position: 'relative', zIndex: 2 }}
      >
        {/* Glowing midnight clock ring */}
        <motion.div
          animate={{ boxShadow: ['0 0 20px rgba(232,201,138,0.2)', '0 0 65px rgba(232,201,138,0.55)', '0 0 28px rgba(232,201,138,0.3)'] }}
          transition={{ duration: 2.2, repeat: Infinity }}
          style={{
            width: '132px',
            height: '132px',
            margin: '0 auto 2rem',
            borderRadius: '50%',
            border: '1.5px solid rgba(232, 201, 138, 0.7)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'rgba(9, 7, 13, 0.6)',
          }}
        >
          <span
            className="font-serif glow-gold"
            style={{ fontSize: '2.1rem', color: 'var(--gold)', letterSpacing: '0.06em' }}
          >
            12:00
          </span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.9 }}
          className="font-serif"
          style={{
            fontSize: 'clamp(1.6rem, 5vw, 2.5rem)',
            fontStyle: 'italic',
            color: 'var(--ivory)',
          }}
        >
          Welcome to 2027, my love...
        </motion.p>
      </motion.div>
    </motion.div>
  );
}
