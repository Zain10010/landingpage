const BrainSticker = ({ size = 80 }: { size?: number }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 100 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="drop-shadow-2xl"
  >
    {/* Brain shape */}
    <path
      d="M50 85 C25 85 15 65 15 50 C15 30 30 15 50 15 C70 15 85 30 85 50 C85 65 75 85 50 85"
      fill="url(#brainGradient)"
    />
    
    {/* Brain folds */}
    <path
      d="M30 45 Q40 35 50 45 Q60 55 70 45"
      stroke="url(#foldGradient)"
      strokeWidth="3"
      fill="none"
      strokeLinecap="round"
    />
    <path
      d="M25 55 Q35 50 45 55 Q55 60 65 55 Q75 50 80 55"
      stroke="url(#foldGradient)"
      strokeWidth="2.5"
      fill="none"
      strokeLinecap="round"
    />
    <path
      d="M30 65 Q45 60 50 65 Q55 70 70 65"
      stroke="url(#foldGradient)"
      strokeWidth="2"
      fill="none"
      strokeLinecap="round"
    />
    
    {/* Neural connections - animated */}
    <circle cx="35" cy="40" r="3" fill="#4cc9f0">
      <animate attributeName="opacity" values="0.4;1;0.4" dur="2s" repeatCount="indefinite" />
    </circle>
    <circle cx="65" cy="42" r="3" fill="#f72585">
      <animate attributeName="opacity" values="1;0.4;1" dur="2s" repeatCount="indefinite" />
    </circle>
    <circle cx="50" cy="55" r="2.5" fill="#7209b7">
      <animate attributeName="opacity" values="0.6;1;0.6" dur="1.5s" repeatCount="indefinite" />
    </circle>
    <circle cx="40" cy="70" r="2" fill="#4361ee">
      <animate attributeName="opacity" values="1;0.5;1" dur="1.8s" repeatCount="indefinite" />
    </circle>
    <circle cx="60" cy="68" r="2" fill="#4cc9f0">
      <animate attributeName="opacity" values="0.5;1;0.5" dur="2.2s" repeatCount="indefinite" />
    </circle>
    
    {/* Sparkles */}
    <circle cx="25" cy="30" r="2" fill="white" opacity="0.8" />
    <circle cx="78" cy="35" r="1.5" fill="white" opacity="0.6" />
    <circle cx="80" cy="70" r="1" fill="white" opacity="0.7" />
    
    <defs>
      <linearGradient id="brainGradient" x1="15" y1="15" x2="85" y2="85" gradientUnits="userSpaceOnUse">
        <stop stopColor="#f72585" />
        <stop offset="0.5" stopColor="#7209b7" />
        <stop offset="1" stopColor="#4361ee" />
      </linearGradient>
      <linearGradient id="foldGradient" x1="25" y1="45" x2="75" y2="65" gradientUnits="userSpaceOnUse">
        <stop stopColor="#ffffff" stopOpacity="0.4" />
        <stop offset="1" stopColor="#ffffff" stopOpacity="0.2" />
      </linearGradient>
    </defs>
  </svg>
);

export default BrainSticker;
