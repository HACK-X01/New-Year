import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Music, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { universeConfig } from '../config/universeConfig';

export function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  // Attempt immediate autoplay and fall back to first user tap anywhere on the page
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !universeConfig.music.audioSrc) return;

    const tryPlay = () => {
      audio
        .play()
        .then(() => {
          setIsPlaying(true);
          cleanup();
        })
        .catch(() => {
          // Blocked by browser until user interacts
        });
    };

    const cleanup = () => {
      window.removeEventListener('pointerdown', tryPlay);
      window.removeEventListener('keydown', tryPlay);
      window.removeEventListener('touchstart', tryPlay);
    };

    tryPlay();
    window.addEventListener('pointerdown', tryPlay, { passive: true });
    window.addEventListener('touchstart', tryPlay, { passive: true });
    window.addEventListener('keydown', tryPlay, { passive: true });

    return cleanup;
  }, []);

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      try {
        await audio.play();
        setIsPlaying(true);
      } catch {
        // Ignore
      }
    }
  };

  const toggleMute = () => {
    const audio = audioRef.current;
    if (audio) audio.muted = !isMuted;
    setIsMuted((m) => !m);
  };

  return (
    <div
      style={{
        position: 'fixed',
        right: '1rem',
        bottom: '1rem',
        zIndex: 50,
      }}
    >
      <audio ref={audioRef} src={universeConfig.music.audioSrc} loop preload="auto" />

      <div
        className="glass-card"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.65rem',
          borderRadius: '999px',
          padding: '0.45rem 0.75rem 0.45rem 0.5rem',
        }}
      >
        <motion.div
          animate={isPlaying ? { rotate: 360 } : { rotate: 0 }}
          transition={isPlaying ? { duration: 6, repeat: Infinity, ease: 'linear' } : { duration: 0.3 }}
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

        <div style={{ lineHeight: 1.2, paddingRight: '0.2rem' }}>
          <div style={{ fontSize: '0.72rem', color: 'var(--ivory)', fontWeight: 500 }}>
            {universeConfig.music.trackTitle}
          </div>
          <div style={{ fontSize: '0.62rem', color: 'var(--gold)', opacity: 0.85 }}>
            {universeConfig.music.artist}
          </div>
        </div>

        <button
          type="button"
          onClick={togglePlay}
          aria-label={isPlaying ? 'Pause music' : universeConfig.music.buttonLabel}
          style={{
            width: '32px',
            height: '32px',
            borderRadius: '50%',
            border: '1px solid rgba(232, 201, 138, 0.45)',
            background: 'rgba(232, 201, 138, 0.16)',
            color: 'var(--gold)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
          }}
        >
          {isPlaying ? <Pause size={14} /> : <Play size={14} />}
        </button>

        <button
          type="button"
          onClick={toggleMute}
          aria-label={isMuted ? 'Unmute music' : 'Mute music'}
          style={{
            width: '28px',
            height: '28px',
            borderRadius: '50%',
            border: 'none',
            background: 'transparent',
            color: 'var(--ivory-muted)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
          }}
        >
          {isMuted ? <VolumeX size={14} /> : <Volume2 size={14} />}
        </button>
      </div>
    </div>
  );
}
