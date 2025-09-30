import { useRef, useEffect, useState } from "react";
import { useResponsiveCanvas } from './useResponsiveCanvas';
import { useCharacterContext } from '../../contexts/CharacterContext/useCharacterContext';
import { DIRECTION_KEYS, CHARACTER_SIZE } from '../../lib/constants';
import type { DirectionKey } from '../../lib/types';

export const useDrawCharacter = () => {
  const { name, color, position, actions: { setCharacterPosition } } = useCharacterContext();
  const ref = useRef<HTMLCanvasElement>(null);
  useResponsiveCanvas(ref)

  const [step, setStep] = useState(0);

  const drawCharacter = (ctx: CanvasRenderingContext2D, x: number, y: number, color: string, step: number) => {
    ctx.strokeStyle = color;
    ctx.lineWidth = 4;

    // head
    ctx.beginPath();
    ctx.arc(x + 25, y + 10, 10, 0, Math.PI * 2);
    ctx.stroke();

    // body
    ctx.beginPath();
    ctx.moveTo(x + 25, y + 20);
    ctx.lineTo(x + 25, y + 40);
    ctx.stroke();

    // hands
    ctx.beginPath();
    ctx.moveTo(x + 25, y + 25);
    ctx.lineTo(x + 10, y + 35 + (step === 0 ? 0 : -5));
    ctx.moveTo(x + 25, y + 25);
    ctx.lineTo(x + 40, y + 35 + (step === 0 ? 0 : 5));
    ctx.stroke();

    // legs
    ctx.beginPath();
    ctx.moveTo(x + 25, y + 40);
    ctx.lineTo(x + 10, y + CHARACTER_SIZE.width + (step === 0 ? 0 : 5));
    ctx.moveTo(x + 25, y + 40);
    ctx.lineTo(x + 40, y + CHARACTER_SIZE.width + (step === 0 ? 0 : -5));
    ctx.stroke();
  };


  const drawCharacterName = (ctx: CanvasRenderingContext2D, x: number, y: number, color: string, name: string) => {
    ctx.fillStyle = color;
    ctx.font = "24px Outfit";
    ctx.textAlign = "center";
    ctx.textBaseline = "bottom";

    const nameX = x + 25;
    const nameY = y - 5;
    ctx.fillText(name, nameX, nameY);
  };


  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const context = canvas.getContext('2d');
    if (!context) return;

    let animationFrameId: number;



    const draw = () => {
      context.clearRect(0, 0, canvas.width, canvas.height);

      const backgroundImage = new Image();
      backgroundImage.src = "/map.png";
      context.drawImage(backgroundImage, 0, 0, canvas.width, canvas.height);

      drawCharacterName(context, position.x, position.y, color, name)
      drawCharacter(context, position.x, position.y, color, step);


      animationFrameId = requestAnimationFrame(draw);
    };

    draw();
    return () => cancelAnimationFrame(animationFrameId);
  }, [name, color, position.x, position.y, step]);

  const handleNavigation = (e: React.KeyboardEvent<HTMLCanvasElement>) => {
    const canvas = ref.current;
    if (!canvas) return;

    if (Object.values(DIRECTION_KEYS).includes(e.key as DirectionKey)) {
      setCharacterPosition({
        key: e.key as DirectionKey,
        canvasHeight: canvas.height,
        canvasWidth: canvas.width,
      });
      setStep(prev => prev === 0 ? 1 : 0);
    }
  };

  return { ref, handleNavigation };
};
