/* app-phone.jsx — phone build, no device frame, no screen jumper */

function PhoneApp() {
  useTweaks(TWEAK_DEFAULTS);
  const [screen, setScreen] = React.useState('home');
  const [activeEventId, setActiveEventId] = React.useState('aquarium');
  const [photoToView, setPhotoToView] = React.useState(null);
  const event = findEvent(activeEventId);

  const go = (s, opts = {}) => {
    if (opts.event) setActiveEventId(opts.event);
    if (opts.photo) setPhotoToView(opts.photo);
    setScreen(s);
  };

  const defaultPhoto = {
    id: 'default',
    bg: 'linear-gradient(160deg,#4FB8FF,#1E5FA8)',
    emoji: '🐠', cap: 'rainbow fish!!',
    takerId: 'me', likes: 8,
  };

  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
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
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<PhoneApp />);
