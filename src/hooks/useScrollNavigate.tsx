"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useCallback } from "react";

const useScrollNavigate = (
  param: string,
  idElement: string,
  offsetTop: number = 100
) => {
  const searchParams = typeof window !== "undefined" ? useSearchParams() : null;

  const smoothScrollTo = useCallback(
    (targetPosition: number, duration: number = 800) => {
      const startPosition = window.scrollY;
      const distance = targetPosition - startPosition;
      const startTime = performance.now();

      const easeInOutQuart = (t: number) => {
        return t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2;
      };

      const animateScroll = (currentTime: number) => {
        const elapsedTime = currentTime - startTime;
        const progress = Math.min(elapsedTime / duration, 1);
        const easeProgress = easeInOutQuart(progress);

        window.scrollTo(0, startPosition + distance * easeProgress);

        if (progress < 1) {
          requestAnimationFrame(animateScroll);
        }
      };

      requestAnimationFrame(animateScroll);
    },
    []
  );

  useEffect(() => {
    if (typeof window === "undefined") return;

    const scrollTo = searchParams?.get(param);

    if (scrollTo === idElement) {
      const element = document.getElementById(idElement);
      if (element) {
        const targetPosition = element.offsetTop - offsetTop;
        smoothScrollTo(targetPosition);
      }
    } else {
      smoothScrollTo(0);
    }
  }, [searchParams, param, idElement, offsetTop, smoothScrollTo]);
};

export default useScrollNavigate;
