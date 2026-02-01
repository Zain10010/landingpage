const HeartSticker = ({ size = 60 }: { size?: number }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 100 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="drop-shadow-2xl"
  >
    <path
      d="M50 88 C20 60 8 40 20 25 C32 10 50 20 50 35 C50 20 68 10 80 25 C92 40 80 60 50 88"
      fill="url(#heartGradient)"
    />
    <path
      d="M50 80 C28 58 18 42 28 30 C38 18 50 26 50 38 C50 26 62 18 72 30 C82 42 72 58 50 80"
      fill="url(#heartInner)"
      opacity="0.5"
    />
    
    {/* Shine */}
    <ellipse cx="30" cy="35" rx="8" ry="6" fill="white" opacity="0.4" transform="rotate(-20 30 35)" />
    
    <defs>
      <linearGradient id="heartGradient" x1="8" y1="10" x2="92" y2="88" gradientUnits="userSpaceOnUse">
        <stop stopColor="#f72585" />
        <stop offset="1" stopColor="#b5179e" />
      </linearGradient>
      <linearGradient id="heartInner" x1="18" y1="18" x2="82" y2="80" gradientUnits="userSpaceOnUse">
        <stop stopColor="#ffffff" />
        <stop offset="1" stopColor="#f72585" />
      </linearGradient>
    </defs>
  </svg>
);

export default HeartSticker;
