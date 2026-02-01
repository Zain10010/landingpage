const CodeSticker = ({ size = 80 }: { size?: number }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 100 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="drop-shadow-2xl"
  >
    {/* Background */}
    <rect x="10" y="15" width="80" height="70" rx="12" fill="url(#codeBg)" />
    <rect x="14" y="19" width="72" height="62" rx="8" fill="#1a1a2e" />
    
    {/* Top bar */}
    <circle cx="24" cy="28" r="4" fill="#ff6b6b" />
    <circle cx="36" cy="28" r="4" fill="#ffd93d" />
    <circle cx="48" cy="28" r="4" fill="#6bcb77" />
    
    {/* Code lines */}
    <rect x="22" y="40" width="20" height="4" rx="2" fill="#4cc9f0" />
    <rect x="46" y="40" width="30" height="4" rx="2" fill="#f72585" opacity="0.7" />
    
    <rect x="28" y="50" width="35" height="4" rx="2" fill="#7209b7" opacity="0.8" />
    <rect x="67" y="50" width="12" height="4" rx="2" fill="#4cc9f0" />
    
    <rect x="28" y="60" width="15" height="4" rx="2" fill="#4361ee" opacity="0.9" />
    <rect x="47" y="60" width="25" height="4" rx="2" fill="#f72585" opacity="0.6" />
    
    <rect x="22" y="70" width="25" height="4" rx="2" fill="#4cc9f0" opacity="0.8" />
    
    {/* Cursor blink */}
    <rect x="51" y="68" width="2" height="8" rx="1" fill="#4cc9f0">
      <animate attributeName="opacity" values="1;0;1" dur="1s" repeatCount="indefinite" />
    </rect>
    
    <defs>
      <linearGradient id="codeBg" x1="10" y1="15" x2="90" y2="85" gradientUnits="userSpaceOnUse">
        <stop stopColor="#667eea" />
        <stop offset="1" stopColor="#764ba2" />
      </linearGradient>
    </defs>
  </svg>
);

export default CodeSticker;
