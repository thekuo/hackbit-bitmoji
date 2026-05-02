/* shared.jsx — shared components, mock data, helpers */

// ───── Mock data ─────────────────────────────────────────────
const KIDS = [
  { id: 'me',   name: 'Maya',    color: '#FF3D8A', emoji: '🦊' },
  { id: 'k2',   name: 'Theo',    color: '#4FB8FF', emoji: '🐸' },
  { id: 'k3',   name: 'Zara',    color: '#FFD23F', emoji: '🐱' },
  { id: 'k4',   name: 'Sam',     color: '#A8E635', emoji: '🦄' },
  { id: 'k5',   name: 'Iris',    color: '#8B5CF6', emoji: '🐙' },
  { id: 'k6',   name: 'Bo',      color: '#FF6B2C', emoji: '🦖' },
  { id: 'k7',   name: 'Lila',    color: '#5FE3C9', emoji: '🐢' },
  { id: 'k8',   name: 'Ren',     color: '#FF3D8A', emoji: '🐰' },
];

const EVENTS = [
  {
    id: 'aquarium',
    name: 'Aquarium Field Trip',
    emoji: '🐠',
    color: '#4FB8FF',
    bg: 'linear-gradient(135deg,#4FB8FF 0%,#5FE3C9 100%)',
    when: 'Today',
    photoCount: 47,
    members: ['k2','k3','k4','me'],
    live: true,
  },
  {
    id: 'camp',
    name: 'Pine Hollow Camp',
    emoji: '🏕️',
    color: '#A8E635',
    bg: 'linear-gradient(135deg,#A8E635 0%,#FFD23F 100%)',
    when: 'Last weekend',
    photoCount: 132,
    members: ['k5','k6','k7','me','k2'],
    live: false,
  },
  {
    id: 'birthday',
    name: "Zara's Birthday Pool Party",
    emoji: '🎂',
    color: '#FF3D8A',
    bg: 'linear-gradient(135deg,#FF3D8A 0%,#FFD23F 100%)',
    when: '2 weeks ago',
    photoCount: 89,
    members: ['k3','me','k4','k8','k7','k2'],
    live: false,
  },
  {
    id: 'museum',
    name: 'Science Museum Trip',
    emoji: '🔬',
    color: '#8B5CF6',
    bg: 'linear-gradient(135deg,#8B5CF6 0%,#FF3D8A 100%)',
    when: 'Last month',
    photoCount: 64,
    members: ['k4','k5','me','k8'],
    live: false,
  },
];

// fake "photos" — gradients + emoji that look like polaroids
const PHOTO_THEMES = [
  { bg: 'linear-gradient(160deg,#4FB8FF,#1E5FA8)', emoji: '🐠', cap: 'rainbow fish!' },
  { bg: 'linear-gradient(160deg,#5FE3C9,#0E8E73)', emoji: '🐢', cap: 'so chill' },
  { bg: 'linear-gradient(160deg,#FF3D8A,#9B1E5C)', emoji: '🪼', cap: 'glowy!' },
  { bg: 'linear-gradient(160deg,#FFD23F,#C97400)', emoji: '🐡', cap: 'puffy guy' },
  { bg: 'linear-gradient(160deg,#8B5CF6,#3D1A8C)', emoji: '🦈', cap: 'EEK' },
  { bg: 'linear-gradient(160deg,#FF6B2C,#A23800)', emoji: '🦀', cap: 'sideways' },
  { bg: 'linear-gradient(160deg,#A8E635,#3F6B0E)', emoji: '🐙', cap: '8 legs!' },
  { bg: 'linear-gradient(160deg,#5FE3C9,#4FB8FF)', emoji: '🐬', cap: 'jumpy' },
  { bg: 'linear-gradient(160deg,#FFD23F,#FF6B2C)', emoji: '🐠', cap: 'school of em' },
  { bg: 'linear-gradient(160deg,#FF3D8A,#FFD23F)', emoji: '🌟', cap: 'starfish' },
  { bg: 'linear-gradient(160deg,#4FB8FF,#8B5CF6)', emoji: '🦑', cap: 'sneaky' },
  { bg: 'linear-gradient(160deg,#FF6B2C,#FF3D8A)', emoji: '🐟', cap: 'fast!' },
];

const FILTERS = [
  { id: 'none',    name: 'Plain',     swatch: 'linear-gradient(135deg,#FFF,#EEE)' },
  { id: 'sun',     name: 'Sunshine',  swatch: 'linear-gradient(135deg,#FFD23F,#FF6B2C)' },
  { id: 'cool',    name: 'Cool Pool', swatch: 'linear-gradient(135deg,#4FB8FF,#5FE3C9)' },
  { id: 'neon',    name: 'Neon',      swatch: 'linear-gradient(135deg,#FF3D8A,#8B5CF6)' },
  { id: 'vintage', name: '80s VHS',   swatch: 'linear-gradient(135deg,#FFD1E3,#FFD23F)' },
  { id: 'bw',      name: 'Movie',     swatch: 'linear-gradient(135deg,#444,#000)' },
  { id: 'candy',   name: 'Candy',     swatch: 'linear-gradient(135deg,#FFD1E3,#A8E635)' },
];

const FACE_FX = [
  { id: 'none',    label: 'Just me',  emoji: '🙂' },
  { id: 'puppy',   label: 'Puppy',    emoji: '🐶' },
  { id: 'cat',     label: 'Kitty',    emoji: '🐱' },
  { id: 'bunny',   label: 'Bunny',    emoji: '🐰' },
  { id: 'crown',   label: 'Royal',    emoji: '👑' },
  { id: 'shades',  label: 'Cool',     emoji: '😎' },
  { id: 'mustache',label: 'Stache',   emoji: '👨‍🎤' },
  { id: 'alien',   label: 'Alien',    emoji: '👽' },
  { id: 'star',    label: 'Stars',    emoji: '🤩' },
];

const STICKERS = ['⭐','💖','🌈','🔥','✨','💫','🎉','😂','💯','🦄','🌟','⚡','🍕','🎀','💎','🤙'];

const FRAMES = [
  { id: 'none',     label: 'No frame' },
  { id: 'polaroid', label: 'Polaroid' },
  { id: 'scrap',    label: 'Scrapbook' },
  { id: 'comic',    label: 'Comic' },
  { id: 'tape',     label: 'Tape' },
];

const BACKGROUNDS = [
  { id: 'none',   label: 'Real life',  bg: null },
  { id: 'space',  label: 'Space',      bg: 'radial-gradient(ellipse at 30% 20%, #5B21B6, #0B0420)' },
  { id: 'beach',  label: 'Beach',      bg: 'linear-gradient(180deg,#4FB8FF 0%,#5FE3C9 60%,#FFD23F 100%)' },
  { id: 'jungle', label: 'Jungle',     bg: 'linear-gradient(180deg,#0E8E73 0%,#3F6B0E 100%)' },
  { id: 'candy',  label: 'Candyland',  bg: 'linear-gradient(180deg,#FFD1E3 0%,#FF3D8A 100%)' },
  { id: 'disco',  label: 'Disco',      bg: 'conic-gradient(from 0deg, #FF3D8A, #FFD23F, #A8E635, #4FB8FF, #8B5CF6, #FF3D8A)' },
];

// ───── Tiny helpers ─────────────────────────────────────────
function findKid(id) { return KIDS.find(k => k.id === id) || KIDS[0]; }
function findEvent(id) { return EVENTS.find(e => e.id === id); }

// ───── Reusable bits ────────────────────────────────────────
function Avatar({ kid, size = 32, ring = true }) {
  return (
    <div style={{
      width: size, height: size, borderRadius: '50%',
      background: kid.color,
      border: ring ? `${Math.max(2, size/16)}px solid #1B1530` : 'none',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontSize: size * 0.55, flexShrink: 0,
      boxShadow: ring ? '2px 2px 0 #1B1530' : 'none',
    }}>
      {kid.emoji}
    </div>
  );
}

function AvatarStack({ ids, size = 28, max = 4 }) {
  const shown = ids.slice(0, max);
  const extra = ids.length - shown.length;
  return (
    <div style={{ display: 'flex', alignItems: 'center' }}>
      {shown.map((id, i) => (
        <div key={id} style={{ marginLeft: i === 0 ? 0 : -8 }}>
          <Avatar kid={findKid(id)} size={size} />
        </div>
      ))}
      {extra > 0 && (
        <div style={{
          marginLeft: -8, width: size, height: size, borderRadius: '50%',
          background: 'white', border: '2px solid #1B1530',
          display:'flex', alignItems:'center', justifyContent:'center',
          fontSize: 11, fontWeight: 900,
        }}>+{extra}</div>
      )}
    </div>
  );
}

// little doodle: drawn star in SVG
function Doodle({ kind = 'star', size = 28, color = '#1B1530', style = {} }) {
  const paths = {
    star: <path d="M12 2 l2.5 6 7 .5-5.4 4.6 1.7 6.9L12 16.5 6.2 20l1.7-6.9L2.5 8.5l7-.5z" />,
    heart: <path d="M12 21s-8-5.5-8-11.5a4.5 4.5 0 0 1 8-2.8 4.5 4.5 0 0 1 8 2.8C20 15.5 12 21 12 21z" />,
    sparkle: <path d="M12 2 L13 10 L21 11 L13 12 L12 22 L11 12 L3 11 L11 10 Z" />,
    swirl: <path d="M4 12c0-4 4-8 8-8s8 4 8 8-4 4-7 4-4-2-4-3 1-2 2-2" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" />,
    bolt: <path d="M13 2 L4 14 L11 14 L9 22 L20 10 L13 10 Z" />,
  };
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color} style={style}>
      {paths[kind]}
    </svg>
  );
}

// scribble: lil hand-drawn squiggly underline
function Squiggle({ width = 80, color = '#FF3D8A' }) {
  return (
    <svg width={width} height="10" viewBox="0 0 80 10" style={{ display: 'block' }}>
      <path d="M2 6 Q 10 1, 18 5 T 38 6 T 58 5 T 78 6"
            fill="none" stroke={color} strokeWidth="3" strokeLinecap="round"/>
    </svg>
  );
}

// chunky icon button
function IconBtn({ icon, label, onClick, bg = 'white', size = 48 }) {
  return (
    <button onClick={onClick} title={label} style={{
      width: size, height: size, borderRadius: '50%',
      border: '3px solid #1B1530', background: bg,
      boxShadow: '3px 3px 0 #1B1530',
      fontSize: size * 0.45, cursor: 'pointer',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: 0,
    }}>
      <span>{icon}</span>
    </button>
  );
}

Object.assign(window, {
  KIDS, EVENTS, PHOTO_THEMES, FILTERS, FACE_FX, STICKERS, FRAMES, BACKGROUNDS,
  findKid, findEvent,
  Avatar, AvatarStack, Doodle, Squiggle, IconBtn,
});
