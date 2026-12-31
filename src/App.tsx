import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { ChevronDown, Sparkles } from 'lucide-react';
import { universeConfig } from './config/universeConfig';
import { CelestialCanvas } from './components/CelestialCanvas';
import { CountdownScreen } from './components/CountdownScreen';
import { MidnightTransition } from './components/MidnightTransition';
import { PhotoGallery } from './components/PhotoGallery';
import { StoryTimeline } from './components/StoryTimeline';
import { LoveLetter } from './components/LoveLetter';
import { ReasonsSection } from './components/ReasonsSection';
import { WishesSection } from './components/WishesSection';
import { FinalSurprise } from './components/FinalSurprise';
import { MusicPlayer } from './components/MusicPlayer';
import { AdminPortal, SITE_UNLOCK_KEY } from './components/AdminPortal';

function getTimeLeft(targetMs: number) {
  const diff = Math.max(0, targetMs - Date.now());
  return {
    total: diff,
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export function App() {
  const targetMs = useMemo(() => new Date(universeConfig.targetIsoIST).getTime(), []);
  const [replies, setReplies] = useState<Record<string, string>>({});

  const isAdmin = useMemo(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get('admin') === 'true';
  }, []);

  // Dev-only preview override (never exposed to normal production visitors)
  const devPreview = useMemo(() => {
    if (!import.meta.env.DEV) return null;
    const params = new URLSearchParams(window.location.search);
    return params.get('preview'); // 'unlocked' | 'midnight'
  }, []);

  const [timeLeft, setTimeLeft] = useState(() => getTimeLeft(targetMs));
  const [stage, setStage] = useState<'countdown' | 'transition' | 'revealed'>(() => {
    try {
      if (window.localStorage.getItem(SITE_UNLOCK_KEY) === 'true') return 'revealed';
    } catch {
      // Ignore storage error
    }
    if (devPreview === 'unlocked') return 'revealed';
    if (devPreview === 'midnight') return 'transition';
    return Date.now() >= targetMs ? 'revealed' : 'countdown';
  });

  useEffect(() => {
    if (stage !== 'countdown') return;

    const interval = window.setInterval(() => {
      const next = getTimeLeft(targetMs);
      setTimeLeft(next);
      if (next.total <= 0) {
        window.clearInterval(interval);
        setStage('transition');
      }
    }, 1000);

    return () => window.clearInterval(interval);
  }, [stage, targetMs]);

  if (isAdmin) {
    return <AdminPortal />;
  }

  return (
    <MotionConfig reducedMotion="user">
      <div style={{ minHeight: '100svh', position: 'relative' }}>
        <AnimatePresence mode="wait">
          {stage === 'countdown' && (
            <motion.div
              key="countdown"
              exit={{ opacity: 0 }}
              transition={{ duration: 0.9 }}
            >
              <CountdownScreen timeLeft={timeLeft} />
            </motion.div>
          )}

          {stage === 'transition' && (
            <MidnightTransition
              key="transition"
              onComplete={() => setStage('revealed')}
            />
          )}

          {stage === 'revealed' && (
            <motion.main
              key="revealed"
              className="cosmic-bg"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.1 }}
              style={{ position: 'relative', minHeight: '100svh' }}
            >
              <CelestialCanvas fireworks petals />

              {/* Grand Hero Reveal */}
              <section
                style={{
                  position: 'relative',
                  zIndex: 2,
                  minHeight: '100svh',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  textAlign: 'center',
                  padding: '3rem 1.25rem',
                }}
              >
                <motion.div
                  initial={{ opacity: 0, y: 26 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
                  style={{ maxWidth: '820px' }}
                >
                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      padding: '0.4rem 1rem',
                      borderRadius: '999px',
                      border: '1px solid rgba(232, 201, 138, 0.32)',
                      background: 'rgba(9, 7, 13, 0.45)',
                      color: 'var(--gold)',
                      fontSize: '0.72rem',
                      letterSpacing: '0.22em',
                      textTransform: 'uppercase',
                      marginBottom: '2rem',
                    }}
                  >
                    <Sparkles size={12} />
                    <span>January 1, 2027</span>
                  </div>

                  <h1
                    className="font-serif glow-gold"
                    style={{
                      fontSize: 'clamp(2.5rem, 8vw, 5.2rem)',
                      fontWeight: 400,
                      lineHeight: 1.08,
                      color: 'var(--ivory)',
                      marginBottom: '1.15rem',
                    }}
                  >
                    {universeConfig.reveal.headline}
                  </h1>

                  <p
                    className="font-serif"
                    style={{
                      fontSize: 'clamp(1.4rem, 3.8vw, 2.1rem)',
                      fontStyle: 'italic',
                      color: 'var(--gold)',
                      marginBottom: '1.1rem',
                    }}
                  >
                    {universeConfig.reveal.subheadline}
                  </p>

                  <p
                    style={{
                      fontSize: 'clamp(1rem, 2.6vw, 1.16rem)',
                      color: 'var(--ivory-muted)',
                      maxWidth: '580px',
                      margin: '0 auto 3rem',
                      fontWeight: 300,
                    }}
                  >
                    {universeConfig.reveal.line}
                  </p>

                  <motion.a
                    href="#gallery"
                    animate={{ y: [0, 6, 0] }}
                    transition={{ duration: 2.2, repeat: Infinity }}
                    style={{
                      display: 'inline-flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: '0.35rem',
                      color: 'var(--gold)',
                      textDecoration: 'none',
                      fontSize: '0.72rem',
                      letterSpacing: '0.22em',
                      textTransform: 'uppercase',
                      opacity: 0.88,
                    }}
                  >
                    <span>Begin our journey</span>
                    <ChevronDown size={18} />
                  </motion.a>
                </motion.div>
              </section>

              <PhotoGallery />
              <StoryTimeline
                replies={replies}
                onReplyChange={(id, value) =>
                  setReplies((prev) => ({ ...prev, [id]: value }))
                }
              />
              <LoveLetter />
              <ReasonsSection />
              <WishesSection />
              <FinalSurprise replies={replies} />
              <MusicPlayer />
            </motion.main>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}

export default App;
