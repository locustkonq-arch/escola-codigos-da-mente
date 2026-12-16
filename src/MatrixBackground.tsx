import React, { useEffect, useRef } from 'react';

const CHARS = '01CODIGOSDAMENTE<>/{}[]+*#';

interface LogoPoint {
  x: number;
  y: number;
  char: string;
  lit: number; // 0 = apagado, 1 = totalmente aceso
}

export const MatrixBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const fontSize = 14;
    let columns = 0;
    let drops: number[] = [];
    let logoPoints: LogoPoint[] = [];

    const logoImg = new Image();
    logoImg.src = '/logo.png';

    const buildLogoPoints = () => {
      logoPoints = [];
      if (!logoImg.complete || logoImg.naturalWidth === 0) return;

      // Canvas invisível na memória para ler os pixels da logo
      const offscreen = document.createElement('canvas');
      offscreen.width = canvas.width;
      offscreen.height = canvas.height;
      const offCtx = offscreen.getContext('2d');
      if (!offCtx) return;

      // Centraliza e escala a logo proporcionalmente à tela
      const maxWidth = canvas.width * 0.55;
      const maxHeight = canvas.height * 0.55;
      const scale = Math.min(
        maxWidth / logoImg.naturalWidth,
        maxHeight / logoImg.naturalHeight
      );
      const drawW = logoImg.naturalWidth * scale;
      const drawH = logoImg.naturalHeight * scale;
      const offsetX = (canvas.width - drawW) / 2;
      const offsetY = canvas.height * 0.12;

      offCtx.drawImage(logoImg, offsetX, offsetY, drawW, drawH);
      const imageData = offCtx.getImageData(0, 0, canvas.width, canvas.height).data;

      // Percorre a grade e salva apenas onde o pixel não é transparente
      for (let y = 0; y < canvas.height; y += fontSize) {
        for (let x = 0; x < canvas.width; x += fontSize) {
          const index = (y * canvas.width + x) * 4;
          const alpha = imageData[index + 3];

          if (alpha > 40) {
            logoPoints.push({
              x,
              y,
              char: CHARS[Math.floor(Math.random() * CHARS.length)],
              lit: 0,
            });
          }
        }
      }
    };

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      columns = Math.floor(canvas.width / fontSize);
      drops = Array.from({ length: columns }, () => Math.random() * -40);
      buildLogoPoints();
    };

    logoImg.onload = () => {
      buildLogoPoints();
    };

    resize();
    window.addEventListener('resize', resize);

    let animationId = 0;
    let lastTime = 0;
    const frameInterval = 50;

    const draw = (time: number) => {
      animationId = requestAnimationFrame(draw);

      if (time - lastTime < frameInterval) return;
      lastTime = time;

      // 1. Fundo #0A1931 com rastro suave
      ctx.fillStyle = 'rgba(10, 25, 49, 0.14)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.font = `${fontSize}px monospace`;

      // 2. Camada de trás: chuva de códigos suave
      for (let i = 0; i < drops.length; i++) {
        const text = CHARS[Math.floor(Math.random() * CHARS.length)];
        const x = i * fontSize;
        const y = drops[i] * fontSize;

        ctx.fillStyle =
          Math.random() > 0.4
            ? 'rgba(179, 207, 229, 0.50)'
            : 'rgba(74, 127, 167, 0.50)';
        ctx.fillText(text, x, y);

        if (y > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }

      // 3. Camada da frente: códigos formando a logo conforme a chuva passa
      for (let i = 0; i < logoPoints.length; i++) {
        const p = logoPoints[i];
        const col = Math.floor(p.x / fontSize);
        const dropY = (drops[col] ?? 0) * fontSize;

        // Acende o ponto quando a gota da coluna cruza com ele
        if (Math.abs(dropY - p.y) < fontSize * 2) {
          p.lit = 1;
          p.char = CHARS[Math.floor(Math.random() * CHARS.length)];
        } else if (p.lit > 0.35) {
          p.lit -= 0.008;
        }

        if (p.lit > 0) {
          if (Math.random() > 0.97) {
            p.char = CHARS[Math.floor(Math.random() * CHARS.length)];
          }
          ctx.fillStyle = `rgba(246, 250, 253, ${p.lit * 0.85})`;
          ctx.fillText(p.char, p.x, p.y);
        }
      }
    };

    animationId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-full block opacity-90"
      aria-hidden="true"
    />
  );
};