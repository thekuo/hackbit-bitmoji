/* screen-gallery.jsx — event gallery showing all photos from an event */

function GalleryScreen({ event, onBack, onOpenPhoto, onCamera, onShare }) {
  const [view, setView] = React.useState('wall'); // wall | grid

  // build a stable photo list for the event
  const photos = React.useMemo(() => {
    const out = [];
    const N = Math.min(event.photoCount, 18);
    for (let i = 0; i < N; i++) {
      const t = PHOTO_THEMES[i % PHOTO_THEMES.length];
      const taker = event.members[i % event.members.length];
      out.push({
        id: `${event.id}-${i}`,
        ...t,
        takerId: taker,
        likes: 1 + ((i * 7) % 12),
      });
    }
    return out;
  }, [event.id]);

  return (
    <div className="screen paper-bg">
      {/* hero header */}
      <div style={{
        background: event.bg, color: 'var(--ink)',
        padding: '54px 18px 22px', position: 'relative',
        borderBottom: '3px solid var(--ink)',
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <button onClick={onBack} style={{
            width: 38, height: 38, borderRadius: '50%',
            background: 'white', border: '2.5px solid var(--ink)',
            color: 'var(--ink)', fontSize: 18, fontWeight: 900, cursor: 'pointer',
            boxShadow: '2px 2px 0 var(--ink)',
          }}>←</button>
          <button onClick={onShare} className="chip" style={{ background: 'white' }}>
            📤 Share to family
          </button>
        </div>
        <div style={{ marginTop: 14, display: 'flex', alignItems: 'flex-end', gap: 12 }}>
          <div style={{ fontSize: 56 }} className="bouncy">{event.emoji}</div>
          <div>
            <div className="display" style={{ fontSize: 28, lineHeight: 1, color: 'white', textShadow: '3px 3px 0 var(--ink)' }}>
              {event.name}
            </div>
            <div style={{ fontSize: 13, fontWeight: 800, color: 'white', marginTop: 6 }}>
              {event.when} · {event.photoCount} photos
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 14 }}>
          <AvatarStack ids={event.members} size={30} max={6} />
          <div style={{ display: 'flex', gap: 4, background: 'rgba(255,255,255,0.4)', borderRadius: 999, padding: 3, border: '2px solid var(--ink)' }}>
            <button onClick={() => setView('wall')} style={{
              border: 'none', borderRadius: 999, padding: '6px 12px',
              background: view === 'wall' ? 'white' : 'transparent', cursor: 'pointer',
              fontSize: 12, fontWeight: 900, color: 'var(--ink)',
            }}>📌 Wall</button>
            <button onClick={() => setView('grid')} style={{
              border: 'none', borderRadius: 999, padding: '6px 12px',
              background: view === 'grid' ? 'white' : 'transparent', cursor: 'pointer',
              fontSize: 12, fontWeight: 900, color: 'var(--ink)',
            }}>▦ Grid</button>
          </div>
        </div>
      </div>

      <div className="screen-scroll no-scroll" style={{ padding: '14px 14px 130px' }}>
        {view === 'wall' ? (
          <ScrapbookWall photos={photos} onOpenPhoto={onOpenPhoto} />
        ) : (
          <PhotoGrid photos={photos} onOpenPhoto={onOpenPhoto} />
        )}
      </div>

      {/* floating camera FAB */}
      <button onClick={onCamera} style={{
        position: 'absolute', bottom: 28, left: '50%', transform: 'translateX(-50%)',
        width: 70, height: 70, borderRadius: '50%',
        border: '4px solid white', cursor: 'pointer',
        background: 'radial-gradient(circle at 30% 30%, #FFD23F, #FF3D8A 70%, #8B5CF6)',
        boxShadow: '0 0 0 3px var(--ink), 5px 5px 0 var(--ink)',
        fontSize: 30,
      }}>📸</button>
    </div>
  );
}

function ScrapbookWall({ photos, onOpenPhoto }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {[0,1,2,3,4,5].map(row => {
        const slice = photos.slice(row * 3, row * 3 + 3);
        if (slice.length === 0) return null;
        return (
          <div key={row} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', flexWrap: 'wrap', justifyContent: row % 2 === 0 ? 'flex-start' : 'flex-end' }}>
            {slice.map((p, i) => (
              <ScrapPhoto key={p.id} photo={p} idx={row * 3 + i} onOpen={() => onOpenPhoto(p)} />
            ))}
          </div>
        );
      })}
    </div>
  );
}

function ScrapPhoto({ photo, idx, onOpen }) {
  const tilts = ['-3deg','2deg','-2deg','4deg','-1deg','3deg'];
  const sizes = [
    { w: 100, h: 110 }, { w: 130, h: 100 }, { w: 110, h: 130 },
  ];
  const sz = sizes[idx % sizes.length];
  const taker = findKid(photo.takerId);

  return (
    <div onClick={onOpen} style={{
      transform: `rotate(${tilts[idx % tilts.length]})`, cursor: 'pointer',
      position: 'relative',
    }}>
      {idx % 3 === 0 && <div className="tape" style={{ top: -8, left: 14, transform: 'rotate(-8deg)', zIndex: 2 }} />}
      <div style={{
        background: 'white', padding: 6, paddingBottom: 18,
        border: '2.5px solid var(--ink)', borderRadius: 6,
        boxShadow: '3px 3px 0 var(--ink)',
      }}>
        <div style={{
          width: sz.w, height: sz.h, borderRadius: 3,
          background: photo.bg, display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: sz.h * 0.55,
        }}>
          {photo.emoji}
        </div>
        <div style={{
          position: 'absolute', bottom: 2, left: 6, right: 6,
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        }}>
          <span style={{ fontSize: 13 }}>{taker.emoji}</span>
          <span style={{ fontSize: 10, fontWeight: 900, color: 'var(--ink)' }}>❤ {photo.likes}</span>
        </div>
      </div>
    </div>
  );
}

function PhotoGrid({ photos, onOpenPhoto }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 6 }}>
      {photos.map(p => (
        <div key={p.id} onClick={() => onOpenPhoto(p)} style={{
          aspectRatio: '1', borderRadius: 10, cursor: 'pointer',
          background: p.bg, border: '2px solid var(--ink)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 36, position: 'relative',
        }}>
          {p.emoji}
          <div style={{
            position: 'absolute', bottom: 4, right: 4,
            background: 'rgba(255,255,255,0.95)', borderRadius: 6,
            padding: '1px 5px', fontSize: 10, fontWeight: 900, color: 'var(--ink)',
          }}>❤ {p.likes}</div>
        </div>
      ))}
    </div>
  );
}

Object.assign(window, { GalleryScreen });
