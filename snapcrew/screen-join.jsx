/* screen-join.jsx — join event via QR scan */

function JoinEventScreen({ onBack, onJoined }) {
  const [phase, setPhase] = React.useState('scan'); // scan | found | joining

  React.useEffect(() => {
    if (phase !== 'scan') return;
    const t = setTimeout(() => setPhase('found'), 2400);
    return () => clearTimeout(t);
  }, [phase]);

  return (
    <div className="screen" style={{ background: '#0B0420', color: 'white' }}>
      <div className="safe-top" style={{
        padding: '64px 18px 10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      }}>
        <button onClick={onBack} style={{
          width: 38, height: 38, borderRadius: '50%',
          border: '2.5px solid white', background: 'transparent',
          color: 'white', fontSize: 18, fontWeight: 900, cursor: 'pointer',
        }}>×</button>
        <div className="display" style={{ fontSize: 18 }}>Join an event</div>
        <div style={{ width: 38 }} />
      </div>

      {phase === 'scan' && <ScanView />}
      {phase === 'found' && <FoundView onJoin={() => setPhase('joining')} />}
      {phase === 'joining' && <JoiningView onDone={onJoined} />}
    </div>
  );
}

function ScanView() {
  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', padding: 22 }}>
      <div style={{ fontSize: 14, fontWeight: 800, opacity: 0.85, textAlign: 'center', maxWidth: 280 }}>
        Point your camera at a friend's QR code to join their event.
      </div>

      <div style={{ position: 'relative', marginTop: 32, width: 300, height: 300 }}>
        {/* fake camera viewfinder */}
        <div style={{
          position: 'absolute', inset: 0, borderRadius: 30,
          background: 'linear-gradient(135deg,#1a1a2e 0%,#3a1a4e 100%)',
          overflow: 'hidden',
        }}>
          {/* moving scan beam */}
          <div style={{
            position: 'absolute', left: 0, right: 0, top: 0, height: 4,
            background: 'linear-gradient(90deg,transparent,var(--hot-pink),transparent)',
            boxShadow: '0 0 20px var(--hot-pink)',
            animation: 'scanLine 2s infinite',
          }} />
        </div>
        {/* corner brackets */}
        {[
          { top: 12, left: 12, br: '0 0 0 0', rotate: 0 },
          { top: 12, right: 12, rotate: 90 },
          { bottom: 12, right: 12, rotate: 180 },
          { bottom: 12, left: 12, rotate: 270 },
        ].map((c, i) => (
          <div key={i} style={{
            position: 'absolute', width: 40, height: 40,
            borderTop: '4px solid white', borderLeft: '4px solid white',
            borderTopLeftRadius: 14,
            transform: `rotate(${c.rotate}deg)`,
            ...c,
          }} />
        ))}

        <div style={{
          position: 'absolute', bottom: -18, left: '50%', transform: 'translateX(-50%)',
          background: 'var(--hot-pink)', border: '3px solid white',
          borderRadius: 999, padding: '8px 14px',
          fontSize: 13, fontWeight: 900, whiteSpace: 'nowrap',
        }} className="bouncy">
          🔎 Scanning...
        </div>
      </div>

      <div style={{ marginTop: 60, display: 'flex', flexDirection: 'column', gap: 10, width: '100%' }}>
        <div style={{ fontSize: 13, fontWeight: 800, opacity: 0.7, textAlign: 'center' }}>or</div>
        <button className="btn" style={{ width: '100%', background: 'white' }}>
          🎤 Say the event code
        </button>
      </div>

      <style>{`@keyframes scanLine { 0% { top: 0 } 50% { top: 96% } 100% { top: 0 } }`}</style>
    </div>
  );
}

function FoundView({ onJoin }) {
  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '20px 22px', textAlign: 'center' }}>
      <div style={{ fontSize: 64 }} className="bouncy">✅</div>
      <div className="display" style={{ fontSize: 28, lineHeight: 1, marginTop: 12 }}>Found it!</div>

      <div className="chunk tilt-r" style={{
        background: 'linear-gradient(135deg,#4FB8FF 0%,#5FE3C9 100%)',
        color: 'var(--ink)', padding: 22, marginTop: 24, width: '100%',
      }}>
        <div style={{ fontSize: 56 }}>🐠</div>
        <div className="display" style={{ fontSize: 24, lineHeight: 1.05, marginTop: 4 }}>
          Aquarium Field Trip
        </div>
        <div style={{ fontSize: 13, fontWeight: 800, marginTop: 4 }}>Today · with Theo's class</div>
        <div style={{ marginTop: 14, display: 'flex', justifyContent: 'center' }}>
          <AvatarStack ids={['k2','k3','k4']} size={32} />
        </div>
        <div style={{ fontSize: 13, fontWeight: 800, marginTop: 8 }}>
          3 friends are already in
        </div>
      </div>

      <div style={{ flex: 1 }} />

      <button onClick={onJoin} className="btn btn-pink" style={{ width: '100%', fontSize: 18, padding: 16 }}>
        Jump in! 🎉
      </button>
    </div>
  );
}

function JoiningView({ onDone }) {
  React.useEffect(() => {
    const t = setTimeout(onDone, 1600);
    return () => clearTimeout(t);
  }, []);
  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 22 }}>
      <div className="bouncy" style={{ fontSize: 80 }}>🎉</div>
      <div className="display" style={{ fontSize: 32, marginTop: 16 }}>You're in!</div>
      <div style={{ fontSize: 14, fontWeight: 700, opacity: 0.8, marginTop: 6 }}>Loading the camera...</div>
    </div>
  );
}

Object.assign(window, { JoinEventScreen });
