/**
 * Controla a abertura e o fechamento do menu lateral através de gestos
 * de swipe horizontal na tela (superiores ao `threshold` em pixels).
 * - Deslocamento positivo (> threshold): esquerda -> direita (`onOpen`).
 * - Deslocamento negativo (< -threshold): direita -> esquerda (`onClose`).
 */

import { useEffect } from "react";

interface UseMenuSwipeOptions {
  threshold?: number;
  onOpen: () => void;
  onClose: () => void;
}

export function useMenuSwipe({
  threshold = 50,
  onOpen,
  onClose,
}: UseMenuSwipeOptions) {
  useEffect(() => {
    let touchStartX = 0;
    let touchStartY = 0;

    const handleTouchStart = (e: TouchEvent) => {
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
    };

    const handleTouchEnd = (e: TouchEvent) => {
      const touchEndX = e.changedTouches[0].clientX;
      const touchEndY = e.changedTouches[0].clientY;

      const deltaX = touchEndX - touchStartX;
      const deltaY = touchEndY - touchStartY;

      // Ignora movimentos predominantemente verticais (scroll da página)
      if (Math.abs(deltaX) <= Math.abs(deltaY)) return;

      if (deltaX > threshold) {
        onOpen();
      } else if (deltaX < -threshold) {
        onClose();
      }
    };

    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchend", handleTouchEnd, { passive: true });

    return () => {
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchend", handleTouchEnd);
    };
  }, [threshold, onOpen, onClose]);
}
