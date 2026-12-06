interface VilightLogoProps {
  height?: number;
}

const ASPECT_RATIO = 542 / 200;

export default function VilightLogo({ height = 32 }: VilightLogoProps) {
  const width = height * ASPECT_RATIO;

  return (
    <img
      src="/assets/images/vilight-logo.png"
      alt="VILIGHT"
      width={width}
      height={height}
      style={{ width, height, objectFit: 'contain' }}
      draggable={false}
    />
  );
}
