import { useEffect } from "react";

export const useResponsiveCanvas = (ref: React.RefObject<HTMLCanvasElement | null>) => {
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;

    const resizeCanvas = () => {
      const parent = canvas.parentElement;
      if (!parent) return;

      canvas.width = parent.clientWidth;
      canvas.height = parent.clientHeight;
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    return () => window.removeEventListener("resize", resizeCanvas);
  }, [ref]);
};
