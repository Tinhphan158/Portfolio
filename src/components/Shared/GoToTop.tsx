"use client";
import { useCallback, useEffect, useState } from "react";

const GoToTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  const debounce = useCallback((func: () => void, wait: number) => {
    let timeout: NodeJS.Timeout;
    return () => {
      clearTimeout(timeout);
      timeout = setTimeout(() => func(), wait);
    };
  }, []);

  useEffect(() => {
    const toggleVisibility = () => {
      setIsVisible(window.scrollY > 300);
    };

    const debouncedToggle = debounce(toggleVisibility, 50);

    window.addEventListener("scroll", debouncedToggle, { passive: true });
    return () => window.removeEventListener("scroll", debouncedToggle);
  }, [debounce]);

  const scrollToTop = useCallback(() => {
    const startPosition = window.scrollY;
    const duration = 600;
    const startTime = performance.now();

    const easeInOutQuad = (t: number) => {
      return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
    };

    const animateScroll = (currentTime: number) => {
      const elapsedTime = currentTime - startTime;
      const progress = Math.min(elapsedTime / duration, 1);
      const easeProgress = easeInOutQuad(progress);

      window.scrollTo(0, startPosition * (1 - easeProgress));

      if (progress < 1) {
        requestAnimationFrame(animateScroll);
      }
    };

    requestAnimationFrame(animateScroll);
  }, []);

  return isVisible ? (
    <button
      onClick={scrollToTop}
      className="fixed bottom-5 right-5 hover:cursor-pointer bg-primary-active border border-transparent text-black w-12 h-12 rounded-full shadow-lg hover:border-black transition-all duration-300 focus:outline-none flex items-center justify-center"
      aria-label="Go to top"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
        className="w-6 h-6 transform transition-transform duration-300 hover:-translate-y-1"
      >
        <path
          fillRule="evenodd"
          d="M11.47 7.72a.75.75 0 011.06 0l7.5 7.5a.75.75 0 11-1.06 1.06L12 9.31l-6.97 6.97a.75.75 0 01-1.06-1.06l7.5-7.5z"
          clipRule="evenodd"
        />
      </svg>
    </button>
  ) : null;
};

export default GoToTop;
