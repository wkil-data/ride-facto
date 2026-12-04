/**
 * Image responsive : AVIF puis WebP, 800 et 1600 px, dimensions explicites (pas de décalage de mise en page),
 * chargement différé hors écran, priorité haute pour l'image principale (LCP).
 * Les variantes sont produites par scripts/optimize-images.mjs à partir des JPG de src/assets/images.
 */
const FILES = import.meta.glob('../assets/images/*.{avif,webp}', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>;

function srcSet(name: string, ext: 'avif' | 'webp') {
  const small = FILES[`../assets/images/${name}-800.${ext}`];
  const large = FILES[`../assets/images/${name}.${ext}`];
  return [small && `${small} 800w`, large && `${large} 1600w`].filter(Boolean).join(', ');
}

interface Props {
  /** URL importée de la version WebP 1600 px (ex. import img from '../assets/images/x_1795609134330.webp'). */
  src: string;
  alt: string;
  width: number;
  height: number;
  sizes: string;
  priority?: boolean;
  className?: string;
}

export function ResponsiveImage({ src, alt, width, height, sizes, priority = false, className }: Props) {
  const name = (src.match(/([a-z0-9_]+_\d{13})/) || [])[1];
  const avif = name ? srcSet(name, 'avif') : '';
  const webp = name ? srcSet(name, 'webp') : '';
  return (
    <picture>
      {avif && <source type="image/avif" srcSet={avif} sizes={sizes} />}
      {webp && <source type="image/webp" srcSet={webp} sizes={sizes} />}
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding={priority ? 'sync' : 'async'}
        className={className}
      />
    </picture>
  );
}
