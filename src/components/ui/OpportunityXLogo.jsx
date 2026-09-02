import { useTheme, THEMES } from '../../context/ThemeContext';

export default function OpportunityXLogo({
  variant = 'icon', // 'icon' | 'master' | 'logo'
  className = 'h-8 w-8',
  alt = 'OpportunityX Official Logo',
}) {
  const { theme } = useTheme();

  let src;

  if (theme === THEMES.LIGHT) {
    src = '/brand/icon/light/opportunityx-icon-light.png';
  } else if (theme === THEMES.MONOCHROMATIC) {
    src = '/brand/icon/monochrome/opportunityx-icon-monochrome.png';
  } else {
    src = '/brand/icon/dark/opportunityx-icon-dark.png';
  }

  // If explicitly requesting the raw master board
  if (variant === 'raw-master') {
    if (theme === THEMES.LIGHT) {
      src = '/brand/masters/master-logo-light.png';
    } else if (theme === THEMES.MONOCHROMATIC) {
      src = '/brand/masters/master-logo-monochrome.png';
    } else {
      src = '/brand/masters/master-logo-dark.png';
    }
  }

  return (
    <img
      src={src}
      alt={alt}
      className={`object-contain transition-all duration-200 select-none ${className}`}
      loading="lazy"
    />
  );
}
