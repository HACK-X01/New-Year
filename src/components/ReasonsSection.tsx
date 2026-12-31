import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { universeConfig } from '../config/universeConfig';

export function ReasonsSection() {
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});

  const toggle = (id: string) => {
    setRevealed((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="reasons"
      style={{
        position: 'relative',
        zIndex: 2,
        maxWidth: '1080px',
        margin: '0 auto',
        padding: '6rem 1.25rem',
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.8 }}
        style={{ textAlign: 'center', marginBottom: '3.5rem' }}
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
          Twelve Little Truths
        </p>
        <h2
          className="font-serif glow-gold"
          style={{
            fontSize: 'clamp(2rem, 5.2vw, 3.2rem)',
            fontWeight: 400,
            color: 'var(--ivory)',
          }}
        >
          A Few Reasons Why You&apos;re My Favourite Person
        </h2>
        <p style={{ marginTop: '0.75rem', fontSize: '0.88rem', color: 'var(--ivory-subtle)' }}>
          Tap any card to reveal what I love about you.
        </p>
        <div className="gold-divider" style={{ marginTop: '1.25rem' }} />
      </motion.div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '1.15rem',
        }}
      >
        {universeConfig.reasons.map((reason, idx) => {
          const isOpen = Boolean(revealed[reason.id]);
          return (
            <motion.button
              key={reason.id}
              type="button"
              onClick={() => toggle(reason.id)}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: idx * 0.03 }}
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.98 }}
              className="glass-card"
              aria-expanded={isOpen}
              style={{
                borderRadius: '14px',
                padding: '1.5rem 1.25rem',
                minHeight: '148px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center',
                gap: '0.6rem',
                cursor: 'pointer',
                color: 'var(--ivory)',
                borderColor: isOpen
                  ? 'rgba(232, 201, 138, 0.48)'
                  : 'rgba(232, 201, 138, 0.18)',
              }}
            >
              <span
                style={{
                  fontSize: '0.65rem',
                  letterSpacing: '0.2em',
                  color: 'var(--gold)',
                  opacity: 0.85,
                }}
              >
                {reason.number}
              </span>

              {isOpen ? (
                <motion.p
                  key="msg"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="font-serif"
                  style={{
                    fontSize: '1.15rem',
                    fontStyle: 'italic',
                    lineHeight: 1.45,
                    color: 'var(--ivory)',
                  }}
                >
                  {reason.message}
                </motion.p>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.45rem' }}>
                  <Sparkles size={16} color="#E8C98A" style={{ opacity: 0.75 }} />
                  <span
                    className="font-serif"
                    style={{ fontSize: '1.28rem', color: 'var(--ivory)' }}
                  >
                    {reason.title}
                  </span>
                  <span style={{ fontSize: '0.68rem', color: 'var(--ivory-subtle)' }}>
                    Tap to reveal
                  </span>
                </div>
              )}
            </motion.button>
          );
        })}
      </div>
    </section>
  );
}
