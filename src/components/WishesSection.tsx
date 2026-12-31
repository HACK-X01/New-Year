import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { universeConfig } from '../config/universeConfig';

export function WishesSection() {
  return (
    <section
      id="wishes"
      style={{
        position: 'relative',
        zIndex: 2,
        maxWidth: '960px',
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
          Looking Ahead
        </p>
        <h2
          className="font-serif glow-gold"
          style={{
            fontSize: 'clamp(2rem, 5.2vw, 3.2rem)',
            fontWeight: 400,
            color: 'var(--ivory)',
          }}
        >
          My Wishes For You In 2027
        </h2>
        <div className="gold-divider" style={{ marginTop: '1.25rem' }} />
      </motion.div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '1.25rem',
        }}
      >
        {universeConfig.wishes.map((wish, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: idx * 0.06 }}
            className="glass-card"
            style={{
              borderRadius: '16px',
              padding: '1.75rem 1.5rem',
              display: 'flex',
              alignItems: 'flex-start',
              gap: '0.9rem',
            }}
          >
            <Star
              size={16}
              color="#E8C98A"
              style={{ flexShrink: 0, marginTop: '0.35rem', opacity: 0.85 }}
            />
            <p
              className="font-serif"
              style={{
                fontSize: '1.24rem',
                lineHeight: 1.48,
                color: 'var(--ivory)',
              }}
            >
              {wish}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
