import type { HTMLAttributes, ReactNode } from 'react';

export type GlassVariant = 'light' | 'dark' | 'highlight';

const VARIANT_CLASSES: Record<GlassVariant, string> = {
  light:
    'border border-white/65 bg-white/90 md:bg-white/62 md:backdrop-blur-md md:backdrop-saturate-150 ring-1 ring-inset ring-white/40 shadow-[0_8px_32px_rgba(44,64,89,0.12)]',
  dark:
    'border border-white/20 bg-[#2c4059]/92 md:bg-[#2c4059]/76 text-white md:backdrop-blur-md md:backdrop-saturate-150 ring-1 ring-inset ring-white/10 shadow-2xl',
  highlight:
    'border-2 border-[#ef7b3e]/75 bg-white/94 md:bg-white/80 md:backdrop-blur-lg md:backdrop-saturate-150 ring-1 ring-inset ring-white/50 shadow-2xl shadow-[#ef7b3e]/25',
};

export function glassCardClass(
  variant: GlassVariant = 'light',
  className = '',
): string {
  return `${VARIANT_CLASSES[variant]} ${className}`.trim();
}

interface GlassCardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: GlassVariant;
  children: ReactNode;
}

export function GlassCard({
  variant = 'light',
  className = '',
  children,
  ...props
}: GlassCardProps) {
  return (
    <div className={glassCardClass(variant, className)} {...props}>
      {children}
    </div>
  );
}

