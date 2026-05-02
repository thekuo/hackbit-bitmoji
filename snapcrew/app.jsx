/* app.jsx — main app + navigation */

const SCREENS = ['home','create','join','camera','viewer','gallery','share','profile'];

function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const [screen, setScreen] = React.useState('home');
  const [activeEventId, setActiveEventId] = React.useState('aquarium');
  const [photoToView, setPhotoToView] = React.useState(null);
  const event = findEvent(activeEventId);

  const go = (s, opts = {}) => {
    if (opts.event) setActiveEventId(opts.event);
    if (opts.photo) setPhotoToView(opts.photo);
    setScreen(s);
  };

  // a default photo for viewer if none supplied
  const defaultPhoto = {
    id: 'default',
    bg: 'linear-gradient(160deg,#4FB8FF,#1E5FA8)',
    emoji: '🐠', cap: 'rainbow fish!!',
    takerId: 'me', likes: 8,
  };

  return (
    <>
      <IOSDevice width={402} height={874}>
        {screen === 'home' && (
          <HomeScreen
            onOpenEvent={(id) => go('gallery', { event: id })}
            onOpenCamera={(id) => go('camera', { event: id })}
            onCreate={() => go('create')}
            onJoin={() => go('join')}
            onProfile={() => go('profile')}
          />
        )}
        {screen === 'create' && (
          <CreateEventScreen
            onBack={() => go('home')}
            onCreated={() => go('camera', { event: 'aquarium' })}
          />
        )}
        {screen === 'join' && (
          <JoinEventScreen
            onBack={() => go('home')}
            onJoined={() => go('camera', { event: 'aquarium' })}
          />
        )}
        {screen === 'camera' && (
          <CameraScreen
            event={event}
            onBack={() => go('gallery')}
            onCaptured={() => go('viewer', { photo: defaultPhoto })}
            onGallery={() => go('gallery')}
          />
        )}
        {screen === 'viewer' && (
          <PhotoViewerScreen
            photo={photoToView || defaultPhoto}
            onBack={() => go('gallery')}
            onShare={() => go('share')}
          />
        )}
        {screen === 'gallery' && (
          <GalleryScreen
            event={event}
            onBack={() => go('home')}
            onOpenPhoto={(p) => go('viewer', { photo: p })}
            onCamera={() => go('camera')}
            onShare={() => go('share')}
          />
        )}
        {screen === 'share' && (
          <ShareScreen
            event={event}
            onBack={() => go('gallery')}
            onSent={() => go('gallery')}
          />
        )}
        {screen === 'profile' && (
          <ProfileScreen onBack={() => go('home')} />
        )}
      </IOSDevice>

      {/* Floating screen jumper (always visible, outside frame) */}
      <ScreenJumper screen={screen} onJump={go} />

      <TweaksPanel>
        <TweakSection label="Navigation" />
        <TweakSelect
          label="Screen"
          value={screen}
          options={SCREENS}
          onChange={(v) => go(v)}
        />
        <TweakSelect
          label="Active event"
          value={activeEventId}
          options={EVENTS.map(e => e.id)}
          onChange={(v) => setActiveEventId(v)}
        />
      </TweaksPanel>
    </>
  );
}

function ScreenJumper({ screen, onJump }) {
  const items = [
    { id: 'home', icon: '🏠', label: 'Home' },
    { id: 'create', icon: '🎤', label: 'Create' },
    { id: 'join', icon: '📱', label: 'Join' },
    { id: 'camera', icon: '📸', label: 'Camera' },
    { id: 'viewer', icon: '🖼', label: 'Photo' },
    { id: 'gallery', icon: '▦', label: 'Gallery' },
    { id: 'share', icon: '📤', label: 'Share' },
    { id: 'profile', icon: '🦊', label: 'Me' },
  ];
  return (
    <div style={{
      position: 'fixed', bottom: 18, left: '50%', transform: 'translateX(-50%)',
      display: 'flex', gap: 6, padding: 6,
      background: 'rgba(255,255,255,0.95)',
      border: '2.5px solid var(--ink)', borderRadius: 999,
      boxShadow: '4px 4px 0 var(--ink)',
      zIndex: 999, maxWidth: '94vw', overflowX: 'auto',
      backdropFilter: 'blur(12px)',
    }} className="no-scroll">
      {items.map(it => {
        const on = screen === it.id;
        return (
          <button key={it.id} onClick={() => onJump(it.id)} style={{
            display: 'flex', alignItems: 'center', gap: 6,
            padding: '8px 14px', borderRadius: 999, border: 'none',
            background: on ? 'var(--ink)' : 'transparent',
            color: on ? 'white' : 'var(--ink)',
            fontWeight: 900, fontSize: 13, cursor: 'pointer',
            whiteSpace: 'nowrap',
          }}>
            <span style={{ fontSize: 16 }}>{it.icon}</span>
            <span>{it.label}</span>
          </button>
        );
      })}
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
