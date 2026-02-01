const RocketSticker = ({ size = 80 }: { size?: number }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 100 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="drop-shadow-2xl"
  >
    {/* Rocket body */}
    <ellipse cx="50" cy="45" rx="18" ry="35" fill="url(#rocketGradient)" />
    <ellipse cx="50" cy="45" rx="14" ry="30" fill="url(#rocketInner)" />
    
    {/* Window */}
    <circle cx="50" cy="35" r="8" fill="#1a1a2e" />
    <circle cx="50" cy="35" r="6" fill="url(#windowGradient)" />
    <circle cx="48" cy="33" r="2" fill="white" opacity="0.6" />
    
    {/* Fins */}
    <path d="M32 60 L35 75 L42 65 Z" fill="url(#finGradient)" />
    <path d="M68 60 L65 75 L58 65 Z" fill="url(#finGradient)" />
    
    {/* Flame */}
    <ellipse cx="50" cy="82" rx="10" ry="12" fill="url(#flameOuter)" />
    <ellipse cx="50" cy="80" rx="6" ry="10" fill="url(#flameInner)" />
    <ellipse cx="50" cy="78" rx="3" ry="6" fill="#fff5e6" />
    
    {/* Sparkles */}
    <circle cx="70" cy="25" r="2" fill="white" opacity="0.8" />
    <circle cx="30" cy="55" r="1.5" fill="white" opacity="0.6" />
    <circle cx="75" cy="50" r="1" fill="white" opacity="0.7" />
    
    <defs>
      <linearGradient id="rocketGradient" x1="32" y1="10" x2="68" y2="80" gradientUnits="userSpaceOnUse">
        <stop stopColor="#f8f9fa" />
        <stop offset="1" stopColor="#e9ecef" />
      </linearGradient>
      <linearGradient id="rocketInner" x1="36" y1="15" x2="64" y2="75" gradientUnits="userSpaceOnUse">
        <stop stopColor="#ffffff" />
        <stop offset="1" stopColor="#f1f3f5" />
      </linearGradient>
      <linearGradient id="windowGradient" x1="44" y1="29" x2="56" y2="41" gradientUnits="userSpaceOnUse">
        <stop stopColor="#4cc9f0" />
        <stop offset="1" stopColor="#4361ee" />
      </linearGradient>
      <linearGradient id="finGradient" x1="32" y1="60" x2="42" y2="75" gradientUnits="userSpaceOnUse">
        <stop stopColor="#f72585" />
        <stop offset="1" stopColor="#b5179e" />
      </linearGradient>
      <linearGradient id="flameOuter" x1="50" y1="70" x2="50" y2="94" gradientUnits="userSpaceOnUse">
        <stop stopColor="#f72585" />
        <stop offset="1" stopColor="#ff6b35" />
      </linearGradient>
      <linearGradient id="flameInner" x1="50" y1="70" x2="50" y2="90" gradientUnits="userSpaceOnUse">
        <stop stopColor="#ffbe0b" />
        <stop offset="1" stopColor="#fb5607" />
      </linearGradient>
    </defs>
  </svg>
);

export default RocketSticker;
