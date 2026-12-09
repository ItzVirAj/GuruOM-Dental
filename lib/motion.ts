/**
 * Shared Framer Motion configuration matching the architectural ease of Hero.tsx.
 */
export const ARCH_EASE = [0.22, 1, 0.36, 1] as const;

export const ARCH_VIEWPORT = { once: true, amount: 0.2 } as const;

export const ARCH_VIEWPORT_LOW = { once: true, amount: 0.1 } as const;

export function archTransition(delay = 0, duration = 0.72) {
  return { duration, delay, ease: ARCH_EASE };
}
