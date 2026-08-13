import React from 'react';
import colorLogoImg from '../assets/images/regenerated_image_1786599583773.png';
import monoLogoImg from '../assets/images/regenerated_image_1786599585867.png';

interface LogoProps {
  variant?: 'light' | 'dark' | 'mono';
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  showTagline?: boolean;
}

export const Logo: React.FC<LogoProps> = ({
  variant = 'light',
  className = '',
  size = 'md',
}) => {
  const isMono = variant === 'mono';

  // Size configurations
  const heightClass =
    size === 'sm' ? 'h-10 sm:h-12' :
    size === 'lg' ? 'h-20 sm:h-28' :
    'h-14 sm:h-20';

  // Selected image asset
  const logoSrc = isMono ? monoLogoImg : colorLogoImg;

  return (
    <div className={`inline-flex items-center select-none dark-logo-adapt ${className}`}>
      <img
        src={logoSrc}
        alt="Zimozi ShootFlow"
        className={`${heightClass} w-auto object-contain transition-transform hover:scale-[1.02]`}
      />
    </div>
  );
};
