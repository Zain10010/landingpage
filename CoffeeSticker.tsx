const CoffeeSticker = ({ size = 70 }: { size?: number }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 100 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="drop-shadow-2xl"
  >
    {/* Saucer */}
    <ellipse cx="45" cy="88" rx="35" ry="8" fill="#8B7355" />
    <ellipse cx="45" cy="86" rx="32" ry="6" fill="#A0826D" />
    
    {/* Cup body */}
    <path
      d="M20 40 L25 80 C25 85 35 90 50 90 C65 90 75 85 75 80 L80 40 Z"
      fill="url(#cupGradient)"
    />
    <ellipse cx="50" cy="40" rx="30" ry="10" fill="#f5f5f5" />
    
    {/* Coffee */}
    <ellipse cx="50" cy="42" rx="26" ry="8" fill="url(#coffeeGradient)" />
    
    {/* Handle */}
    <path
      d="M75 50 C90 50 95 60 90 70 C87 77 80 78 75 75"
      stroke="url(#cupGradient)"
      strokeWidth="8"
      fill="none"
      strokeLinecap="round"
    />
    
    {/* Steam */}
    <path d="M35 25 Q38 15 35 5" stroke="white" strokeWidth="2" fill="none" opacity="0.6" strokeLinecap="round">
      <animate attributeName="d" values="M35 25 Q38 15 35 5;M35 25 Q32 15 35 5;M35 25 Q38 15 35 5" dur="2s" repeatCount="indefinite" />
    </path>
    <path d="M50 22 Q53 12 50 2" stroke="white" strokeWidth="2" fill="none" opacity="0.5" strokeLinecap="round">
      <animate attributeName="d" values="M50 22 Q53 12 50 2;M50 22 Q47 12 50 2;M50 22 Q53 12 50 2" dur="2.3s" repeatCount="indefinite" />
    </path>
    <path d="M65 25 Q68 15 65 5" stroke="white" strokeWidth="2" fill="none" opacity="0.4" strokeLinecap="round">
      <animate attributeName="d" values="M65 25 Q68 15 65 5;M65 25 Q62 15 65 5;M65 25 Q68 15 65 5" dur="2.6s" repeatCount="indefinite" />
    </path>
    
    <defs>
      <linearGradient id="cupGradient" x1="20" y1="40" x2="80" y2="90" gradientUnits="userSpaceOnUse">
        <stop stopColor="#ffffff" />
        <stop offset="1" stopColor="#e0e0e0" />
      </linearGradient>
      <linearGradient id="coffeeGradient" x1="24" y1="34" x2="76" y2="50" gradientUnits="userSpaceOnUse">
        <stop stopColor="#6F4E37" />
        <stop offset="1" stopColor="#4A3728" />
      </linearGradient>
    </defs>
  </svg>
);

export default CoffeeSticker;
