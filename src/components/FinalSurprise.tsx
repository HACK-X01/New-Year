import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, CheckCircle2, Heart, Send, Sparkles, X } from 'lucide-react';
import { universeConfig } from '../config/universeConfig';
import { SUBMISSIONS_KEY, type SavedSubmission } from './AdminPortal';

interface FinalSurpriseProps {
  replies: Record<string, string>;
}

export function FinalSurprise({ replies }: FinalSurpriseProps) {
  const [showSecret, setShowSecret] = useState(false);
  const [showLovePopup, setShowLovePopup] = useState(false);
  const [messageForHimanshu, setMessageForHimanshu] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const missingChapters = universeConfig.timeline.filter(
    (ch) => !(replies[ch.id] || '').trim()
  );
  const isMessageFilled = messageForHimanshu.trim().length > 0;
  const allValid = missingChapters.length === 0 && isMessageFilled;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!allValid) return;

    const submission: SavedSubmission = {
      id: `${Date.now()}`,
      submittedAt: new Date().toISOString(),
      replies: { ...replies },
      messageForHimanshu: messageForHimanshu.trim(),
    };

    try {
      const existingRaw = window.localStorage.getItem(SUBMISSIONS_KEY);
      const existing = existingRaw ? (JSON.parse(existingRaw) as SavedSubmission[]) : [];
      window.localStorage.setItem(SUBMISSIONS_KEY, JSON.stringify([submission, ...existing]));
    } catch {
      // Ignore storage error
    }

    setSubmitted(true);
    setShowLovePopup(true);
  };

  return (
    <section
      id="finale"
      style={{
        position: 'relative',
        zIndex: 2,
        maxWidth: '820px',
        margin: '0 auto',
        padding: '6.5rem 1.25rem 8rem',
        textAlign: 'center',
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.9 }}
      >
        <h2
          className="font-serif glow-gold"
          style={{
            fontSize: 'clamp(2.4rem, 6.5vw, 4rem)',
            fontWeight: 400,
            fontStyle: 'italic',
            color: 'var(--ivory)',
            marginBottom: '1.5rem',
          }}
        >
          {universeConfig.finale.eyebrow}
        </h2>

        <p
          style={{
            fontSize: 'clamp(1.02rem, 2.5vw, 1.2rem)',
            color: 'var(--ivory-muted)',
            maxWidth: '580px',
            margin: '0 auto 1rem',
            fontWeight: 300,
          }}
        >
          {universeConfig.finale.lead}
        </p>

        <p
          className="font-serif glow-gold"
          style={{
            fontSize: 'clamp(2rem, 5.5vw, 3rem)',
            color: 'var(--gold)',
            marginBottom: '1.25rem',
          }}
        >
          {universeConfig.finale.highlight}
        </p>

        <p
          className="font-serif"
          style={{
            fontSize: 'clamp(1.35rem, 3.4vw, 1.9rem)',
            color: 'var(--ivory)',
            marginBottom: '3rem',
          }}
        >
          {universeConfig.finale.wish}
        </p>

        {/* Cinematic Best Photograph Frame */}
        <div
          className="glass-card"
          style={{
            maxWidth: '400px',
            margin: '0 auto 3rem',
            padding: '12px',
            borderRadius: '14px',
          }}
        >
          <div
            style={{
              width: '100%',
              aspectRatio: '4 / 5',
              borderRadius: '10px',
              overflow: 'hidden',
              background:
                'linear-gradient(145deg, #1b1018 0%, #3a1223 55%, #160c14 100%)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.75rem',
            }}
          >
            {universeConfig.finalePhoto.src ? (
              <img
                src={universeConfig.finalePhoto.src}
                alt={universeConfig.finalePhoto.alt}
                loading="lazy"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  objectPosition: 'center 25%',
                  display: 'block',
                }}
              />
            ) : (
              <>
                <Camera size={32} color="#E8C98A" style={{ opacity: 0.78 }} />
                <span
                  className="font-serif"
                  style={{ color: 'var(--ivory)', opacity: 0.8, fontStyle: 'italic' }}
                >
                  {universeConfig.finalePhoto.caption}
                </span>
              </>
            )}
          </div>
        </div>

        <p
          style={{
            fontSize: '0.98rem',
            color: 'var(--ivory-muted)',
            maxWidth: '520px',
            margin: '0 auto 2rem',
            fontWeight: 300,
          }}
        >
          {universeConfig.finale.closing}
        </p>

        <div className="gold-divider" style={{ marginBottom: '2rem' }} />

        <p className="font-hand" style={{ fontSize: '1.65rem', color: 'var(--gold)' }}>
          {universeConfig.finale.signatureLine1}
        </p>
        <p className="font-hand" style={{ fontSize: '1.85rem', color: 'var(--ivory)' }}>
          {universeConfig.finale.signatureLine2}
        </p>

        {/* Secret Surprise Button */}
        <div style={{ marginTop: '3.25rem' }}>
          <motion.button
            type="button"
            onClick={() => setShowSecret(true)}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.55rem',
              padding: '0.85rem 1.75rem',
              borderRadius: '999px',
              border: '1px solid rgba(232, 201, 138, 0.45)',
              background:
                'linear-gradient(135deg, rgba(120, 31, 58, 0.55), rgba(74, 16, 37, 0.55))',
              color: 'var(--ivory)',
              fontSize: '0.86rem',
              letterSpacing: '0.08em',
              cursor: 'pointer',
              boxShadow: '0 10px 35px rgba(0, 0, 0, 0.45)',
            }}
          >
            <Sparkles size={15} color="#E8C98A" />
            <span>{universeConfig.secretSurprise.buttonLabel}</span>
          </motion.button>
        </div>

        {/* Mandatory "A message for Himanshu" + Submit Form */}
        <form
          onSubmit={handleSubmit}
          className="glass-card"
          style={{
            marginTop: '3rem',
            maxWidth: '580px',
            marginLeft: 'auto',
            marginRight: 'auto',
            borderRadius: '18px',
            padding: '2rem 1.5rem',
            textAlign: 'left',
          }}
        >
          <label
            htmlFor="message-for-himanshu"
            className="font-serif"
            style={{
              display: 'block',
              fontSize: '1.65rem',
              color: 'var(--ivory)',
              marginBottom: '0.4rem',
            }}
          >
            A message for Himanshu <span style={{ color: '#e7b5c4' }}>*</span>
          </label>
          <p
            style={{
              fontSize: '0.82rem',
              color: 'var(--ivory-subtle)',
              marginBottom: '1rem',
            }}
          >
            All <span style={{ color: '#e7b5c4' }}>*</span> fields (all chapters above + this message) are mandatory to submit.
          </p>

          <textarea
            id="message-for-himanshu"
            required
            rows={4}
            value={messageForHimanshu}
            onChange={(e) => setMessageForHimanshu(e.target.value)}
            placeholder="Write something from your heart for Himanshu... *"
            style={{
              width: '100%',
              resize: 'vertical',
              borderRadius: '12px',
              border: isMessageFilled
                ? '1px solid rgba(232, 201, 138, 0.48)'
                : '1px solid rgba(231, 181, 196, 0.35)',
              background: 'rgba(9, 7, 13, 0.58)',
              color: 'var(--ivory)',
              padding: '0.85rem 1rem',
              fontFamily: 'var(--font-sans)',
              fontSize: '0.94rem',
              lineHeight: 1.55,
              outline: 'none',
              marginBottom: '1.15rem',
            }}
          />

          {!allValid && (
            <p
              style={{
                fontSize: '0.8rem',
                color: '#e7b5c4',
                marginBottom: '1rem',
              }}
            >
              {missingChapters.length > 0
                ? `${missingChapters.length} chapter reply field(s) still empty above.`
                : 'Please write a message for Himanshu to enable Submit.'}
            </p>
          )}

          <button
            type="submit"
            disabled={!allValid || submitted}
            style={{
              width: '100%',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.55rem',
              padding: '0.9rem 1.5rem',
              borderRadius: '999px',
              border: allValid
                ? '1px solid rgba(232, 201, 138, 0.55)'
                : '1px solid rgba(255, 244, 232, 0.18)',
              background: allValid
                ? 'linear-gradient(135deg, rgba(120, 31, 58, 0.85), rgba(74, 16, 37, 0.85))'
                : 'rgba(255, 244, 232, 0.08)',
              color: allValid ? 'var(--ivory)' : 'rgba(255, 244, 232, 0.45)',
              fontSize: '0.9rem',
              letterSpacing: '0.08em',
              cursor: allValid && !submitted ? 'pointer' : 'not-allowed',
            }}
          >
            {submitted ? <CheckCircle2 size={16} color="#E8C98A" /> : <Send size={15} />}
            <span>{submitted ? 'Submitted ❤️' : 'Submit My Answers ❤️'}</span>
          </button>

          {submitted && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              style={{
                marginTop: '1.25rem',
                padding: '1.25rem 1rem',
                borderRadius: '14px',
                border: '1px solid rgba(232, 201, 138, 0.4)',
                background: 'rgba(120, 31, 58, 0.28)',
                textAlign: 'center',
              }}
            >
              <p
                className="font-serif glow-gold"
                style={{ fontSize: '1.5rem', color: 'var(--gold)', fontStyle: 'italic' }}
              >
                i&apos;m being in love with you baby. ❤️
              </p>
            </motion.div>
          )}
        </form>
      </motion.div>

      {/* Love Popup after Submit */}
      <AnimatePresence>
        {showLovePopup && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowLovePopup(false)}
            role="dialog"
            aria-modal="true"
            aria-label="Submitted message"
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 90,
              background: 'rgba(9, 7, 13, 0.9)',
              backdropFilter: 'blur(12px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '1.25rem',
            }}
          >
            <motion.div
              initial={{ scale: 0.88, opacity: 0, y: 18 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.88, opacity: 0, y: 18 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="glass-card"
              style={{
                position: 'relative',
                maxWidth: '440px',
                width: '100%',
                borderRadius: '22px',
                padding: '2.75rem 1.75rem',
                textAlign: 'center',
                borderColor: 'rgba(232, 201, 138, 0.48)',
              }}
            >
              <button
                type="button"
                onClick={() => setShowLovePopup(false)}
                aria-label="Close popup"
                style={{
                  position: 'absolute',
                  top: '1rem',
                  right: '1rem',
                  width: '36px',
                  height: '36px',
                  borderRadius: '50%',
                  border: '1px solid rgba(232, 201, 138, 0.3)',
                  background: 'transparent',
                  color: 'var(--ivory)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                }}
              >
                <X size={16} />
              </button>
              <Heart
                size={30}
                color="#E8C98A"
                fill="#781F3A"
                style={{ margin: '0 auto 1.1rem' }}
              />
              <p
                className="font-serif glow-gold"
                style={{
                  fontSize: 'clamp(1.75rem, 5vw, 2.25rem)',
                  fontStyle: 'italic',
                  color: 'var(--gold)',
                  lineHeight: 1.3,
                  marginBottom: '0.85rem',
                }}
              >
                i&apos;m being in love with you baby. ❤️
              </p>
              <p style={{ fontSize: '0.86rem', color: 'var(--ivory-subtle)' }}>
                Your answers have been saved.
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Secret Surprise Modal */}
      <AnimatePresence>
        {showSecret && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowSecret(false)}
            role="dialog"
            aria-modal="true"
            aria-label={universeConfig.secretSurprise.title}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 85,
              background: 'rgba(9, 7, 13, 0.88)',
              backdropFilter: 'blur(12px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '1.25rem',
            }}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 18 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 18 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-card"
              style={{
                position: 'relative',
                maxWidth: '480px',
                width: '100%',
                borderRadius: '20px',
                padding: '2.5rem 1.75rem',
                textAlign: 'center',
                borderColor: 'rgba(232, 201, 138, 0.42)',
              }}
            >
              <button
                type="button"
                onClick={() => setShowSecret(false)}
                aria-label="Close secret message"
                style={{
                  position: 'absolute',
                  top: '1rem',
                  right: '1rem',
                  width: '36px',
                  height: '36px',
                  borderRadius: '50%',
                  border: '1px solid rgba(232, 201, 138, 0.3)',
                  background: 'transparent',
                  color: 'var(--ivory)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                }}
              >
                <X size={16} />
              </button>

              <Heart
                size={24}
                color="#E8C98A"
                fill="#781F3A"
                style={{ margin: '0 auto 1rem' }}
              />
              <h3
                className="font-serif glow-gold"
                style={{ fontSize: '2rem', color: 'var(--ivory)', marginBottom: '1rem' }}
              >
                {universeConfig.secretSurprise.title}
              </h3>
              <p
                style={{
                  fontSize: '0.98rem',
                  lineHeight: 1.7,
                  color: 'var(--ivory-muted)',
                  marginBottom: '1.5rem',
                }}
              >
                {universeConfig.secretSurprise.message}
              </p>
              <p className="font-hand" style={{ fontSize: '1.6rem', color: 'var(--gold)' }}>
                {universeConfig.secretSurprise.footer}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
