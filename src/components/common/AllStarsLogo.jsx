import React from 'react';

export const AllStarsLogo = ({ 
  size = 'md', 
  className = '',
  imgClassName = '',
  showText = false,
  textClassName = '',
  inverted = false
}) => {
  const sizeMap = {
    sm: 'h-9 sm:h-11 w-auto max-w-[100px] sm:max-w-[130px]',
    md: 'h-11 sm:h-14 md:h-16 lg:h-18 w-auto max-w-[130px] sm:max-w-[170px] md:max-w-[210px]',
    lg: 'h-16 sm:h-22 md:h-26 w-auto max-w-[180px] sm:max-w-[230px] md:max-w-[280px]',
    xl: 'h-22 sm:h-32 md:h-40 w-auto max-w-[220px] sm:max-w-[300px] md:max-w-[360px]'
  };

  const textSizeMap = {
    sm: 'text-sm sm:text-base font-black',
    md: 'text-base sm:text-xl md:text-2xl font-black',
    lg: 'text-xl sm:text-2xl md:text-3xl font-black',
    xl: 'text-2xl sm:text-3xl md:text-4xl font-black'
  };

  const currentSize = imgClassName || sizeMap[size] || sizeMap.md;
  const currentTextSize = textSizeMap[size] || textSizeMap.md;

  const filterClass = inverted 
    ? 'brightness-0 invert drop-shadow-[0_2px_10px_rgba(34,197,94,0.35)]' 
    : 'dark:brightness-0 dark:invert drop-shadow-sm';

  const textColorClass = inverted
    ? 'text-white'
    : 'text-slate-900 dark:text-white';

  return (
    <div className={`inline-flex items-center gap-2.5 sm:gap-3 group select-none ${className}`}>
      <img
        src="/assets/images/all_stars_arena_logo.png"
        alt="All Stars Arena Logo"
        width={180}
        height={72}
        decoding="async"
        className={`${currentSize} object-contain transition-transform duration-200 group-hover:scale-105 ${filterClass}`}
        onError={(e) => {
          e.currentTarget.onerror = null;
          e.currentTarget.src = '/all_stars_arena_logo.png';
        }}
      />
      {showText && (
        <span className={`${currentTextSize} tracking-tight ${textColorClass} whitespace-nowrap group-hover:text-sport-500 dark:group-hover:text-sport-400 transition-colors ${textClassName}`}>
          All Stars Arena
        </span>
      )}
    </div>
  );
};

export default AllStarsLogo;
