/* screen-share.jsx and screen-profile.jsx combined */

function ShareScreen({ event, onBack, onSent }) {
  const [step, setStep] = React.useState('compose'); // compose | sending | sent

  return (
    <div className="screen paper-bg">
      <div className="safe-top" style={{ padding: '64px 18px 10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <button onClick={onBack} style={{
          width: 38, height: 38, borderRadius: '50%',
          background: 'white', border: '2.5px solid var(--ink)',
          fontSize: 18, fontWeight: 900, cursor: 'pointer',
          boxShadow: '2px 2px 0 var(--ink)',
        }}>←</button>
        <div className="display" style={{ fontSize: 18 }}>Share with family</div>
        <div style={{ width: 38 }} />
      </div>

      {step === 'compose' && (
        <div className="screen-scroll no-scroll" style={{ padding: '0 18px' }}>
          <div className="display" style={{ fontSize: 26, lineHeight: 1, marginTop: 6 }}>
            Send a memory <span style={{ color: 'var(--hot-pink)' }}>home!</span>
          </div>
          <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--ink-soft)', marginTop: 4 }}>
            Pick photos and we'll send a fun recap.
          </div>

          {/* Recap preview */}
          <div className="chunk tilt-r" style={{
            marginTop: 18, padding: 0, overflow: 'hidden',
            background: 'white',
          }}>
            <div style={{
              padding: '14px 16px', background: event.bg, color: 'white',
              borderBottom: '3px solid var(--ink)',
            }}>
              <div style={{ fontSize: 11, fontWeight: 900, opacity: 0.9, letterSpacing: 1, textTransform: 'uppercase' }}>
                Maya's recap
              </div>
              <div className="display" style={{ fontSize: 22, lineHeight: 1.05, textShadow: '2px 2px 0 var(--ink)' }}>
                {event.name} {event.emoji}
              </div>
            </div>
            <div style={{ padding: 12, display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 6 }}>
              {PHOTO_THEMES.slice(0, 6).map((p, i) => (
                <div key={i} style={{
                  aspectRatio: '1', borderRadius: 8, background: p.bg,
                  border: '2px solid var(--ink)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 26,
                }}>{p.emoji}</div>
              ))}
            </div>
            <div style={{ padding: '4px 14px 14px' }}>
              <div className="handwrite" style={{ fontSize: 22, color: 'var(--ink)' }}>
                "had so much fun!! the jellyfish were SO COOL"
              </div>
              <div style={{ fontSize: 11, fontWeight: 800, color: 'var(--ink-soft)', marginTop: 2 }}>🎤 voice note · 0:08</div>
            </div>
          </div>

          {/* Send to */}
          <div style={{ marginTop: 22 }}>
            <div style={{ fontSize: 12, fontWeight: 900, textTransform: 'uppercase', letterSpacing: 1, color: 'var(--ink-soft)', marginBottom: 8 }}>
              Send to
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {[
                { emoji: '👩', name: 'Mom', tag: 'always' },
                { emoji: '👨', name: 'Dad', tag: null },
                { emoji: '👵', name: 'Grandma', tag: null },
                { emoji: '👴', name: 'Grandpa', tag: null },
              ].map((p, i) => (
                <div key={i} className="chunk-sm" style={{
                  display: 'flex', alignItems: 'center', gap: 12,
                  padding: '10px 12px', cursor: 'pointer',
                  background: i === 0 ? 'var(--lime)' : 'white',
                }}>
                  <div style={{ fontSize: 28 }}>{p.emoji}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 900, fontSize: 16 }}>{p.name}</div>
                    {p.tag && <div style={{ fontSize: 11, fontWeight: 800, color: 'var(--ink-soft)' }}>auto-shared</div>}
                  </div>
                  <div style={{
                    width: 26, height: 26, borderRadius: 8,
                    border: '2.5px solid var(--ink)',
                    background: i === 0 ? 'var(--ink)' : 'white',
                    color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 16, fontWeight: 900,
                  }}>{i === 0 ? '✓' : ''}</div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ height: 16 }} />

          <button onClick={() => { setStep('sending'); setTimeout(() => setStep('sent'), 1400); setTimeout(onSent, 3200); }}
            className="btn btn-pink" style={{ width: '100%', fontSize: 18, padding: 16 }}>
            📨 Send recap!
          </button>
        </div>
      )}

      {step === 'sending' && (
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          <div className="bouncy" style={{ fontSize: 80 }}>📨</div>
          <div className="display" style={{ fontSize: 26, marginTop: 14 }}>Sending...</div>
        </div>
      )}

      {step === 'sent' && (
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: 22 }}>
          <div className="bouncy" style={{ fontSize: 80 }}>💌</div>
          <div className="display" style={{ fontSize: 32, marginTop: 14 }}>Sent!</div>
          <div style={{ fontSize: 14, fontWeight: 800, color: 'var(--ink-soft)', marginTop: 8, maxWidth: 260 }}>
            Mom is gonna love this. She'll see it on her phone in a sec.
          </div>
        </div>
      )}
    </div>
  );
}

function ProfileScreen({ onBack }) {
  const me = findKid('me');
  return (
    <div className="screen paper-bg">
      <div className="safe-top" style={{ padding: '64px 18px 10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <button onClick={onBack} style={{
          width: 38, height: 38, borderRadius: '50%',
          background: 'white', border: '2.5px solid var(--ink)',
          fontSize: 18, fontWeight: 900, cursor: 'pointer',
          boxShadow: '2px 2px 0 var(--ink)',
        }}>←</button>
        <div className="display" style={{ fontSize: 18 }}>Me!</div>
        <div style={{ width: 38 }} />
      </div>

      <div className="screen-scroll no-scroll">
        {/* big avatar */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '8px 0 18px', position: 'relative' }}>
          <div className="bouncy" style={{ position: 'relative' }}>
            <div style={{
              width: 140, height: 140, borderRadius: '50%',
              background: me.color, border: '4px solid var(--ink)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 80, boxShadow: '5px 5px 0 var(--ink)',
            }}>{me.emoji}</div>
            <div style={{ position: 'absolute', top: -6, right: -6, fontSize: 28 }} className="sparkle">✨</div>
          </div>
          <div className="display" style={{ fontSize: 32, marginTop: 14 }}>{me.name}</div>
          <div className="chip" style={{ marginTop: 4, background: 'var(--sun)' }}>
            🏆 4th grade · Level 7 photographer
          </div>
        </div>

        {/* avatar picker */}
        <div className="chunk" style={{ padding: 14, marginBottom: 14 }}>
          <div style={{ fontSize: 12, fontWeight: 900, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8 }}>
            Change my buddy
          </div>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {['🦊','🐸','🐱','🦄','🐙','🦖','🐢','🐰','🐶','🐼','🦁','🐯'].map((e, i) => (
              <button key={e} style={{
                width: 48, height: 48, borderRadius: '50%',
                border: i === 0 ? '3px solid var(--hot-pink)' : '2.5px solid var(--ink)',
                background: i === 0 ? me.color : 'white',
                fontSize: 26, cursor: 'pointer',
                boxShadow: i === 0 ? '2px 2px 0 var(--hot-pink)' : '2px 2px 0 var(--ink)',
              }}>{e}</button>
            ))}
          </div>
        </div>

        {/* stats */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 14 }}>
          <Stat emoji="📸" n="247" label="photos taken" bg="var(--sky)" />
          <Stat emoji="🎉" n="8" label="events joined" bg="var(--lime)" />
          <Stat emoji="❤️" n="1.2k" label="reactions got" bg="var(--hot-pink)" white />
          <Stat emoji="🏅" n="12" label="badges earned" bg="var(--sun)" />
        </div>

        {/* badges */}
        <div className="chunk" style={{ padding: 14 }}>
          <div style={{ fontSize: 12, fontWeight: 900, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 10 }}>
            Recent badges
          </div>
          <div style={{ display: 'flex', gap: 10, overflowX: 'auto', paddingBottom: 4 }} className="no-scroll">
            {[
              { e: '🐠', n: 'Aquarium pro', c: '#4FB8FF' },
              { e: '📷', n: '100 photos!', c: '#FF3D8A' },
              { e: '🎤', n: 'Voice star', c: '#FFD23F' },
              { e: '✨', n: 'Sparkle squad', c: '#A8E635' },
              { e: '🤝', n: 'Group goals', c: '#8B5CF6' },
            ].map((b, i) => (
              <div key={i} style={{
                flexShrink: 0, width: 90, padding: 10, borderRadius: 14,
                background: b.c, border: '2.5px solid var(--ink)',
                boxShadow: '2px 2px 0 var(--ink)', textAlign: 'center',
              }}>
                <div style={{ fontSize: 32 }}>{b.e}</div>
                <div style={{ fontSize: 10, fontWeight: 900, marginTop: 4, color: 'var(--ink)' }}>{b.n}</div>
              </div>
            ))}
          </div>
        </div>

        {/* parent zone */}
        <div className="chunk-sm" style={{ marginTop: 14, padding: 12, background: '#FFFBF0', display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ fontSize: 28 }}>🛡️</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 900, fontSize: 14 }}>Parent zone</div>
            <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--ink-soft)' }}>For grownups only</div>
          </div>
          <div style={{ fontSize: 18, color: 'var(--ink-soft)' }}>›</div>
        </div>

        <div style={{ height: 40 }} />
      </div>
    </div>
  );
}

function Stat({ emoji, n, label, bg, white }) {
  return (
    <div className="chunk-sm" style={{
      padding: 12, background: bg,
      color: white ? 'white' : 'var(--ink)',
    }}>
      <div style={{ fontSize: 22 }}>{emoji}</div>
      <div className="display" style={{ fontSize: 26, lineHeight: 1, marginTop: 2 }}>{n}</div>
      <div style={{ fontSize: 11, fontWeight: 800, marginTop: 2 }}>{label}</div>
    </div>
  );
}

Object.assign(window, { ShareScreen, ProfileScreen });
