import React from "react";

interface LogoProps {
  className?: string;
  size?: number;
}

export const RexVpnLogo: React.FC<LogoProps> = ({ className = "w-8 h-8", size }) => {
  return (
    <img
      src="/assets/aistudio/Artboard_1__1__92bb07a9.png"
      alt="RexVPN Logo"
      width={size}
      height={size}
      className={`object-contain select-none ${size ? "" : className}`}
    />
  );
};

// Backwards-compatible alias
export const MVPNLogo = RexVpnLogo;

