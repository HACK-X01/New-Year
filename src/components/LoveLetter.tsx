import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Mail } from 'lucide-react';
import { universeConfig } from '../config/universeConfig';

export function LoveLetter() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section
      id="letter"
      style={{
        position: 'relative',
        zIndex: 2,
        maxWidth: '760px',
        margin: '0 auto',
        padding: '6rem 1.25rem',
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.8 }}
        style={{ textAlign: 'center', marginBottom: '3.25rem' }}
      >
        <p
          style={{
            fontSize: '0.72rem',
            letterSpacing: '0.24em',
            textTransform: 'uppercase',
            color: 'var(--gold)',
            marginBottom: '0.75rem',
          }}
        >
          From My Heart
        </p>
        <h2
          className="font-serif glow-gold"
          style={{
            fontSize: 'clamp(2rem, 5vw, 3.1rem)',
            fontWeight: 400,
            color: 'var(--ivory)',
          }}
        >
          {universeConfig.loveLetter.heading}
        </h2>
        <div className="gold-divider" style={{ marginTop: '1.25rem' }} />
      </motion.div>

      <AnimatePresence mode="wait">
        {!isOpen ? (
          <motion.button
            key="envelope"
            type="button"
            onClick={() => setIsOpen(true)}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.94 }}
            whileHover={{ y: -6, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.45 }}
            style={{
              width: '100%',
              maxWidth: '460px',
              margin: '0 auto',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '1.1rem',
              padding: '3.5rem 2rem',
              borderRadius: '18px',
              border: '1px solid rgba(232, 201, 138, 0.35)',
              background:
                'linear-gradient(155deg, rgba(120, 31, 58, 0.42), rgba(20, 12, 22, 0.88))',
              boxShadow: '0 25px 70px rgba(0, 0, 0, 0.55)',
              cursor: 'pointer',
              color: 'var(--ivory)',
            }}
          >
            <div
              style={{
                width: '68px',
                height: '68px',
                borderRadius: '50%',
                background: 'rgba(232, 201, 138, 0.14)',
                border: '1px solid rgba(232, 201, 138, 0.5)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--gold)',
              }}
            >
              <Mail size={28} />
            </div>
            <span
              className="font-serif"
              style={{ fontSize: '1.45rem', fontStyle: 'italic', color: 'var(--ivory)' }}
            >
              A letter for you
            </span>
            <span
              style={{
                fontSize: '0.75rem',
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: 'var(--gold)',
                opacity: 0.88,
              }}
            >
              {universeConfig.loveLetter.envelopeHint}
            </span>
          </motion.button>
        ) : (
          <motion.div
            key="letter"
            initial={{ opacity: 0, y: 40, rotateX: 12 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="letter-paper"
            style={{
              borderRadius: '10px',
              padding: 'clamp(2rem, 5vw, 3.5rem) clamp(1.5rem, 5vw, 3.25rem)',
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'center',
                marginBottom: '1.5rem',
                color: '#781F3A',
              }}
            >
              <Heart size={20} fill="#781F3A" />
            </div>

            <div
              className="font-hand"
              style={{
                fontSize: 'clamp(1.38rem, 3.2vw, 1.68rem)',
                lineHeight: 1.55,
                display: 'flex',
                flexDirection: 'column',
                gap: '1.05rem',
              }}
            >
              {universeConfig.loveLetter.paragraphs.map((line, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + i * 0.05, duration: 0.5 }}
                >
                  {line}
                </motion.p>
              ))}
            </div>

            <div style={{ textAlign: 'center', marginTop: '2.25rem' }}>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                style={{
                  background: 'transparent',
                  border: '1px solid rgba(120, 31, 58, 0.35)',
                  color: '#781F3A',
                  padding: '0.5rem 1.25rem',
                  borderRadius: '999px',
                  fontSize: '0.75rem',
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  cursor: 'pointer',
                }}
              >
                Fold Letter
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
