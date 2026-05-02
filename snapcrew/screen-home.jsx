/* screen-home.jsx — events list home screen */

function HomeScreen({ onOpenEvent, onOpenCamera, onCreate, onJoin, onProfile }) {
  return (
    <div className="screen paper-bg">
      {/* top bar */}
      <div className="safe-top" style={{
        padding: '64px 18px 12px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <div onClick={onProfile} style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' }}>
          <Avatar kid={findKid('me')} size={42} />
          <div>
            <div style={{ fontSize: 11, fontWeight: 800, color: 'var(--ink-soft)', textTransform: 'uppercase', letterSpacing: 0.5 }}>Hi there,</div>
            <div className="display" style={{ fontSize: 22, lineHeight: 1, marginTop: 2 }}>Maya!</div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <IconBtn icon="🔔" label="alerts" bg="var(--sun)" size={42} />
        </div>
      </div>

      <div className="screen-scroll no-scroll">
        {/* Big title */}
        <div style={{ padding: '8px 0 18px', position: 'relative' }}>
          <div className="display" style={{ fontSize: 42, lineHeight: 0.95 }}>
            Your <span style={{ color: 'var(--hot-pink)' }}>crew</span>'s
          </div>
          <div className="display" style={{ fontSize: 42, lineHeight: 0.95, display: 'flex', alignItems: 'center', gap: 8 }}>
            adventures
            <Doodle kind="sparkle" size={32} color="#FFD23F" style={{ filter: 'drop-shadow(2px 2px 0 #1B1530)' }} />
          </div>
          <div style={{ position: 'absolute', right: 0, top: 12 }} className="wiggle">
            <Doodle kind="star" size={36} color="var(--hot-pink)" />
          </div>
        </div>

        {/* Quick actions */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 18 }}>
          <button onClick={onCreate} className="chunk" style={{
            border: '3px solid var(--ink)', borderRadius: 22,
            background: 'var(--hot-pink)', color: 'white',
            padding: '14px 14px', cursor: 'pointer', textAlign: 'left',
            display: 'flex', flexDirection: 'column', gap: 8,
            position: 'relative', overflow: 'hidden',
          }}>
            <div style={{ fontSize: 32 }}>🎤</div>
            <div className="display" style={{ fontSize: 20, lineHeight: 1 }}>New<br/>event</div>
            <div style={{ fontSize: 11, fontWeight: 800, opacity: 0.9 }}>Just say it!</div>
            <div style={{ position: 'absolute', top: 8, right: 8, fontSize: 18 }} className="sparkle">✨</div>
          </button>
          <button onClick={onJoin} className="chunk" style={{
            border: '3px solid var(--ink)', borderRadius: 22,
            background: 'var(--sun)',
            padding: '14px 14px', cursor: 'pointer', textAlign: 'left',
            display: 'flex', flexDirection: 'column', gap: 8,
          }}>
            <div style={{ fontSize: 32 }}>📷</div>
            <div className="display" style={{ fontSize: 20, lineHeight: 1 }}>Join<br/>event</div>
            <div style={{ fontSize: 11, fontWeight: 800, opacity: 0.7 }}>Scan QR</div>
          </button>
        </div>

        {/* Live now */}
        {EVENTS.filter(e => e.live).map(e => (
          <LiveEventCard key={e.id} event={e}
            onOpen={() => onOpenEvent(e.id)}
            onCamera={() => onOpenCamera(e.id)} />
        ))}

        {/* Past events label */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, margin: '20px 4px 12px' }}>
          <div className="display" style={{ fontSize: 18 }}>Memory lane</div>
          <Squiggle width={60} color="var(--grape)" />
        </div>

        {EVENTS.filter(e => !e.live).map((e, i) => (
          <PastEventCard key={e.id} event={e} idx={i} onOpen={() => onOpenEvent(e.id)} />
        ))}

        <div style={{ height: 40 }} />
      </div>
    </div>
  );
}

function LiveEventCard({ event, onOpen, onCamera }) {
  return (
    <div onClick={onOpen} className="chunk" style={{
      cursor: 'pointer', overflow: 'hidden', position: 'relative',
      background: event.bg, color: 'white', marginBottom: 4,
    }}>
      {/* live pill */}
      <div style={{ position: 'absolute', top: 14, right: 14,
        background: 'white', color: 'var(--ink)',
        border: '2px solid var(--ink)', borderRadius: 999,
        padding: '5px 10px', fontSize: 11, fontWeight: 900,
        display: 'flex', alignItems: 'center', gap: 6,
      }}>
        <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#FF3D8A', display: 'inline-block' }} className="bouncy" />
        LIVE NOW
      </div>

      <div style={{ padding: '20px 18px 16px' }}>
        <div style={{ fontSize: 48, marginBottom: 4 }}>{event.emoji}</div>
        <div className="display" style={{ fontSize: 26, lineHeight: 1.05 }}>{event.name}</div>
        <div style={{ fontSize: 13, fontWeight: 800, opacity: 0.9, marginTop: 4 }}>{event.when} · {event.photoCount} photos</div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 14 }}>
          <AvatarStack ids={event.members} size={30} />
          <button onClick={(e) => { e.stopPropagation(); onCamera(); }} style={{
            background: 'white', color: 'var(--ink)',
            border: '2px solid var(--ink)', borderRadius: 999,
            padding: '8px 14px', fontWeight: 900, fontSize: 13,
            display: 'flex', alignItems: 'center', gap: 6,
            boxShadow: '2px 2px 0 var(--ink)',
            cursor: 'pointer', fontFamily: 'inherit',
          }}>
            📸 Open camera
          </button>
        </div>
      </div>
    </div>
  );
}

function PastEventCard({ event, idx, onOpen }) {
  const tilt = idx % 2 === 0 ? '-1.5deg' : '1.5deg';
  return (
    <div onClick={onOpen} style={{
      transform: `rotate(${tilt})`, marginBottom: 14, cursor: 'pointer',
    }}>
      <div className="chunk" style={{
        display: 'flex', alignItems: 'center', gap: 14,
        padding: 12, position: 'relative',
      }}>
        <div className="tape" style={{ top: -8, left: 24, transform: 'rotate(-6deg)' }} />
        <div style={{
          width: 64, height: 64, borderRadius: 14,
          background: event.bg, border: '2.5px solid var(--ink)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 32, flexShrink: 0,
        }}>{event.emoji}</div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div className="display" style={{ fontSize: 17, lineHeight: 1.1 }}>{event.name}</div>
          <div style={{ fontSize: 12, fontWeight: 800, color: 'var(--ink-soft)', marginTop: 4 }}>
            {event.when} · {event.photoCount} 📸
          </div>
          <div style={{ marginTop: 6 }}>
            <AvatarStack ids={event.members} size={22} max={5} />
          </div>
        </div>
        <div style={{ fontSize: 22, color: 'var(--ink-soft)' }}>›</div>
      </div>
    </div>
  );
}

Object.assign(window, { HomeScreen });
