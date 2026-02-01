import { ReactNode } from "react";

interface StickerProps {
  children: ReactNode;
  className?: string;
  rotate?: number;
  delay?: "none" | "delayed" | "slow";
}

const Sticker = ({ children, className = "", rotate = 0, delay = "none" }: StickerProps) => {
  const floatClass = delay === "delayed" ? "floating-delayed" : delay === "slow" ? "floating-slow" : "floating";
  
  return (
    <div
      className={`sticker ${floatClass} ${className}`}
      style={{ transform: `rotate(${rotate}deg)` }}
    >
      {children}
    </div>
  );
};

export default Sticker;
