import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { universeConfig } from '../config/universeConfig';
import { CelestialCanvas } from './CelestialCanvas';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

interface CountdownScreenProps {
  timeLeft: TimeLeft;
}

const pad = (n: number) => String(Math.max(0, n)).padStart(2, '0');

export function CountdownScreen({ timeLeft }: CountdownScreenProps) {
  const units = [
    { label: 'DAYS', value: pad(timeLeft.days) },
    { label: 'HOURS', value: pad(timeLeft.hours) },
    { label: 'MINUTES', value: pad(timeLeft.minutes) },
    { label: 'SECONDS', value: pad(timeLeft.seconds) },
  ];

  return (
    <section
      className="cosmic-bg"
      style={{
        position: 'relative',
        minHeight: '100svh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2.5rem 1.25rem',
        textAlign: 'center',
        overflow: 'hidden',
      }}
    >
      <CelestialCanvas petals />

      {/* Subtle Moonlight Halo */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '8%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: 'min(420px, 85vw)',
          height: 'min(420px, 85vw)',
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(255, 244, 232, 0.12) 0%, rgba(232, 201, 138, 0.05) 38%, transparent 72%)',
          pointerEvents: 'none',
          zIndex: 1,
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        style={{ position: 'relative', zIndex: 2, maxWidth: '720px', width: '100%' }}
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.9 }}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.4rem 1rem',
            borderRadius: '999px',
            border: '1px solid rgba(232, 201, 138, 0.28)',
            background: 'rgba(9, 7, 13, 0.45)',
            color: 'var(--gold)',
            fontSize: '0.72rem',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            marginBottom: '2rem',
          }}
        >
          <Sparkles size={12} />
          <span>New Year&apos;s Eve • IST</span>
        </motion.div>

        <h1
          className="font-serif glow-gold"
          style={{
            fontSize: 'clamp(2.5rem, 8vw, 4.8rem)',
            fontWeight: 400,
            fontStyle: 'italic',
            lineHeight: 1.08,
            color: 'var(--ivory)',
            marginBottom: '1rem',
          }}
        >
          {universeConfig.countdown.eyebrow}
        </h1>

        <p
          style={{
            fontSize: 'clamp(1rem, 2.6vw, 1.18rem)',
            color: 'var(--ivory-muted)',
            maxWidth: '520px',
            margin: '0 auto 0.75rem',
            fontWeight: 300,
          }}
        >
          {universeConfig.countdown.subtitle}
        </p>

        <p
          className="font-serif"
          style={{
            fontSize: 'clamp(1.15rem, 3vw, 1.45rem)',
            color: 'var(--gold)',
            fontStyle: 'italic',
            maxWidth: '560px',
            margin: '0 auto 2.75rem',
            opacity: 0.92,
          }}
        >
          &ldquo;{universeConfig.countdown.quote}&rdquo;
        </p>

        {/* Live Countdown */}
        <div
          role="timer"
          aria-live="polite"
          aria-label="Countdown to January 1, 2027 midnight IST"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
            gap: 'clamp(0.55rem, 2vw, 1rem)',
            maxWidth: '580px',
            margin: '0 auto 2.75rem',
          }}
        >
          {units.map((unit) => (
            <div
              key={unit.label}
              className="glass-card"
              style={{
                borderRadius: '14px',
                padding: 'clamp(0.9rem, 2.8vw, 1.4rem) 0.5rem',
              }}
            >
              <div
                className="font-serif glow-gold"
                style={{
                  fontSize: 'clamp(1.9rem, 6vw, 3.2rem)',
                  fontWeight: 500,
                  lineHeight: 1,
                  color: 'var(--ivory)',
                  fontVariantNumeric: 'tabular-nums',
                }}
              >
                {unit.value}
              </div>
              <div
                style={{
                  marginTop: '0.45rem',
                  fontSize: 'clamp(0.58rem, 1.8vw, 0.7rem)',
                  letterSpacing: '0.2em',
                  color: 'var(--gold)',
                  opacity: 0.85,
                }}
              >
                {unit.label}
              </div>
            </div>
          ))}
        </div>

        <div className="gold-divider" style={{ marginBottom: '1.5rem' }} />

        <p
          style={{
            fontSize: '0.88rem',
            letterSpacing: '0.06em',
            color: 'var(--ivory-subtle)',
            fontStyle: 'italic',
          }}
        >
          {universeConfig.countdown.waitingNote}
        </p>
      </motion.div>
    </section>
  );
}
