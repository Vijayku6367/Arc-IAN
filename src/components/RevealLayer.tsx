import { useEffect, useRef, useState, CSSProperties } from 'react';
import { BG_IMAGE_2, SPOTLIGHT_R } from '../constants';

interface RevealLayerProps {
  cursorPos: { x: number; y: number };
}

export function RevealLayer({ cursorPos }: RevealLayerProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [maskUrl, setMaskUrl] = useState<string>('');

  // Resize handler: keep canvas at viewport dimensions.
  useEffect(() => {
    const handleResize = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Re-draw the spotlight on EVERY render (cursorPos changes per frame).
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { x, y } = cursorPos;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const gradient = ctx.createRadialGradient(x, y, 0, x, y, SPOTLIGHT_R);
    gradient.addColorStop(0, 'rgba(255,255,255,1)');
    gradient.addColorStop(0.4, 'rgba(255,255,255,1)');
    gradient.addColorStop(0.6, 'rgba(255,255,255,0.75)');
    gradient.addColorStop(0.75, 'rgba(255,255,255,0.4)');
    gradient.addColorStop(0.88, 'rgba(255,255,255,0.12)');
    gradient.addColorStop(1, 'rgba(255,255,255,0)');

    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(x, y, SPOTLIGHT_R, 0, Math.PI * 2);
    ctx.fill();

    setMaskUrl(canvas.toDataURL());
  });

  const maskStyle: CSSProperties = {
    backgroundImage: `url('${BG_IMAGE_2}')`,
    WebkitMaskImage: maskUrl ? `url(${maskUrl})` : 'none',
    maskImage: maskUrl ? `url(${maskUrl})` : 'none',
    WebkitMaskSize: '100% 100%',
    maskSize: '100% 100%',
    WebkitMaskRepeat: 'no-repeat',
    maskRepeat: 'no-repeat',
  };

  return (
    <>
      <canvas
        ref={canvasRef}
        className="hidden"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 w-full h-full bg-center bg-cover bg-no-repeat z-30 pointer-events-none"
        style={maskStyle}
        aria-hidden="true"
      />
    </>
  );
}
