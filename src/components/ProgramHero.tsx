import type { ReactNode } from 'react';
import './ProgramHero.css';

// Match the photographs in the program catalogue. The heading identifies each plan.
const photos = {
  diet: '/media/blog-sustainable-diet-hero.webp',
  workout: '/media/barbell.webp',
  elite: '/media/trainer-image.webp',
  general: '/media/blog-home-workout-hero.webp',
} as const;

type ProgramHeroProps = {
  program: keyof typeof photos;
  className: string;
  children: ReactNode;
};

export function ProgramHero({ program, className, children }: ProgramHeroProps) {
  return (
    <section className={`program-hero program-hero--${program} ${className}`}>
      <div className="program-hero-photo" aria-hidden="true" style={{ backgroundImage: "url(" + photos[program] + ")" }} />
      {children}
    </section>
  );
}
