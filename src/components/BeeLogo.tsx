import React from 'react';

interface BxoOfficialLogoProps {
  className?: string;
  sizes?: string;
}

export const BxoOfficialLogo: React.FC<BxoOfficialLogoProps> = ({
  className = 'h-8 w-auto',
  sizes = '(max-width: 640px) 160px, 320px',
}) => {
  return (
    <picture className="inline-flex items-center shrink-0">
      <source
        type="image/webp"
        srcSet="/assets/aistudio/bxo-logo-320_343fdc12.webp 320w, /assets/aistudio/bxo-logo-640_af72be72.webp 640w, /assets/aistudio/bxo-logo-1000_613bdec2.webp 1000w"
        sizes={sizes}
      />
      <img
        src="/assets/aistudio/bxo-logo_b34b58fa.png"
        alt="BXO Boxing"
        referrerPolicy="no-referrer"
        className={`object-contain ${className}`}
      />
    </picture>
  );
};

export const BxoIconMark: React.FC<{ className?: string }> = ({
  className = 'w-6 h-6',
}) => {
  return (
    <img
      src="/assets/aistudio/icon-192_dc5ccaa8.png"
      alt=""
      aria-hidden="true"
      referrerPolicy="no-referrer"
      className={`object-contain shrink-0 ${className}`}
    />
  );
};
