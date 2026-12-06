import { motion } from 'framer-motion';

interface BottleImageProps {
  flavorId: string;
  size?: number;
  className?: string;
  animate?: boolean;
  glow?: boolean;
}

const bottleFiles: Record<string, string> = {
  'arandano': '/assets/images/bottle-arandano.png',
  'toronja-rosa': '/assets/images/bottle-toronja.png',
  'maracuya': '/assets/images/bottle-maracuya.png',
};

const flavorColors: Record<string, string> = {
  'arandano': '#3FA9FF',
  'toronja-rosa': '#FF7DAE',
  'maracuya': '#FFD54A',
};

export default function BottleImage({ flavorId, size = 200, className = '', animate = false, glow = false }: BottleImageProps) {
  const src = bottleFiles[flavorId] ?? bottleFiles['toronja-rosa'];
  const color = flavorColors[flavorId] ?? '#FF7DAE';
  const height = size * 2.3;

  return (
    <motion.div
      className={`relative select-none ${className}`}
      style={{ width: size, height }}
      animate={animate ? { y: [0, -10, 0] } : undefined}
      transition={animate ? { duration: 3.8, repeat: Infinity, ease: 'easeInOut' } : undefined}
    >
      {glow && (
        <motion.div
          className="absolute rounded-full blur-3xl pointer-events-none"
          style={{ backgroundColor: color, inset: '12%', opacity: 0.22 }}
          animate={{ scale: [1, 1.18, 1], opacity: [0.15, 0.3, 0.15] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
        />
      )}

      <img
        src={src}
        alt={`VILIGHT ${flavorId}`}
        style={{
          position: 'relative',
          zIndex: 10,
          width: size,
          height,
          objectFit: 'contain',
          filter: `drop-shadow(0 16px 28px ${color}45)`,
        }}
        draggable={false}
      />
    </motion.div>
  );
}
