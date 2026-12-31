import { useState } from 'react';
import { universeConfig } from '../config/universeConfig';

export interface SavedSubmission {
  id: string;
  submittedAt: string;
  replies: Record<string, string>;
  messageForHimanshu: string;
}

export const SUBMISSIONS_KEY = 'samsher_submissions_v1';
export const SITE_UNLOCK_KEY = 'samsher_force_unlock_v1';

export function AdminPortal() {
  const [forceUnlock, setForceUnlock] = useState<boolean>(() => {
    try {
      return window.localStorage.getItem(SITE_UNLOCK_KEY) === 'true';
    } catch {
      return false;
    }
  });

  const toggleForceUnlock = () => {
    const next = !forceUnlock;
    setForceUnlock(next);
    try {
      window.localStorage.setItem(SITE_UNLOCK_KEY, String(next));
    } catch {
      // Ignore storage error
    }
  };
  const [submissions, setSubmissions] = useState<SavedSubmission[]>(() => {
    try {
      const raw = window.localStorage.getItem(SUBMISSIONS_KEY);
      return raw ? (JSON.parse(raw) as SavedSubmission[]) : [];
    } catch {
      return [];
    }
  });

  const handleClear = () => {
    if (!window.confirm('Delete all saved local submissions?')) return;
    window.localStorage.removeItem(SUBMISSIONS_KEY);
    setSubmissions([]);
  };

  return (
    <main
      className="cosmic-bg"
      style={{
        minHeight: '100svh',
        padding: '3rem 1.25rem 5rem',
        color: 'var(--ivory)',
      }}
    >
      <div style={{ maxWidth: '820px', margin: '0 auto' }}>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
            marginBottom: '2.5rem',
          }}
        >
          <div>
            <p
              style={{
                fontSize: '0.7rem',
                letterSpacing: '0.22em',
                textTransform: 'uppercase',
                color: 'var(--gold)',
              }}
            >
              Private Admin Portal
            </p>
            <h1 className="font-serif glow-gold" style={{ fontSize: '2.4rem', fontWeight: 400 }}>
              {universeConfig.girlfriendName}&apos;s Answers ❤️
            </h1>
          </div>
          <div style={{ display: 'flex', gap: '0.75rem' }}>
            <a
              href="/"
              style={{
                padding: '0.55rem 1.1rem',
                borderRadius: '999px',
                border: '1px solid rgba(232, 201, 138, 0.35)',
                color: 'var(--ivory)',
                textDecoration: 'none',
                fontSize: '0.8rem',
              }}
            >
              Back to site
            </a>
            {submissions.length > 0 && (
              <button
                type="button"
                onClick={handleClear}
                style={{
                  padding: '0.55rem 1.1rem',
                  borderRadius: '999px',
                  border: '1px solid rgba(231, 181, 196, 0.35)',
                  background: 'rgba(120, 31, 58, 0.35)',
                  color: 'var(--ivory)',
                  fontSize: '0.8rem',
                  cursor: 'pointer',
                }}
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Site ON/OFF Test Override */}
        <div
          className="glass-card"
          style={{
            borderRadius: '16px',
            padding: '1.5rem',
            marginBottom: '2rem',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
            borderColor: forceUnlock
              ? 'rgba(232, 201, 138, 0.5)'
              : 'rgba(232, 201, 138, 0.18)',
          }}
        >
          <div>
            <div style={{ fontSize: '0.7rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--gold)' }}>
              Site Test Override (This Browser)
            </div>
            <div className="font-serif" style={{ fontSize: '1.35rem', color: 'var(--ivory)', marginTop: '0.2rem' }}>
              {forceUnlock ? 'Site is ON — Unlocked for Testing' : 'Site is OFF — Locked until 12:00 AM IST'}
            </div>
          </div>
          <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap' }}>
            <button
              type="button"
              onClick={toggleForceUnlock}
              style={{
                padding: '0.6rem 1.25rem',
                borderRadius: '999px',
                border: '1px solid rgba(232, 201, 138, 0.5)',
                background: forceUnlock
                  ? 'linear-gradient(135deg, rgba(120, 31, 58, 0.8), rgba(74, 16, 37, 0.8))'
                  : 'rgba(255, 244, 232, 0.08)',
                color: 'var(--ivory)',
                fontSize: '0.82rem',
                cursor: 'pointer',
              }}
            >
              {forceUnlock ? 'Turn OFF (Lock)' : 'Turn ON (Unlock)'}
            </button>
            <a
              href="/"
              style={{
                padding: '0.6rem 1.1rem',
                borderRadius: '999px',
                border: '1px solid rgba(232, 201, 138, 0.35)',
                color: 'var(--gold)',
                textDecoration: 'none',
                fontSize: '0.82rem',
              }}
            >
              Open Site
            </a>
          </div>
        </div>

        {submissions.length === 0 ? (
          <div className="glass-card" style={{ borderRadius: '16px', padding: '2.5rem', textAlign: 'center' }}>
            <p className="font-serif" style={{ fontSize: '1.4rem', color: 'var(--ivory-muted)' }}>
              Abhi koi submission nahi aaya hai.
            </p>
            <p style={{ marginTop: '0.5rem', fontSize: '0.85rem', color: 'var(--ivory-subtle)' }}>
              Note: Browser localStorage sirf usi device ke answers dikhata hai. Cross-device answers directly aapke WhatsApp par milenge jab woh Submit dabati hai.
            </p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
            {submissions.map((sub) => (
              <article
                key={sub.id}
                className="glass-card"
                style={{ borderRadius: '16px', padding: '1.75rem 1.5rem' }}
              >
                <p style={{ fontSize: '0.75rem', color: 'var(--gold)', marginBottom: '1rem' }}>
                  Submitted: {new Date(sub.submittedAt).toLocaleString('en-IN')}
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem', marginBottom: '1.5rem' }}>
                  {universeConfig.timeline.map((ch) => (
                    <div key={ch.id} style={{ borderBottom: '1px solid rgba(232,201,138,0.12)', paddingBottom: '0.6rem' }}>
                      <div style={{ fontSize: '0.72rem', color: 'var(--gold)' }}>
                        {ch.chapterLabel} — {ch.title}
                      </div>
                      <div style={{ fontSize: '0.96rem', color: 'var(--ivory)', marginTop: '0.2rem' }}>
                        {sub.replies[ch.id] || '—'}
                      </div>
                    </div>
                  ))}
                </div>

                <div
                  style={{
                    borderRadius: '12px',
                    padding: '1rem 1.15rem',
                    background: 'rgba(120, 31, 58, 0.25)',
                    border: '1px solid rgba(232, 201, 138, 0.28)',
                  }}
                >
                  <div style={{ fontSize: '0.7rem', letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--gold)' }}>
                    Message for Himanshu
                  </div>
                  <p className="font-serif" style={{ fontSize: '1.25rem', marginTop: '0.35rem', color: 'var(--ivory)' }}>
                    {sub.messageForHimanshu || '—'}
                  </p>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
