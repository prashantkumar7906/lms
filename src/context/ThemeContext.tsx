import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import type { ThemeMode } from '../theme/tokens';

export type ToggleOrigin = 
  | { x: number; y: number }
  | React.MouseEvent<HTMLElement>
  | HTMLElement
  | null
  | undefined;

interface ThemeContextType {
  theme: ThemeMode;
  setTheme: (theme: ThemeMode, origin?: ToggleOrigin) => void;
  toggleTheme: (origin?: ToggleOrigin) => void;
  isDark: boolean;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<ThemeMode>(() => {
    // 1. Check localStorage first
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('nexora_theme') as ThemeMode | null;
      if (saved === 'dark' || saved === 'light') return saved;

      // 2. Check system preference
      if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
        return 'light';
      }
    }
    return 'dark';
  });

  // Helper to extract (x, y) coordinates from origin argument
  const getCoordinates = (origin?: ToggleOrigin): { x: number; y: number } => {
    if (!origin) {
      // Default to top-right corner where topbar toggle sits
      return {
        x: typeof window !== 'undefined' ? window.innerWidth - 80 : 0,
        y: 32,
      };
    }

    // Direct {x, y} object
    if ('x' in origin && 'y' in origin && typeof origin.x === 'number') {
      return { x: origin.x, y: origin.y };
    }

    // Mouse / Pointer Event
    if ('clientX' in origin && 'clientY' in origin) {
      return { x: (origin as React.MouseEvent).clientX, y: (origin as React.MouseEvent).clientY };
    }

    // DOM HTMLElement
    if ('getBoundingClientRect' in origin && typeof origin.getBoundingClientRect === 'function') {
      const rect = origin.getBoundingClientRect();
      return {
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2,
      };
    }

    return { x: window.innerWidth - 80, y: 32 };
  };

  // Perform radial wave transition
  const transitionToTheme = useCallback((nextTheme: ThemeMode, origin?: ToggleOrigin) => {
    if (typeof window === 'undefined' || typeof document === 'undefined') {
      setThemeState(nextTheme);
      return;
    }

    // Respect reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setThemeState(nextTheme);
      localStorage.setItem('nexora_theme', nextTheme);
      document.documentElement.setAttribute('data-theme', nextTheme);
      return;
    }

    const { x, y } = getCoordinates(origin);

    // Calculate maximum Euclidean distance from origin to all 4 corners
    const maxRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    ) * 1.05; // 5% extra buffer to guarantee full coverage

    // ── Method A: Native View Transitions API ───────────────────────────
    if ('startViewTransition' in document && typeof (document as any).startViewTransition === 'function') {
      const transition = (document as any).startViewTransition(() => {
        setThemeState(nextTheme);
        localStorage.setItem('nexora_theme', nextTheme);
        document.documentElement.setAttribute('data-theme', nextTheme);
      });

      transition.ready.then(() => {
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${maxRadius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 650,
            easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
            pseudoElement: '::view-transition-new(root)',
          }
        );
      }).catch(() => {
        // Fallback if rejected
        setThemeState(nextTheme);
        localStorage.setItem('nexora_theme', nextTheme);
        document.documentElement.setAttribute('data-theme', nextTheme);
      });
      return;
    }

    // ── Method B: High-Performance DOM Wave Overlay Fallback ────────────
    const overlay = document.createElement('div');
    overlay.className = 'nexora-theme-wave-overlay';
    overlay.style.position = 'fixed';
    overlay.style.inset = '0';
    overlay.style.zIndex = '999999';
    overlay.style.pointerEvents = 'none';
    overlay.style.backgroundColor = nextTheme === 'light' ? '#f5f7f4' : '#050912';
    overlay.style.willChange = 'clip-path';
    document.body.appendChild(overlay);

    const animation = overlay.animate(
      [
        { clipPath: `circle(0px at ${x}px ${y}px)`, opacity: 1 },
        { clipPath: `circle(${maxRadius}px at ${x}px ${y}px)`, opacity: 1 },
      ],
      {
        duration: 650,
        easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
        fill: 'forwards',
      }
    );

    // Commit theme around mid-point of wave expansion
    const commitTimeout = setTimeout(() => {
      setThemeState(nextTheme);
      localStorage.setItem('nexora_theme', nextTheme);
      document.documentElement.setAttribute('data-theme', nextTheme);
    }, 280);

    const cleanup = () => {
      clearTimeout(commitTimeout);
      if (overlay.parentNode) {
        overlay.parentNode.removeChild(overlay);
      }
    };

    if (animation.finished) {
      animation.finished.then(cleanup).catch(cleanup);
    } else {
      setTimeout(cleanup, 700);
    }
  }, []);

  const setTheme = (newTheme: ThemeMode, origin?: ToggleOrigin) => {
    if (newTheme === theme) return;
    transitionToTheme(newTheme, origin);
  };

  const toggleTheme = (origin?: ToggleOrigin) => {
    const nextTheme: ThemeMode = theme === 'dark' ? 'light' : 'dark';
    transitionToTheme(nextTheme, origin);
  };

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const value: ThemeContextType = {
    theme,
    setTheme,
    toggleTheme,
    isDark: theme === 'dark',
  };

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
