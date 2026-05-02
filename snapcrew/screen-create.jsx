/* screen-create.jsx — voice-first create event flow */

function CreateEventScreen({ onBack, onCreated }) {
  const [step, setStep] = React.useState(0); // 0=intro, 1=listening, 2=heard, 3=invite, 4=ready
  const [holding, setHolding] = React.useState(false);
  const [holdT, setHoldT] = React.useState(0);
  const [eventName, setEventName] = React.useState('Aquarium Field Trip');
  const [vibe, setVibe] = React.useState('🐠');
  const [color, setColor] = React.useState('#4FB8FF');

  // simulate hold-to-talk progress
  React.useEffect(() => {
    if (!holding) return;
    const id = setInterval(() => setHoldT(t => Math.min(t + 4, 100)), 80);
    return () => clearInterval(id);
  }, [holding]);

  React.useEffect(() => {
    if (holdT >= 100) {
      setHolding(false);
      setStep(2);
    }
  }, [holdT]);

  const startHold = () => {
    if (step === 0 || step === 1) { setStep(1); setHolding(true); setHoldT(0); }
  };
  const endHold = () => {
    if (holding && holdT > 30) { setHolding(false); setStep(2); }
    else { setHolding(false); setHoldT(0); if (step === 1) setStep(0); }
  };

  return (
    <div className="screen" style={{
      background: step >= 2 ? 'var(--cream)' : 'linear-gradient(170deg,#FF3D8A 0%,#8B5CF6 100%)',
      color: step >= 2 ? 'var(--ink)' : 'white',
      transition: 'background .4s',
    }}>
      <div className="safe-top" style={{
        padding: '64px 18px 10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      }}>
        <button onClick={onBack} style={{
          width: 38, height: 38, borderRadius: '50%',
          border: '2.5px solid currentColor', background: 'transparent',
          color: 'inherit', fontSize: 18, fontWeight: 900, cursor: 'pointer',
        }}>×</button>
        <div style={{ fontSize: 12, fontWeight: 900, letterSpacing: 1, textTransform: 'uppercase', opacity: 0.8 }}>
          Step {Math.min(step + 1, 4)} of 4
        </div>
        <div style={{ width: 38 }} />
      </div>

      {/* progress dots */}
      <div style={{ display: 'flex', gap: 6, padding: '0 18px 18px' }}>
        {[0,1,2,3].map(i => (
          <div key={i} style={{
            flex: 1, height: 6, borderRadius: 3,
            border: '1.5px solid currentColor',
            background: i <= Math.min(step, 3) - (step >= 4 ? 0 : 0) ? 'currentColor' : 'transparent',
            opacity: i <= step ? 1 : 0.4,
          }} />
        ))}
      </div>

      {step <= 1 && (
        <VoiceCapture
          step={step}
          holding={holding}
          holdT={holdT}
          startHold={startHold}
          endHold={endHold}
        />
      )}

      {step === 2 && (
        <HeardItStep
          name={eventName} setName={setEventName}
          vibe={vibe} setVibe={setVibe}
          color={color} setColor={setColor}
          onYes={() => setStep(3)}
          onAgain={() => { setStep(0); setHoldT(0); }}
        />
      )}

      {step === 3 && (
        <InviteStep onNext={() => setStep(4)} color={color} />
      )}

      {step === 4 && (
        <ReadyStep name={eventName} vibe={vibe} color={color} onDone={onCreated} />
      )}
    </div>
  );
}

// ── Step 0/1: voice capture ───────────────────────────────────
function VoiceCapture({ step, holding, holdT, startHold, endHold }) {
  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '12px 22px 28px' }}>
      <div className="display" style={{ fontSize: 36, lineHeight: 1, textShadow: '3px 3px 0 rgba(0,0,0,0.2)' }}>
        {step === 0 ? 'What\'s the' : 'Listening...'}
      </div>
      <div className="display" style={{ fontSize: 36, lineHeight: 1, marginTop: 4, textShadow: '3px 3px 0 rgba(0,0,0,0.2)' }}>
        {step === 0 ? 'event called?' : '🎤 keep going!'}
      </div>
      <div style={{ marginTop: 14, fontSize: 16, fontWeight: 700, opacity: 0.92, maxWidth: 290 }}>
        {step === 0
          ? 'Hold the big button and tell me about your trip — when, where, who\'s coming.'
          : 'Tell me everything! I\'ll remember the details.'}
      </div>

      {/* example bubble */}
      {step === 0 && (
        <div className="tilt-l" style={{
          marginTop: 20, alignSelf: 'flex-start',
          background: 'white', color: 'var(--ink)',
          border: '3px solid var(--ink)', borderRadius: 22,
          padding: '12px 16px', maxWidth: 270,
          boxShadow: '4px 4px 0 var(--ink)',
        }}>
          <div className="handwrite" style={{ fontSize: 22, lineHeight: 1.1 }}>
            "Aquarium trip with my class on Friday!"
          </div>
          <div style={{ fontSize: 11, fontWeight: 800, color: 'var(--ink-soft)', marginTop: 4 }}>
            ↑ try something like this
          </div>
        </div>
      )}

      {/* listening waveform */}
      {step === 1 && (
        <div style={{ marginTop: 24, display: 'flex', alignItems: 'center', gap: 4, height: 60 }}>
          {Array.from({ length: 22 }).map((_, i) => (
            <span key={i} className="wave-bar" style={{
              animationDelay: `${i * 0.04}s`,
              height: 18 + Math.sin(i * 0.7) * 14 + (holding ? Math.random() * 14 : 0),
            }} />
          ))}
        </div>
      )}

      <div style={{ flex: 1 }} />

      {/* mic button */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 }}>
        <div style={{ position: 'relative', width: 160, height: 160 }}>
          {holding && <div className="pulse-ring" />}
          {holding && <div className="pulse-ring" style={{ animationDelay: '0.5s' }} />}
          <button
            onMouseDown={startHold} onMouseUp={endHold} onMouseLeave={endHold}
            onTouchStart={(e) => { e.preventDefault(); startHold(); }}
            onTouchEnd={endHold}
            style={{
              width: 160, height: 160, borderRadius: '50%',
              border: '5px solid var(--ink)', cursor: 'pointer',
              background: holding
                ? 'radial-gradient(circle at 30% 30%, #FFD23F, #FF3D8A)'
                : 'radial-gradient(circle at 30% 30%, #FFFBF0, white)',
              boxShadow: holding ? '0 0 0 var(--ink)' : '8px 8px 0 var(--ink)',
              transform: holding ? 'translate(4px,4px) scale(1.05)' : 'none',
              transition: 'transform .12s, box-shadow .12s',
              fontSize: 64, color: 'var(--ink)',
              position: 'relative', overflow: 'hidden',
            }}
          >
            🎙️
            {holding && (
              <svg viewBox="0 0 100 100" style={{ position: 'absolute', inset: 0, transform: 'rotate(-90deg)' }}>
                <circle cx="50" cy="50" r="46" fill="none"
                  stroke="var(--ink)" strokeWidth="4"
                  strokeDasharray={`${holdT * 2.89} 289`} />
              </svg>
            )}
          </button>
        </div>
        <div style={{
          fontSize: 14, fontWeight: 900, textTransform: 'uppercase', letterSpacing: 1.5,
          background: 'rgba(0,0,0,0.2)', padding: '8px 16px', borderRadius: 999,
        }}>
          {holding ? 'Release when done' : 'Hold to talk'}
        </div>
      </div>
    </div>
  );
}

// ── Step 2: heard it back ──────────────────────────────────────
function HeardItStep({ name, setName, vibe, setVibe, color, setColor, onYes, onAgain }) {
  const vibes = ['🐠','🏕️','🎂','🎨','⚽','🎬','🦖','🍕','🏖️','🎢','🎭','🎮'];
  const colors = ['#FF3D8A','#4FB8FF','#A8E635','#FFD23F','#8B5CF6','#FF6B2C','#5FE3C9'];

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '8px 22px 28px', overflowY: 'auto' }} className="no-scroll">
      <div className="display" style={{ fontSize: 30, lineHeight: 1 }}>I heard you say...</div>

      {/* speech bubble showing transcript */}
      <div className="tilt-r" style={{
        background: 'white', border: '3px solid var(--ink)', borderRadius: 22,
        padding: '18px 18px', boxShadow: '5px 5px 0 var(--ink)',
        marginTop: 14, position: 'relative',
      }}>
        <div style={{ position: 'absolute', top: -12, left: 16, fontSize: 14, fontWeight: 900, background: 'var(--sun)', border: '2px solid var(--ink)', padding: '2px 8px', borderRadius: 999 }}>
          📝 transcript
        </div>
        <div className="handwrite" style={{ fontSize: 24, lineHeight: 1.1 }}>
          "Aquarium field trip with the 4th grade on Friday at 10am!"
        </div>
      </div>

      {/* preview card */}
      <div style={{ marginTop: 18 }}>
        <div style={{ fontSize: 12, fontWeight: 900, textTransform: 'uppercase', letterSpacing: 1, color: 'var(--ink-soft)', marginBottom: 8 }}>
          Here's your event:
        </div>
        <div className="chunk" style={{
          background: `linear-gradient(135deg, ${color} 0%, white 200%)`,
          padding: 18, color: 'var(--ink)',
        }}>
          <div style={{ fontSize: 56 }}>{vibe}</div>
          <div className="display" style={{ fontSize: 24, lineHeight: 1, marginTop: 4 }}>{name}</div>
          <div style={{ fontSize: 13, fontWeight: 800, marginTop: 4, opacity: 0.85 }}>Friday · 10:00 AM</div>
        </div>
      </div>

      {/* tweak vibe */}
      <div style={{ marginTop: 18 }}>
        <div style={{ fontSize: 12, fontWeight: 900, textTransform: 'uppercase', letterSpacing: 1, color: 'var(--ink-soft)', marginBottom: 8 }}>
          Pick a vibe
        </div>
        <div style={{ display: 'flex', gap: 8, overflowX: 'auto', paddingBottom: 6 }} className="no-scroll">
          {vibes.map(v => (
            <button key={v} onClick={() => setVibe(v)} style={{
              flexShrink: 0, width: 52, height: 52, borderRadius: 14,
              border: vibe === v ? '3px solid var(--hot-pink)' : '2.5px solid var(--ink)',
              background: vibe === v ? 'var(--pink-soft)' : 'white',
              fontSize: 28, cursor: 'pointer',
              boxShadow: vibe === v ? '3px 3px 0 var(--hot-pink)' : '2px 2px 0 var(--ink)',
            }}>{v}</button>
          ))}
        </div>
      </div>

      {/* color */}
      <div style={{ marginTop: 14 }}>
        <div style={{ fontSize: 12, fontWeight: 900, textTransform: 'uppercase', letterSpacing: 1, color: 'var(--ink-soft)', marginBottom: 8 }}>
          Color
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          {colors.map(c => (
            <button key={c} onClick={() => setColor(c)} style={{
              width: 38, height: 38, borderRadius: '50%',
              background: c, cursor: 'pointer',
              border: color === c ? '3.5px solid var(--ink)' : '2px solid var(--ink)',
              boxShadow: color === c ? '0 0 0 3px white, 0 0 0 5px var(--ink)' : '2px 2px 0 var(--ink)',
            }} />
          ))}
        </div>
      </div>

      <div style={{ flex: 1, minHeight: 16 }} />

      <div style={{ display: 'flex', gap: 10, marginTop: 14 }}>
        <button onClick={onAgain} className="btn" style={{ flex: 1, background: 'white' }}>
          🎤 Try again
        </button>
        <button onClick={onYes} className="btn btn-pink" style={{ flex: 1.5 }}>
          Yes, that's it! →
        </button>
      </div>
    </div>
  );
}

// ── Step 3: invite via QR ──────────────────────────────────────
function InviteStep({ onNext, color }) {
  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '8px 22px 28px', alignItems: 'center', textAlign: 'center' }}>
      <div className="display" style={{ fontSize: 30, lineHeight: 1, alignSelf: 'flex-start' }}>Invite your crew!</div>
      <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--ink-soft)', alignSelf: 'flex-start', marginTop: 4 }}>
        Friends scan this code to join.
      </div>

      <div className="tilt-l" style={{ marginTop: 28, position: 'relative' }}>
        <div className="chunk" style={{ padding: 18, background: 'white' }}>
          <div className="tape" style={{ top: -8, left: 28, transform: 'rotate(-8deg)' }} />
          <div className="tape" style={{ top: -8, right: 28, transform: 'rotate(7deg)', background: 'rgba(168,230,53,0.7)' }} />
          <FakeQR color={color} size={196} />
          <div className="display" style={{ fontSize: 22, marginTop: 12, textAlign: 'center' }}>
            Code: <span style={{ color: 'var(--hot-pink)' }}>FISH-42</span>
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 10, marginTop: 22, flexWrap: 'wrap', justifyContent: 'center' }}>
        <div className="chip" style={{ background: 'var(--sun)' }}>📲 Share link</div>
        <div className="chip" style={{ background: 'var(--lime)' }}>👨‍👩‍👧 Tell parent</div>
        <div className="chip" style={{ background: 'var(--sky)', color: 'white' }}>📡 AirDrop</div>
      </div>

      <div style={{ flex: 1 }} />

      <button onClick={onNext} className="btn btn-pink" style={{ width: '100%', fontSize: 18, padding: '16px' }}>
        Done inviting! →
      </button>
    </div>
  );
}

function FakeQR({ size = 180, color = '#1B1530' }) {
  // generate a deterministic-ish QR pattern
  const grid = 13;
  const cells = [];
  let seed = 42;
  const rand = () => { seed = (seed * 1664525 + 1013904223) % 4294967296; return (seed >>> 0) / 4294967296; };
  for (let y = 0; y < grid; y++) {
    for (let x = 0; x < grid; x++) {
      cells.push(rand() > 0.55);
    }
  }
  // 3 finder corners
  const isFinder = (x, y) => {
    const inBox = (cx, cy) => x >= cx && x < cx+3 && y >= cy && y < cy+3;
    return inBox(0,0) || inBox(grid-3,0) || inBox(0,grid-3);
  };
  const cell = size / grid;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <rect width={size} height={size} fill="white" />
      {cells.map((on, i) => {
        const x = i % grid, y = Math.floor(i / grid);
        if (isFinder(x, y)) return null;
        return on ? <rect key={i} x={x*cell+1} y={y*cell+1} width={cell-2} height={cell-2} fill="var(--ink)" rx="1" /> : null;
      })}
      {/* finder corners */}
      {[[0,0],[grid-3,0],[0,grid-3]].map(([fx,fy], i) => (
        <g key={i}>
          <rect x={fx*cell} y={fy*cell} width={cell*3} height={cell*3} fill="var(--ink)" rx="4" />
          <rect x={fx*cell+cell*0.5} y={fy*cell+cell*0.5} width={cell*2} height={cell*2} fill="white" rx="2" />
          <rect x={fx*cell+cell} y={fy*cell+cell} width={cell} height={cell} fill={color} rx="1" />
        </g>
      ))}
    </svg>
  );
}

// ── Step 4: ready ──────────────────────────────────────────────
function ReadyStep({ name, vibe, color, onDone }) {
  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '8px 22px 28px', alignItems: 'center', textAlign: 'center' }}>
      <div className="display" style={{ fontSize: 38, lineHeight: 1, marginTop: 10 }}>You're <span style={{ color: 'var(--sun)' }}>set!</span></div>
      <div style={{ fontSize: 16, fontWeight: 800, opacity: 0.9, marginTop: 8 }}>
        Time to take some <span style={{ color: 'var(--sun)' }}>amazing</span> photos.
      </div>

      <div style={{ position: 'relative', marginTop: 36 }}>
        <div className="bouncy" style={{ fontSize: 120 }}>{vibe}</div>
        {/* sparkles around */}
        {[
          { top: -10, left: -30, size: 28, delay: '0s', color: 'var(--sun)' },
          { top: 20,  right: -36, size: 22, delay: '0.4s', color: 'white' },
          { bottom: 0, left: -20, size: 18, delay: '0.8s', color: 'var(--lime)' },
          { bottom: 30, right: -18, size: 26, delay: '1.2s', color: 'var(--sun)' },
        ].map((s, i) => (
          <div key={i} className="sparkle" style={{ position: 'absolute', animationDelay: s.delay, ...s }}>
            <Doodle kind="sparkle" size={s.size} color={s.color} />
          </div>
        ))}
      </div>

      <div className="display" style={{ fontSize: 26, marginTop: 24 }}>{name}</div>

      <div style={{ flex: 1 }} />

      <button onClick={onDone} className="btn btn-pink" style={{
        width: '100%', fontSize: 22, padding: '20px', background: 'var(--sun)', color: 'var(--ink)',
      }}>
        📸 Open camera!
      </button>
    </div>
  );
}

Object.assign(window, { CreateEventScreen });
