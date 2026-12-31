import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, X } from 'lucide-react';
import { universeConfig, type PhotoItem } from '../config/universeConfig';

export function PhotoGallery() {
  const [selected, setSelected] = useState<PhotoItem | null>(null);

  return (
    <section
      id="gallery"
      style={{
        position: 'relative',
        zIndex: 2,
        maxWidth: '1120px',
        margin: '0 auto',
        padding: '6rem 1.25rem',
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.8 }}
        style={{ textAlign: 'center', marginBottom: '3.75rem' }}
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
          Our Memory Journal
        </p>
        <h2
          className="font-serif glow-gold"
          style={{
            fontSize: 'clamp(2.1rem, 5.5vw, 3.4rem)',
            fontWeight: 400,
            color: 'var(--ivory)',
          }}
        >
          Little Moments, Big Memories
        </h2>
        <div className="gold-divider" style={{ marginTop: '1.25rem' }} />
      </motion.div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '2.25rem 1.75rem',
          alignItems: 'start',
        }}
      >
        {universeConfig.photos.map((photo, index) => (
          <motion.button
            key={photo.id}
            type="button"
            onClick={() => setSelected(photo)}
            initial={{ opacity: 0, y: 30, rotate: photo.rotation }}
            whileInView={{ opacity: 1, y: 0, rotate: photo.rotation }}
            whileHover={{ y: -8, rotate: 0, scale: 1.02 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.65, delay: index * 0.06 }}
            className="polaroid"
            style={{
              width: '100%',
              border: 'none',
              cursor: 'pointer',
              textAlign: 'center',
            }}
            aria-label={`View photo: ${photo.caption}`}
          >
            <div
              style={{
                position: 'relative',
                width: '100%',
                aspectRatio: '4 / 5',
                overflow: 'hidden',
                background:
                  'linear-gradient(145deg, #1b1018 0%, #3a1223 55%, #160c14 100%)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.65rem',
                borderRadius: '2px',
              }}
            >
              {photo.src ? (
                <img
                  src={photo.src}
                  alt={photo.alt}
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
                  <Camera size={28} color="#E8C98A" style={{ opacity: 0.75 }} />
                  <span
                    className="font-serif"
                    style={{
                      color: '#FFF4E8',
                      opacity: 0.75,
                      fontSize: '0.98rem',
                      fontStyle: 'italic',
                      padding: '0 1rem',
                    }}
                  >
                    Your photo here
                  </span>
                  <span
                    style={{
                      color: '#E8C98A',
                      opacity: 0.55,
                      fontSize: '0.64rem',
                      letterSpacing: '0.16em',
                      textTransform: 'uppercase',
                    }}
                  >
                    {photo.dateLabel || 'Add Date'}
                  </span>
                </>
              )}
            </div>

            <p
              className="font-hand"
              style={{
                marginTop: '1rem',
                fontSize: '1.35rem',
                lineHeight: 1.2,
                color: '#3a222b',
              }}
            >
              {photo.caption}
            </p>
          </motion.button>
        ))}
      </div>

      {/* Full-screen lightbox viewer */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            role="dialog"
            aria-modal="true"
            aria-label={selected.caption}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 80,
              background: 'rgba(9, 7, 13, 0.92)',
              backdropFilter: 'blur(12px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '1.5rem',
            }}
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close photo viewer"
              style={{
                position: 'absolute',
                top: '1.25rem',
                right: '1.25rem',
                width: '44px',
                height: '44px',
                borderRadius: '50%',
                border: '1px solid rgba(232, 201, 138, 0.35)',
                background: 'rgba(9, 7, 13, 0.7)',
                color: 'var(--ivory)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              <X size={20} />
            </button>

            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="polaroid"
              style={{
                maxWidth: '460px',
                width: '100%',
                padding: '14px 14px 36px',
                textAlign: 'center',
              }}
            >
              <div
                style={{
                  width: '100%',
                  aspectRatio: '4 / 5',
                  background:
                    'linear-gradient(145deg, #1b1018 0%, #3a1223 55%, #160c14 100%)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.75rem',
                  overflow: 'hidden',
                }}
              >
                {selected.src ? (
                  <img
                    src={selected.src}
                    alt={selected.alt}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'contain',
                      background: '#09070D',
                    }}
                  />
                ) : (
                  <>
                    <Camera size={36} color="#E8C98A" style={{ opacity: 0.75 }} />
                    <p
                      className="font-serif"
                      style={{
                        color: '#FFF4E8',
                        opacity: 0.8,
                        fontStyle: 'italic',
                        fontSize: '1.1rem',
                        padding: '0 1.5rem',
                      }}
                    >
                      Add your real photograph in
                      <br />
                      <code style={{ fontSize: '0.82rem', color: '#E8C98A' }}>
                        src/config/universeConfig.ts
                      </code>
                    </p>
                  </>
                )}
              </div>
              <p
                className="font-hand"
                style={{ marginTop: '1.1rem', fontSize: '1.6rem', color: '#3a222b' }}
              >
                {selected.caption}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
