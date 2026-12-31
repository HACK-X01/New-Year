import { motion } from 'framer-motion';
import { universeConfig } from '../config/universeConfig';

interface StoryTimelineProps {
  replies: Record<string, string>;
  onReplyChange: (id: string, value: string) => void;
}

export function StoryTimeline({ replies, onReplyChange }: StoryTimelineProps) {
  return (
    <section
      id="story"
      style={{
        position: 'relative',
        zIndex: 2,
        maxWidth: '860px',
        margin: '0 auto',
        padding: '6rem 1.25rem',
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.8 }}
        style={{ textAlign: 'center', marginBottom: '4rem' }}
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
          Our Story — SamSher
        </p>
        <h2
          className="font-serif glow-gold"
          style={{
            fontSize: 'clamp(2.1rem, 5.5vw, 3.4rem)',
            fontWeight: 400,
            color: 'var(--ivory)',
          }}
        >
          Every Little Chapter of Us
        </h2>
        <p
          style={{
            marginTop: '0.75rem',
            fontSize: '0.9rem',
            color: 'var(--ivory-subtle)',
          }}
        >
          Har chapter ke neeche apna jawab likhna, babu (<span style={{ color: '#e7b5c4' }}>*</span> mandatory) — aur last mein Submit button dabana. ❤️
        </p>
        <div className="gold-divider" style={{ marginTop: '1.25rem' }} />
      </motion.div>

      <div style={{ position: 'relative', paddingLeft: '1.75rem' }}>
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            left: '6px',
            top: '0.5rem',
            bottom: '0.5rem',
            width: '1px',
            background:
              'linear-gradient(180deg, transparent, rgba(232, 201, 138, 0.55) 12%, rgba(232, 201, 138, 0.55) 88%, transparent)',
          }}
        />

        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          {universeConfig.timeline.map((item, idx) => {
            const val = replies[item.id] || '';
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, delay: idx * 0.04 }}
                className="glass-card"
                style={{
                  position: 'relative',
                  borderRadius: '16px',
                  padding: '1.65rem 1.5rem',
                }}
              >
                <span
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    left: '-1.72rem',
                    top: '1.9rem',
                    width: '11px',
                    height: '11px',
                    borderRadius: '50%',
                    background: 'var(--gold)',
                    boxShadow: '0 0 14px rgba(232, 201, 138, 0.75)',
                  }}
                />

                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '0.5rem',
                    marginBottom: '0.6rem',
                  }}
                >
                  <span
                    style={{
                      fontSize: '0.68rem',
                      letterSpacing: '0.2em',
                      textTransform: 'uppercase',
                      color: 'var(--gold)',
                    }}
                  >
                    {item.chapterLabel}
                  </span>
                  <span
                    style={{
                      fontSize: '0.78rem',
                      color: 'var(--ivory-subtle)',
                      fontStyle: 'italic',
                    }}
                  >
                    {item.date}
                  </span>
                </div>

                <h3
                  className="font-serif"
                  style={{
                    fontSize: 'clamp(1.45rem, 3.2vw, 1.85rem)',
                    fontWeight: 500,
                    color: 'var(--ivory)',
                    marginBottom: '0.55rem',
                  }}
                >
                  {item.title}
                </h3>

                <p
                  style={{
                    fontSize: '0.96rem',
                    color: 'var(--ivory-muted)',
                    fontWeight: 300,
                  }}
                >
                  {item.description}
                </p>

                {item.photo && (
                  <div
                    style={{
                      marginTop: '1.15rem',
                      marginLeft: 'auto',
                      marginRight: 'auto',
                      borderRadius: '12px',
                      overflow: 'hidden',
                      maxWidth: '360px',
                      width: '100%',
                      aspectRatio: '3 / 4',
                      border: '1px solid rgba(232, 201, 138, 0.22)',
                    }}
                  >
                    <img
                      src={item.photo}
                      alt={item.title}
                      loading="lazy"
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        objectPosition: 'center 58%',
                        display: 'block',
                      }}
                    />
                  </div>
                )}

                <div style={{ marginTop: '1.15rem' }}>
                  <label
                    htmlFor={`reply-${item.id}`}
                    style={{
                      display: 'block',
                      fontSize: '0.7rem',
                      letterSpacing: '0.16em',
                      textTransform: 'uppercase',
                      color: 'var(--gold)',
                      opacity: 0.9,
                      marginBottom: '0.45rem',
                    }}
                  >
                    Your reply, {universeConfig.girlfriendName}{' '}
                    <span style={{ color: '#e7b5c4' }}>*</span>
                  </label>
                  <textarea
                    id={`reply-${item.id}`}
                    required
                    rows={2}
                    value={val}
                    onChange={(e) => onReplyChange(item.id, e.target.value)}
                    placeholder="Yahan apni baat likho... (required)"
                    style={{
                      width: '100%',
                      resize: 'vertical',
                      borderRadius: '10px',
                      border: val.trim()
                        ? '1px solid rgba(232, 201, 138, 0.48)'
                        : '1px solid rgba(231, 181, 196, 0.35)',
                      background: 'rgba(9, 7, 13, 0.55)',
                      color: 'var(--ivory)',
                      padding: '0.7rem 0.9rem',
                      fontFamily: 'var(--font-sans)',
                      fontSize: '0.92rem',
                      lineHeight: 1.5,
                      outline: 'none',
                    }}
                  />
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
