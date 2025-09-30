import { useRef, useEffect, useState } from "react";
import { useCharacterContext } from '../../contexts/CharacterContext/useCharacterContext';
import { DIRECTION_KEYS } from '../../lib/constants';
import type { DirectionKey } from '../../types';

export const useDrawCharacter = () => {
  const { name, color, position, actions: { setCharacterPosition } } = useCharacterContext();
  const ref = useRef<HTMLCanvasElement>(null);
  const [step, setStep] = useState(0);

  const drawCharacter = (ctx: CanvasRenderingContext2D, x: number, y: number, color: string, step: number) => {
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;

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
    ctx.lineTo(x + 10, y + 55 + (step === 0 ? 0 : 5));
    ctx.moveTo(x + 25, y + 40);
    ctx.lineTo(x + 40, y + 55 + (step === 0 ? 0 : -5));
    ctx.stroke();
  };

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const context = canvas.getContext('2d');
    if (!context) return;

    let animationFrameId: number;

    const render = () => {
      context.clearRect(0, 0, canvas.width, canvas.height);

      context.fillStyle = color;
      context.font = "12px sans-serif";
      context.fillText(name, position.x + 10, position.y);

      drawCharacter(context, position.x, position.y, color, step);

      animationFrameId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animationFrameId);
  }, [name, color, position.x, position.y, step]);

  const handleNavigation = (e: React.KeyboardEvent<HTMLCanvasElement>) => {
    if (
      e.key === DIRECTION_KEYS.ARROW_UP ||
      e.key === DIRECTION_KEYS.ARROW_DOWN ||
      e.key === DIRECTION_KEYS.ARROW_LEFT ||
      e.key === DIRECTION_KEYS.ARROW_RIGHT
    ) {
      setCharacterPosition(e.key as DirectionKey);
      setStep(prev => prev === 0 ? 1 : 0);
    }
  };

  return { ref, handleNavigation };
};
