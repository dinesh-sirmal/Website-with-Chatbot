// Flat, travel-poster style scenes used in place of photography.
// Each scene shares the same palette so the whole site feels like
// one consistent set of postcards.

const PALETTE = {
  sky: '#1F3D5C',
  paper: '#F7F1E4',
  gold: '#E0A951',
  brick: '#C1502E',
  sage: '#7E9181',
  ink: '#1E2A30',
};

function Mountains() {
  return (
    <>
      <rect width="400" height="250" fill={PALETTE.sky} />
      <circle cx="320" cy="60" r="34" fill={PALETTE.gold} />
      <polygon points="0,250 120,90 220,250" fill={PALETTE.sage} />
      <polygon points="140,250 260,60 400,250" fill={PALETTE.ink} opacity="0.85" />
      <polygon points="90,250 150,150 210,250" fill={PALETTE.paper} opacity="0.9" />
      <polygon points="230,250 280,160 330,250" fill={PALETTE.paper} opacity="0.7" />
    </>
  );
}

function Coast() {
  return (
    <>
      <rect width="400" height="250" fill={PALETTE.gold} />
      <circle cx="70" cy="60" r="36" fill={PALETTE.paper} />
      <rect y="150" width="400" height="100" fill={PALETTE.sky} />
      <path d="M0,150 Q100,120 200,150 T400,150 V250 H0 Z" fill={PALETTE.sage} />
      <path d="M0,190 Q100,170 200,190 T400,190 V250 H0 Z" fill={PALETTE.paper} opacity="0.5" />
    </>
  );
}

function City() {
  return (
    <>
      <rect width="400" height="250" fill={PALETTE.ink} />
      <circle cx="330" cy="50" r="28" fill={PALETTE.gold} />
      <rect x="20" y="100" width="50" height="150" fill={PALETTE.brick} />
      <rect x="90" y="60" width="60" height="190" fill={PALETTE.sage} />
      <rect x="170" y="130" width="45" height="120" fill={PALETTE.paper} />
      <rect x="230" y="80" width="55" height="170" fill={PALETTE.brick} opacity="0.85" />
      <rect x="300" y="150" width="80" height="100" fill={PALETTE.sage} opacity="0.8" />
    </>
  );
}

function Forest() {
  return (
    <>
      <rect width="400" height="250" fill={PALETTE.paper} />
      <rect y="180" width="400" height="70" fill={PALETTE.sage} />
      <polygon points="60,180 100,90 140,180" fill={PALETTE.sky} />
      <polygon points="150,180 200,70 250,180" fill={PALETTE.ink} />
      <polygon points="260,180 300,100 340,180" fill={PALETTE.sky} opacity="0.8" />
      <circle cx="60" cy="50" r="24" fill={PALETTE.gold} />
    </>
  );
}

function Desert() {
  return (
    <>
      <rect width="400" height="250" fill={PALETTE.brick} />
      <circle cx="80" cy="60" r="38" fill={PALETTE.paper} />
      <path d="M0,180 Q120,120 240,180 T400,170 V250 H0 Z" fill={PALETTE.gold} />
      <rect x="300" y="120" width="14" height="60" fill={PALETTE.sage} />
      <rect x="290" y="100" width="10" height="40" fill={PALETTE.sage} />
      <rect x="316" y="110" width="10" height="50" fill={PALETTE.sage} />
    </>
  );
}

const SCENES = {
  mountains: Mountains,
  coast: Coast,
  city: City,
  forest: Forest,
  desert: Desert,
};

export default function PostcardArt({ scene = 'mountains', className = '' }) {
  const Scene = SCENES[scene] || Mountains;
  return (
    <svg
      viewBox="0 0 400 250"
      className={className}
      role="img"
      aria-label={`${scene} illustration`}
      preserveAspectRatio="xMidYMid slice"
    >
      <Scene />
    </svg>
  );
}
