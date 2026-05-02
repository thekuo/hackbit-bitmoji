/* screen-camera.jsx — the main camera with all the fun effects */

function CameraScreen({ event, onBack, onCaptured, onGallery }) {
  const [tab, setTab] = React.useState('face'); // face | filter | sticker | frame | bg
  const [face, setFace] = React.useState('none');
  const [filter, setFilter] = React.useState('none');
  const [frame, setFrame] = React.useState('none');
  const [bg, setBg] = React.useState('none');
  const [placedStickers, setPlacedStickers] = React.useState([]);
  const [holding, setHolding] = React.useState(false);
  const [voiceFx, setVoiceFx] = React.useState(null); // 'sparkles' | 'hearts' | 'fire'
  const [flash, setFlash] = React.useState(false);
  const [showCountdown, setShowCountdown] = React.useState(false);
  const [shutterSound, setShutterSound] = React.useState(null);

  const filterCss = {
    none:    'none',
    sun:     'saturate(1.4) contrast(1.05) hue-rotate(-10deg) brightness(1.05)',
    cool:    'saturate(1.2) hue-rotate(180deg) brightness(0.95)',
    neon:    'saturate(2) contrast(1.4) hue-rotate(280deg)',
    vintage: 'saturate(0.8) sepia(0.4) contrast(0.9)',
    bw:      'grayscale(1) contrast(1.1)',
    candy:   'saturate(1.6) hue-rotate(310deg) brightness(1.1)',
  }[filter];

  const triggerVoiceFx = (kind) => {
    setVoiceFx(kind);
    setTimeout(() => setVoiceFx(null), 2400);
  };

  const capture = () => {
    setShowCountdown(true);
    setTimeout(() => {
      setShowCountdown(false);
      setFlash(true);
      setShutterSound('boing');
      setTimeout(() => setFlash(false), 200);
      setTimeout(() => { setShutterSound(null); onCaptured(); }, 700);
    }, 2200);
  };

  const onAddSticker = (s) => {
    setPlacedStickers(p => [...p, {
      emoji: s, id: Date.now() + Math.random(),
      x: 25 + Math.random() * 50, y: 20 + Math.random() * 50,
      r: -20 + Math.random() * 40, size: 36 + Math.random() * 24,
    }]);
  };

  return (
    <div className="screen" style={{ background: '#000', color: 'white' }}>
      {/* top bar */}
      <div className="safe-top" style={{
        padding: '64px 16px 10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        position: 'absolute', top: 0, left: 0, right: 0, zIndex: 30,
      }}>
        <button onClick={onBack} style={{
          width: 40, height: 40, borderRadius: '50%',
          background: 'rgba(0,0,0,0.5)', border: '2px solid white',
          color: 'white', fontSize: 18, fontWeight: 900, cursor: 'pointer',
          backdropFilter: 'blur(8px)',
        }}>←</button>

        <div style={{
          display: 'flex', alignItems: 'center', gap: 8,
          background: 'rgba(0,0,0,0.5)', border: '2px solid white',
          borderRadius: 999, padding: '6px 12px',
          backdropFilter: 'blur(8px)',
        }}>
          <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#FF3D8A' }} className="bouncy" />
          <span style={{ fontSize: 12, fontWeight: 900 }}>{event?.emoji} {event?.name}</span>
        </div>

        <button onClick={onGallery} style={{
          width: 40, height: 40, borderRadius: 12,
          background: 'rgba(0,0,0,0.5)', border: '2px solid white',
          color: 'white', fontSize: 18, cursor: 'pointer',
          backdropFilter: 'blur(8px)',
        }}>🖼</button>
      </div>

      {/* viewfinder */}
      <div style={{
        position: 'absolute', top: 86, left: 14, right: 14, bottom: 320,
        borderRadius: 28, overflow: 'hidden',
        border: '3px solid var(--ink)',
        boxShadow: '0 0 0 3px rgba(255,255,255,0.1)',
      }}>
        <Viewfinder face={face} filter={filterCss} bg={bg} stickers={placedStickers} frame={frame} />
        {flash && <div style={{ position: 'absolute', inset: 0, background: 'white', opacity: 0.9 }} />}

        {/* countdown */}
        {showCountdown && (
          <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 5 }}>
            <Countdown />
          </div>
        )}

        {/* voice fx overlay */}
        {voiceFx && <VoiceFxOverlay kind={voiceFx} />}

        {/* voice listening pill */}
        {holding && (
          <div style={{
            position: 'absolute', top: 14, left: '50%', transform: 'translateX(-50%)',
            background: 'var(--hot-pink)', border: '2.5px solid white',
            borderRadius: 999, padding: '8px 14px',
            display: 'flex', alignItems: 'center', gap: 8,
            boxShadow: '0 4px 0 var(--ink)',
          }}>
            <div style={{ display: 'flex', gap: 2 }}>
              {[0,1,2,3].map(i => (
                <span key={i} className="wave-bar" style={{ animationDelay: `${i*0.1}s`, height: 16, width: 3 }} />
              ))}
            </div>
            <span style={{ fontSize: 12, fontWeight: 900 }}>say a magic word!</span>
          </div>
        )}

        {/* hint chip when not holding */}
        {!holding && !showCountdown && !voiceFx && (
          <div style={{
            position: 'absolute', bottom: 14, left: '50%', transform: 'translateX(-50%)',
            background: 'rgba(255,255,255,0.95)', color: 'var(--ink)',
            border: '2px solid var(--ink)', borderRadius: 999,
            padding: '5px 12px', fontSize: 11, fontWeight: 800, whiteSpace: 'nowrap',
          }}>
            🎤 Hold mic + say "sparkles!" "hearts!" "fire!"
          </div>
        )}

        {/* shutter sound bubble */}
        {shutterSound && (
          <div style={{
            position: 'absolute', top: '40%', left: '50%', transform: 'translate(-50%,-50%) rotate(-8deg)',
            fontSize: 60, fontFamily: 'Bagel Fat One, cursive',
            color: 'var(--sun)', WebkitTextStroke: '4px var(--ink)',
            zIndex: 6,
          }} className="bouncy">
            BOING!
          </div>
        )}
      </div>

      {/* effect tray */}
      <div style={{
        position: 'absolute', bottom: 220, left: 0, right: 0,
        padding: '0 14px', zIndex: 5,
      }}>
        <EffectTray
          tab={tab}
          face={face} setFace={setFace}
          filter={filter} setFilter={setFilter}
          frame={frame} setFrame={setFrame}
          bg={bg} setBg={setBg}
          onAddSticker={onAddSticker}
        />
      </div>

      {/* bottom controls */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0,
        padding: '0 18px 28px',
      }}>
        {/* tab selector */}
        <div style={{
          display: 'flex', gap: 4,
          background: 'rgba(255,255,255,0.1)', border: '2px solid rgba(255,255,255,0.2)',
          borderRadius: 999, padding: 4, marginBottom: 14,
          backdropFilter: 'blur(12px)',
        }}>
          {[
            { id: 'face', icon: '🐶', label: 'Face' },
            { id: 'filter', icon: '🎨', label: 'Filter' },
            { id: 'sticker', icon: '✨', label: 'Sticker' },
            { id: 'frame', icon: '🖼', label: 'Frame' },
            { id: 'bg', icon: '🌌', label: 'BG' },
          ].map(t => (
            <button key={t.id} onClick={() => setTab(t.id)} style={{
              flex: 1, padding: '8px 4px', borderRadius: 999,
              border: 'none', cursor: 'pointer',
              background: tab === t.id ? 'white' : 'transparent',
              color: tab === t.id ? 'var(--ink)' : 'white',
              fontWeight: 900, fontSize: 11,
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2,
            }}>
              <span style={{ fontSize: 16 }}>{t.icon}</span>
              <span>{t.label}</span>
            </button>
          ))}
        </div>

        {/* shutter row */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          {/* voice mic */}
          <button
            onMouseDown={() => setHolding(true)}
            onMouseUp={() => setHolding(false)}
            onMouseLeave={() => setHolding(false)}
            onTouchStart={(e) => { e.preventDefault(); setHolding(true); }}
            onTouchEnd={() => setHolding(false)}
            onClick={() => triggerVoiceFx(['sparkles','hearts','fire'][Math.floor(Math.random()*3)])}
            style={{
              width: 64, height: 64, borderRadius: '50%',
              border: '3px solid white',
              background: holding ? 'var(--hot-pink)' : 'rgba(255,255,255,0.15)',
              backdropFilter: 'blur(8px)',
              fontSize: 26, color: 'white', cursor: 'pointer',
              transform: holding ? 'scale(1.1)' : 'none',
              transition: 'transform .12s, background .12s',
            }}>
            🎤
          </button>

          {/* shutter */}
          <button onClick={capture} style={{
            width: 92, height: 92, borderRadius: '50%',
            border: '5px solid white', cursor: 'pointer',
            background: 'radial-gradient(circle at 30% 30%, #FFD23F, #FF3D8A 70%, #8B5CF6)',
            boxShadow: '0 0 0 4px var(--ink), 6px 6px 0 var(--ink)',
            position: 'relative', overflow: 'hidden',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 32,
          }}>
            <span className="bouncy">📸</span>
          </button>

          {/* flip cam */}
          <button style={{
            width: 64, height: 64, borderRadius: '50%',
            border: '3px solid white',
            background: 'rgba(255,255,255,0.15)',
            backdropFilter: 'blur(8px)',
            fontSize: 26, cursor: 'pointer',
          }}>
            🔄
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Viewfinder: fake camera scene ──────────────────────────────
function Viewfinder({ face, filter, bg, stickers, frame }) {
  const bgData = BACKGROUNDS.find(b => b.id === bg);
  const realLifeBg = 'linear-gradient(170deg,#3a8aab 0%,#1e4d62 60%,#0d2a3a 100%)';
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      {/* scene */}
      <div style={{
        position: 'absolute', inset: 0,
        background: bgData?.bg || realLifeBg,
        filter: filter,
      }}>
        {/* fake aquarium scene if "real life" */}
        {bg === 'none' && <FakeAquariumScene />}
        {bg === 'space' && <SpaceScene />}
        {bg === 'beach' && <BeachScene />}
        {bg === 'jungle' && <JungleScene />}
        {bg === 'candy' && <CandyScene />}

        {/* face / subject */}
        <FaceSubject face={face} />
      </div>

      {/* stickers (above filter so they pop) */}
      {stickers.map(s => (
        <div key={s.id} style={{
          position: 'absolute',
          left: `${s.x}%`, top: `${s.y}%`,
          fontSize: s.size, transform: `rotate(${s.r}deg)`,
          filter: 'drop-shadow(2px 2px 0 rgba(0,0,0,0.4))',
          pointerEvents: 'none',
        }}>{s.emoji}</div>
      ))}

      {/* frame */}
      {frame !== 'none' && <FrameOverlay frame={frame} />}
    </div>
  );
}

function FakeAquariumScene() {
  return (
    <>
      {/* light shafts */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse at 30% 0%, rgba(255,255,255,0.3), transparent 50%)',
      }} />
      {/* bubbles */}
      {[
        { left: '15%', top: '20%', size: 20, delay: '0s' },
        { left: '70%', top: '15%', size: 14, delay: '0.5s' },
        { left: '40%', top: '60%', size: 28, delay: '1s' },
        { left: '85%', top: '50%', size: 16, delay: '0.3s' },
        { left: '20%', top: '80%', size: 22, delay: '0.8s' },
      ].map((b, i) => (
        <div key={i} className="bouncy" style={{
          position: 'absolute', left: b.left, top: b.top,
          width: b.size, height: b.size, borderRadius: '50%',
          background: 'radial-gradient(circle at 30% 30%, white, rgba(255,255,255,0.2))',
          opacity: 0.6, animationDelay: b.delay, animationDuration: '3s',
        }} />
      ))}
    </>
  );
}

function SpaceScene() {
  return (
    <>
      {Array.from({ length: 30 }).map((_, i) => (
        <div key={i} className="sparkle" style={{
          position: 'absolute',
          left: `${(i * 37) % 100}%`, top: `${(i * 53) % 100}%`,
          width: 2 + (i % 3), height: 2 + (i % 3),
          borderRadius: '50%', background: 'white',
          animationDelay: `${i * 0.1}s`, animationDuration: '3s',
          boxShadow: '0 0 8px white',
        }} />
      ))}
      <div style={{ position: 'absolute', top: '20%', right: '10%', fontSize: 60 }}>🪐</div>
    </>
  );
}

function BeachScene() {
  return (
    <>
      <div style={{ position: 'absolute', top: '15%', right: '15%', fontSize: 60 }}>☀️</div>
      <div style={{ position: 'absolute', bottom: '5%', left: '10%', fontSize: 40 }}>🌴</div>
      <div style={{ position: 'absolute', bottom: '8%', right: '8%', fontSize: 36 }}>🏖️</div>
    </>
  );
}

function JungleScene() {
  return (
    <>
      <div style={{ position: 'absolute', top: '12%', left: '8%', fontSize: 50 }}>🌿</div>
      <div style={{ position: 'absolute', top: '20%', right: '8%', fontSize: 48 }}>🌴</div>
      <div style={{ position: 'absolute', bottom: '10%', left: '15%', fontSize: 42 }}>🦜</div>
      <div style={{ position: 'absolute', bottom: '15%', right: '12%', fontSize: 40 }}>🐒</div>
    </>
  );
}

function CandyScene() {
  return (
    <>
      {['🍭','🍬','🧁','🍩','🍪'].map((e, i) => (
        <div key={i} className="bouncy" style={{
          position: 'absolute',
          left: `${15 + i * 18}%`, top: `${10 + (i % 2) * 50}%`,
          fontSize: 36, animationDelay: `${i * 0.2}s`,
        }}>{e}</div>
      ))}
    </>
  );
}

// fake person/face — silhouette + emoji effect
function FaceSubject({ face }) {
  const overlay = {
    none: null,
    puppy: <><span style={{ position: 'absolute', top: -28, left: 18, fontSize: 60, transform: 'rotate(-25deg)' }}>🐶</span><span style={{ position: 'absolute', top: -28, right: 18, fontSize: 60, transform: 'rotate(25deg)' }}>🐶</span></>,
    cat: <><span style={{ position: 'absolute', top: -32, left: 26, fontSize: 50, transform: 'rotate(-30deg)' }}>🐱</span><span style={{ position: 'absolute', top: -32, right: 26, fontSize: 50, transform: 'rotate(30deg)' }}>🐱</span></>,
    bunny: <><span style={{ position: 'absolute', top: -54, left: 38, fontSize: 70, transform: 'rotate(-10deg)' }}>🐰</span></>,
    crown: <span style={{ position: 'absolute', top: -42, left: '50%', transform: 'translateX(-50%)', fontSize: 70 }}>👑</span>,
    shades: <span style={{ position: 'absolute', top: 32, left: '50%', transform: 'translateX(-50%)', fontSize: 56 }}>🕶️</span>,
    mustache: <span style={{ position: 'absolute', top: 78, left: '50%', transform: 'translateX(-50%)', fontSize: 36 }}>👨‍🎤</span>,
    alien: <span style={{ position: 'absolute', top: -18, left: '50%', transform: 'translateX(-50%)', fontSize: 90 }}>👽</span>,
    star: <><span style={{ position: 'absolute', top: 10, left: 8, fontSize: 22 }} className="sparkle">✨</span><span style={{ position: 'absolute', top: 30, right: 12, fontSize: 18 }} className="sparkle">⭐</span><span style={{ position: 'absolute', bottom: 80, left: 16, fontSize: 16 }} className="sparkle">💫</span></>,
  }[face];

  return (
    <div style={{ position: 'absolute', bottom: '6%', left: '50%', transform: 'translateX(-50%)' }}>
      {/* fake face silhouette - simple smiley */}
      <div style={{
        position: 'relative', width: 160, height: 200,
        background: 'radial-gradient(ellipse at 50% 40%, #F5C9A1, #C28852 90%)',
        borderRadius: '50% 50% 45% 45% / 60% 60% 40% 40%',
        border: '2px solid rgba(0,0,0,0.2)',
      }}>
        {/* hair */}
        <div style={{
          position: 'absolute', top: -10, left: -8, right: -8, height: 70,
          background: '#3A2218', borderRadius: '50% 50% 30% 30%',
        }} />
        {/* eyes */}
        <div style={{ position: 'absolute', top: 84, left: 38, width: 14, height: 14, borderRadius: '50%', background: '#1B1530' }} />
        <div style={{ position: 'absolute', top: 84, right: 38, width: 14, height: 14, borderRadius: '50%', background: '#1B1530' }} />
        {/* smile */}
        <div style={{
          position: 'absolute', top: 120, left: '50%', transform: 'translateX(-50%)',
          width: 50, height: 24,
          borderBottom: '4px solid #1B1530', borderRadius: '0 0 50% 50%',
        }} />
        {overlay}
      </div>
    </div>
  );
}

// frame overlays
function FrameOverlay({ frame }) {
  if (frame === 'polaroid') return (
    <div style={{ position: 'absolute', inset: 0, border: '14px solid white', borderBottomWidth: 60, pointerEvents: 'none' }}>
      <div style={{ position: 'absolute', bottom: -50, left: 0, right: 0, textAlign: 'center', color: 'var(--ink)', fontFamily: 'Caveat', fontSize: 22, fontWeight: 700 }}>
        ~ aquarium day ~
      </div>
    </div>
  );
  if (frame === 'scrap') return (
    <>
      <div className="tape" style={{ top: 12, left: 30, transform: 'rotate(-8deg)', pointerEvents: 'none' }} />
      <div className="tape" style={{ top: 12, right: 30, transform: 'rotate(7deg)', background: 'rgba(168,230,53,0.8)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', inset: 0, border: '8px solid #FFFBF0', borderRadius: 24, pointerEvents: 'none', boxShadow: 'inset 0 0 0 2px rgba(0,0,0,0.2)' }} />
    </>
  );
  if (frame === 'comic') return (
    <div style={{
      position: 'absolute', inset: 0,
      border: '6px solid var(--ink)', borderRadius: 24,
      pointerEvents: 'none',
      boxShadow: 'inset 0 0 0 3px white, inset 0 0 0 8px var(--ink)',
    }}>
      <div style={{
        position: 'absolute', top: 14, right: 14,
        background: 'var(--sun)', border: '3px solid var(--ink)',
        borderRadius: '50%', padding: '4px 10px',
        fontFamily: 'Bagel Fat One', fontSize: 16, color: 'var(--ink)',
        transform: 'rotate(8deg)',
      }}>
        POW!
      </div>
    </div>
  );
  if (frame === 'tape') return (
    <>
      <div className="tape" style={{ top: 8, left: 20, transform: 'rotate(-6deg)' }} />
      <div className="tape" style={{ top: 8, right: 20, transform: 'rotate(8deg)' }} />
      <div className="tape" style={{ bottom: 8, left: 30, transform: 'rotate(4deg)' }} />
      <div className="tape" style={{ bottom: 8, right: 30, transform: 'rotate(-7deg)' }} />
    </>
  );
  return null;
}

// effect tray
function EffectTray({ tab, face, setFace, filter, setFilter, frame, setFrame, bg, setBg, onAddSticker }) {
  const items = {
    face: FACE_FX.map(f => ({ id: f.id, label: f.label, content: <span style={{ fontSize: 30 }}>{f.emoji}</span> })),
    filter: FILTERS.map(f => ({ id: f.id, label: f.name, content: <div style={{ width: 38, height: 38, borderRadius: 10, background: f.swatch, border: '2px solid var(--ink)' }} /> })),
    frame: FRAMES.map(f => ({ id: f.id, label: f.label, content: <span style={{ fontSize: 22 }}>{f.id === 'none' ? '🚫' : f.id === 'polaroid' ? '🖼' : f.id === 'scrap' ? '📒' : f.id === 'comic' ? '💥' : '🎟️'}</span> })),
    bg: BACKGROUNDS.map(b => ({ id: b.id, label: b.label, content: <div style={{ width: 38, height: 38, borderRadius: 10, background: b.bg || 'linear-gradient(135deg,#888,#444)', border: '2px solid var(--ink)' }} /> })),
  };

  const sel = { face, filter, frame, bg };
  const setSel = { face: setFace, filter: setFilter, frame: setFrame, bg: setBg };

  if (tab === 'sticker') {
    return (
      <div style={{ display: 'flex', gap: 6, overflowX: 'auto', padding: '6px 4px' }} className="no-scroll">
        {STICKERS.map(s => (
          <button key={s} onClick={() => onAddSticker(s)} style={{
            flexShrink: 0, width: 56, height: 56, borderRadius: 14,
            background: 'rgba(255,255,255,0.95)', border: '2.5px solid var(--ink)',
            boxShadow: '2px 2px 0 var(--ink)',
            fontSize: 30, cursor: 'pointer',
          }}>{s}</button>
        ))}
      </div>
    );
  }

  const active = items[tab];
  return (
    <div style={{ display: 'flex', gap: 6, overflowX: 'auto', padding: '6px 4px' }} className="no-scroll">
      {active.map(it => {
        const isOn = sel[tab] === it.id;
        return (
          <button key={it.id} onClick={() => setSel[tab](it.id)} style={{
            flexShrink: 0, minWidth: 64, padding: '6px',
            borderRadius: 14, cursor: 'pointer',
            background: isOn ? 'white' : 'rgba(255,255,255,0.95)',
            border: isOn ? '3px solid var(--hot-pink)' : '2.5px solid var(--ink)',
            boxShadow: isOn ? '3px 3px 0 var(--hot-pink)' : '2px 2px 0 var(--ink)',
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2,
          }}>
            <div style={{ width: 38, height: 38, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {it.content}
            </div>
            <div style={{ fontSize: 9, fontWeight: 900, color: 'var(--ink)', textTransform: 'uppercase' }}>
              {it.label}
            </div>
          </button>
        );
      })}
    </div>
  );
}

// countdown (3..2..1)
function Countdown() {
  const [n, setN] = React.useState(3);
  React.useEffect(() => {
    if (n <= 1) return;
    const t = setTimeout(() => setN(n - 1), 700);
    return () => clearTimeout(t);
  }, [n]);
  return (
    <div className="display bouncy" style={{
      fontSize: 180, color: 'var(--sun)',
      WebkitTextStroke: '6px var(--ink)',
      textShadow: '8px 8px 0 var(--ink)',
      lineHeight: 1,
    }}>{n}</div>
  );
}

// voice fx overlay (sparkles, hearts, fire)
function VoiceFxOverlay({ kind }) {
  const config = {
    sparkles: { emojis: ['✨','⭐','💫','🌟'], count: 30 },
    hearts:   { emojis: ['💖','💕','💗','💝'], count: 24 },
    fire:     { emojis: ['🔥','⚡','💥','🌶️'], count: 20 },
  }[kind];
  return (
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden' }}>
      {Array.from({ length: config.count }).map((_, i) => (
        <span key={i} style={{
          position: 'absolute',
          left: `${(i * 73) % 100}%`,
          top: `${(i * 47) % 100}%`,
          fontSize: 16 + (i % 4) * 6,
          animation: `fxPop 1.6s ${i * 0.04}s ease-out forwards`,
        }}>
          {config.emojis[i % config.emojis.length]}
        </span>
      ))}
      <style>{`
        @keyframes fxPop {
          0% { transform: scale(0) rotate(0); opacity: 0; }
          30% { transform: scale(1.4) rotate(20deg); opacity: 1; }
          100% { transform: scale(0.8) rotate(360deg) translateY(-40px); opacity: 0; }
        }
      `}</style>
    </div>
  );
}

Object.assign(window, { CameraScreen });
