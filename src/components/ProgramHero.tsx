import type { ReactNode } from 'react';
import './ProgramHero.css';

// Match the photographs in the program catalogue. The heading identifies each plan.
const photos = {
  diet: '/blog-sustainable-diet-hero.jpg',
  workout: '/workout%20paln%20page.jpg',
  elite: '/trainer-image.jpeg',
  general: '/blog-home-workout-hero.jpg',
} as const;

type ProgramHeroProps = {
  program: keyof typeof photos;
  className: string;
  children: ReactNode;
};

export function ProgramHero({ program, className, children }: ProgramHeroProps) {
  return (
    <section className={`program-hero program-hero--${program} ${className}`}>
      <img className="program-hero-photo" src={photos[program]} alt="" aria-hidden="true" />
      {children}
    </section>
  );
}
