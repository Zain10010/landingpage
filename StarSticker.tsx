const StarSticker = ({ size = 60 }: { size?: number }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 100 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="drop-shadow-2xl"
  >
    <path
      d="M50 5 L61 39 L97 39 L68 61 L79 95 L50 73 L21 95 L32 61 L3 39 L39 39 Z"
      fill="url(#starGradient)"
    />
    <path
      d="M50 15 L58 38 L82 38 L62 54 L70 77 L50 63 L30 77 L38 54 L18 38 L42 38 Z"
      fill="url(#starInner)"
      opacity="0.6"
    />
    
    {/* Sparkle */}
    <circle cx="50" cy="45" r="4" fill="white" opacity="0.8" />
    
    <defs>
      <linearGradient id="starGradient" x1="3" y1="5" x2="97" y2="95" gradientUnits="userSpaceOnUse">
        <stop stopColor="#ffd93d" />
        <stop offset="1" stopColor="#ff9f1c" />
      </linearGradient>
      <linearGradient id="starInner" x1="18" y1="15" x2="82" y2="77" gradientUnits="userSpaceOnUse">
        <stop stopColor="#ffffff" />
        <stop offset="1" stopColor="#ffd93d" />
      </linearGradient>
    </defs>
  </svg>
);

export default StarSticker;
