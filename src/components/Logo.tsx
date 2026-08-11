import React from 'react';

interface LogoProps {
  variant?: 'light' | 'dark';
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  showTagline?: boolean;
}

export const Logo: React.FC<LogoProps> = ({
  variant = 'light',
  className = '',
  size = 'md'
}) => {
  const isDark = variant === 'dark';

  const logoImgUrl = isDark
    ? 'https://lh3.googleusercontent.com/aida-public/AB6AXuBK_8GDhQDQ1eULn5t9ogMNfNDxZxKAUiEHOyZ1jursYb0YBJQ-WBZoaFWE_t7PZz3MLKJwHUT3Xh60mKkRxP2-5Mm7twpBYzYSzkFWr6zAcuABWBpEE2Z-3tEQSgcb3RFbhXfucqY0pImfzlbME7RhF858mwYLy6GOW2dVCdGRjVYM3xQIqWC7_lOLUKtEqaYeHN8ew6Gy06ANgguVnXGfYBho93z5UvVtnfyHns2jzdNdKAmczKHVSDaH7AqhXnYNE-EZckAfx3jue8o'
    : 'https://lh3.googleusercontent.com/aida/AP1WRLsgS1QOMj2oxwSpQWyrWSPbFAhrxqY1G22Fc_x1fD1G0e151DYYi85yCPFfRJmATIMtBN86rvAU6M1SjgGpb80g8cMPvNt0o1xGs-IUoRFmGmKnj7raCALHn2-IlYcXjDclVX-pqLkmyp8-UYnZP1rirMpN2MT939W-XxdmmngH_xD8n-OJ-I61QeJhran-7JNiStBRQ3g4yNcfI0EQ9XmIIzIQRlZlUC8AMkEYRu7cp0rg9BpN4ULQN5MKCy6U7xatXLs7BJG7LLI';

  // Very big, bold, and prominent logo size styling
  const sizeClasses = 
    size === 'sm' ? 'h-11 sm:h-14' :
    size === 'lg' ? 'h-20 sm:h-28 lg:h-32' :
    'h-14 sm:h-20 max-h-24';

  return (
    <div className={`inline-flex items-center ${className}`}>
      <img
        src={logoImgUrl}
        alt="Zimozi ShootFlow"
        referrerPolicy="no-referrer"
        className={`w-auto object-contain transition-transform hover:scale-105 ${sizeClasses} ${
          isDark ? 'invert brightness-200' : ''
        }`}
      />
    </div>
  );
};


