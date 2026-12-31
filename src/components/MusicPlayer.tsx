import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Music, Play } from 'lucide-react';
import { universeConfig } from '../config/universeConfig';

export function MusicPlayer() {
  const [isOpen, setIsOpen] = useState(false);
  const videoId = universeConfig.music.youtubeVideoId;

  return (
    <div
      style={{
        position: 'fixed',
        right: '1rem',
        bottom: '1rem',
        zIndex: 50,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-end',
        gap: '0.6rem',
      }}
    >
      <AnimatePresence>
        {isOpen && videoId && (
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.94 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="glass-card"
            style={{
              width: 'min(320px, calc(100vw - 2rem))',
              borderRadius: '16px',
              overflow: 'hidden',
              borderColor: 'rgba(232, 201, 138, 0.35)',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0.5rem 0.75rem',
                borderBottom: '1px solid rgba(232, 201, 138, 0.16)',
                fontSize: '0.72rem',
                color: 'var(--gold)',
              }}
            >
              <span>
                {universeConfig.music.trackTitle} — {universeConfig.music.artist}
              </span>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Minimize music player"
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: 'var(--ivory-muted)',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                }}
              >
                <ChevronDown size={16} />
              </button>
            </div>
            <div style={{ position: 'relative', width: '100%', aspectRatio: '16 / 9', background: '#000' }}>
              <iframe
                title={`${universeConfig.music.trackTitle} — ${universeConfig.music.artist}`}
                src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  border: 'none',
                }}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setIsOpen((v) => !v)}
        className="glass-card"
        aria-label={isOpen ? 'Close music player' : universeConfig.music.buttonLabel}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.65rem',
          borderRadius: '999px',
          padding: '0.5rem 0.9rem 0.5rem 0.5rem',
          cursor: 'pointer',
          color: 'var(--ivory)',
        }}
      >
        <motion.div
          animate={isOpen ? { rotate: 360 } : { rotate: 0 }}
          transition={isOpen ? { duration: 6, repeat: Infinity, ease: 'linear' } : { duration: 0.3 }}
          style={{
            width: '32px',
            height: '32px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, #E8C98A 0 18%, #261019 20% 70%, #09070D 72%)',
            border: '1px solid rgba(232, 201, 138, 0.45)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          <Music size={11} color="#09070D" />
        </motion.div>

        <div style={{ lineHeight: 1.2, textAlign: 'left', paddingRight: '0.2rem' }}>
          <div style={{ fontSize: '0.72rem', color: 'var(--ivory)', fontWeight: 500 }}>
            {universeConfig.music.trackTitle}
          </div>
          <div style={{ fontSize: '0.62rem', color: 'var(--gold)', opacity: 0.85 }}>
            {isOpen ? 'Playing on YouTube' : 'Play our song ❤️'}
          </div>
        </div>

        <span
          style={{
            width: '26px',
            height: '26px',
            borderRadius: '50%',
            border: '1px solid rgba(232, 201, 138, 0.45)',
            background: 'rgba(232, 201, 138, 0.16)',
            color: 'var(--gold)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {isOpen ? <ChevronDown size={13} /> : <Play size={12} />}
        </span>
      </button>
    </div>
  );
}
