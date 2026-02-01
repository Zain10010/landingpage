const LightningSticker = ({ size = 70 }: { size?: number }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 100 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="drop-shadow-2xl"
  >
    <path
      d="M60 5 L25 50 L45 50 L35 95 L75 45 L55 45 L65 5 Z"
      fill="url(#lightningGradient)"
    />
    <path
      d="M58 12 L30 48 L47 48 L38 88 L70 48 L53 48 L62 12 Z"
      fill="url(#lightningInner)"
      opacity="0.7"
    />
    
    {/* Glow effect */}
    <ellipse cx="50" cy="50" rx="25" ry="40" fill="url(#lightningGlow)" opacity="0.3" />
    
    <defs>
      <linearGradient id="lightningGradient" x1="25" y1="5" x2="75" y2="95" gradientUnits="userSpaceOnUse">
        <stop stopColor="#4cc9f0" />
        <stop offset="1" stopColor="#4361ee" />
      </linearGradient>
      <linearGradient id="lightningInner" x1="30" y1="12" x2="70" y2="88" gradientUnits="userSpaceOnUse">
        <stop stopColor="#ffffff" />
        <stop offset="1" stopColor="#4cc9f0" />
      </linearGradient>
      <radialGradient id="lightningGlow" cx="50" cy="50" r="1" gradientUnits="userSpaceOnUse">
        <stop stopColor="#4cc9f0" />
        <stop offset="1" stopColor="#4cc9f0" stopOpacity="0" />
      </radialGradient>
    </defs>
  </svg>
);

export default LightningSticker;
