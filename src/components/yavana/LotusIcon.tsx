import Image from 'next/image';

interface LotusIconProps {
  size?: number;
  className?: string;
  color?: string;
  opacity?: number;
}

/**
 * YAVANĀ Lotus Icon — uses the uploaded transparent PNG.
 * The `color` prop is accepted for API compatibility but the
 * uploaded gold-styled icon is always used for brand consistency.
 */
export default function LotusIcon({ size = 36, className = '', opacity = 1 }: LotusIconProps) {
  return (
    <Image
      src="/lotus-icon-transparent.png"
      alt="YAVANĀ"
      width={size}
      height={size}
      className={`object-contain ${className}`}
      style={{
        opacity,
        filter: 'drop-shadow(0 0 4px rgba(196,169,106,0.2))',
      }}
      aria-hidden="true"
    />
  );
}
