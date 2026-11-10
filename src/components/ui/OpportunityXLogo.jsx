import { useTheme, THEMES } from '../../context/ThemeContext';

export default function OpportunityXLogo({
  variant = 'icon', // 'icon' | 'master' | 'logo' | 'raw-master'
  className = 'h-8 w-8',
  alt = 'OpportunityX Official Logo',
}) {
  const { theme } = useTheme();

  let webpSrc;
  let pngFallback;

  if (theme === THEMES.LIGHT) {
    webpSrc = '/brand/icon/light/opportunityx-icon-light-96.webp';
    pngFallback = '/brand/icon/light/opportunityx-icon-light-96.png';
  } else if (theme === THEMES.MONOCHROMATIC) {
    webpSrc = '/brand/icon/monochrome/opportunityx-icon-monochrome-96.webp';
    pngFallback = '/brand/icon/monochrome/opportunityx-icon-monochrome-96.png';
  } else {
    webpSrc = '/brand/icon/dark/opportunityx-icon-dark-96.webp';
    pngFallback = '/brand/icon/dark/opportunityx-icon-dark-96.png';
  }

  // If explicitly requesting the raw master board
  if (variant === 'raw-master') {
    if (theme === THEMES.LIGHT) {
      webpSrc = '/brand/masters/master-logo-light.png';
      pngFallback = '/brand/masters/master-logo-light.png';
    } else if (theme === THEMES.MONOCHROMATIC) {
      webpSrc = '/brand/masters/master-logo-monochrome.png';
      pngFallback = '/brand/masters/master-logo-monochrome.png';
    } else {
      webpSrc = '/brand/masters/master-logo-dark.png';
      pngFallback = '/brand/masters/master-logo-dark.png';
    }
  }

  return (
    <picture className="inline-flex items-center justify-center">
      <source srcSet={webpSrc} type="image/webp" />
      <img
        src={pngFallback}
        alt={alt}
        width="48"
        height="48"
        className={`object-contain transition-all duration-200 select-none ${className}`}
        loading="lazy"
        decoding="async"
      />
    </picture>
  );
}
