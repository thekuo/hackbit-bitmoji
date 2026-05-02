/* screen-viewer.jsx — view a single photo, with reactions */

function PhotoViewerScreen({ photo, onBack, onShare }) {
  const [reactions, setReactions] = React.useState(photo.reactions || []);
  const [showReactPicker, setShowReactPicker] = React.useState(false);
  const [comments, setComments] = React.useState([
    { id: 1, kid: 'k2', text: 'sooo cool!!', emoji: true },
    { id: 2, kid: 'k3', text: '🔥🔥🔥', emoji: true },
  ]);
  const [voiceComment, setVoiceComment] = React.useState(null);
  const [holding, setHolding] = React.useState(false);

  const addReact = (emoji) => {
    setReactions(r => [...r, { id: Date.now(), emoji, kid: 'me', x: 30 + Math.random() * 40, y: 30 + Math.random() * 40 }]);
    setShowReactPicker(false);
  };

  return (
    <div className="screen" style={{ background: '#0B0420', color: 'white' }}>
      {/* top bar */}
      <div className="safe-top" style={{
        padding: '64px 16px 10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        position: 'relative', zIndex: 30,
      }}>
        <button onClick={onBack} style={{
          width: 40, height: 40, borderRadius: '50%',
          background: 'rgba(255,255,255,0.15)', border: '2px solid white',
          color: 'white', fontSize: 18, fontWeight: 900, cursor: 'pointer',
          backdropFilter: 'blur(8px)',
        }}>←</button>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Avatar kid={findKid(photo.takerId)} size={28} />
          <div>
            <div style={{ fontSize: 13, fontWeight: 900 }}>{findKid(photo.takerId).name}</div>
            <div style={{ fontSize: 10, opacity: 0.7 }}>2 min ago</div>
          </div>
        </div>
        <button onClick={onShare} style={{
          width: 40, height: 40, borderRadius: 12,
          background: 'rgba(255,255,255,0.15)', border: '2px solid white',
          color: 'white', fontSize: 18, cursor: 'pointer',
          backdropFilter: 'blur(8px)',
        }}>📤</button>
      </div>

      {/* photo */}
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}>
        <div className="tilt-l" style={{ position: 'relative' }}>
          <div className="chunk" style={{
            background: 'white', padding: 14, paddingBottom: 60,
            boxShadow: '8px 8px 0 var(--ink)',
          }}>
            <div className="tape" style={{ top: -10, left: 50, transform: 'rotate(-6deg)' }} />
            <div style={{
              width: 280, height: 320, borderRadius: 8,
              background: photo.bg, position: 'relative', overflow: 'hidden',
              border: '2px solid rgba(0,0,0,0.1)',
            }}>
              <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', fontSize: 120 }}>
                {photo.emoji}
              </div>
              {/* reactions floating on photo */}
              {reactions.map(r => (
                <div key={r.id} className="bouncy" style={{
                  position: 'absolute', left: `${r.x}%`, top: `${r.y}%`,
                  fontSize: 32, filter: 'drop-shadow(2px 2px 0 rgba(0,0,0,0.5))',
                }}>{r.emoji}</div>
              ))}
            </div>
            <div className="handwrite" style={{
              position: 'absolute', bottom: 20, left: 0, right: 0,
              textAlign: 'center', fontSize: 22, color: 'var(--ink)',
            }}>{photo.cap}</div>
          </div>
        </div>
      </div>

      {/* comments + react row */}
      <div style={{ padding: '0 16px 14px' }}>
        {/* comments */}
        <div style={{ display: 'flex', gap: 8, overflowX: 'auto', paddingBottom: 8 }} className="no-scroll">
          {comments.map(c => {
            const k = findKid(c.kid);
            return (
              <div key={c.id} className="chip" style={{ background: 'white', flexShrink: 0 }}>
                <span style={{ fontSize: 14 }}>{k.emoji}</span>
                <span style={{ color: 'var(--ink)' }}>{c.text}</span>
              </div>
            );
          })}
          {voiceComment && (
            <div className="chip" style={{ background: 'var(--sun)', flexShrink: 0 }}>
              <span style={{ fontSize: 14 }}>🦊</span>
              <span style={{ color: 'var(--ink)' }}>🔊 voice (4s)</span>
            </div>
          )}
        </div>

        {/* react & comment buttons */}
        <div style={{ display: 'flex', gap: 8, alignItems: 'center', position: 'relative' }}>
          <button onClick={() => setShowReactPicker(!showReactPicker)} className="btn" style={{
            background: 'var(--hot-pink)', color: 'white',
            padding: '12px 18px', flex: 1, fontSize: 15,
          }}>
            😀 React
          </button>
          <button
            onMouseDown={() => setHolding(true)}
            onMouseUp={() => { setHolding(false); setVoiceComment({}); }}
            onMouseLeave={() => setHolding(false)}
            onTouchStart={(e) => { e.preventDefault(); setHolding(true); }}
            onTouchEnd={() => { setHolding(false); setVoiceComment({}); }}
            className="btn" style={{
              background: holding ? 'var(--hot-pink)' : 'var(--sun)',
              color: 'var(--ink)', padding: '12px 18px', flex: 1, fontSize: 15,
              transform: holding ? 'translate(2px,2px) scale(1.05)' : 'none',
            }}>
            🎤 {holding ? 'Recording...' : 'Hold to talk'}
          </button>

          {showReactPicker && (
            <div className="chunk" style={{
              position: 'absolute', bottom: 60, left: 0,
              background: 'white', padding: 12, display: 'flex', gap: 6,
              zIndex: 10,
            }}>
              {['❤️','😂','🔥','😮','💯','🎉','🤩','😎'].map(e => (
                <button key={e} onClick={() => addReact(e)} style={{
                  fontSize: 28, background: 'transparent', border: 'none', cursor: 'pointer',
                  width: 40, height: 40,
                }}>{e}</button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { PhotoViewerScreen });
