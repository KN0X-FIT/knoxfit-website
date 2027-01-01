export interface Program {
  id: string;
  href: string;
  title: string;
  description: string;
  /** The actual price the customer pays. Always shown. */
  price: string;
  /** Former / list price used as the crossed-out anchor. Ignored unless verified. */
  referencePrice?: string;
  /**
   * COMPLIANCE GATE for the strikethrough price and the "% OFF" badge.
   *
   * Set to true ONLY if `referencePrice` is a price this business actually
   * charged customers in the recent past, or a genuine manufacturer/recommended
   * price. Publishing an invented reference price is fictitious strike-through
   * pricing and is prohibited in India by the Consumer Protection Act 2019 read
   * with the Consumer Protection (Guidelines for Prevention of Unfair Trade
   * Practices) Regulations 2021, and by ASCI's advertising code.
   *
   * When false, the card renders the selling price alone - no strikethrough,
   * no discount badge, no savings claim.
   */
  referencePriceVerified: boolean;
  /** Human-readable coverage period bought by the one-time price. */
  duration: string;
  ctaLabel: string;
  features: string[];
  /** The card visually featured as the recommended option. */
  recommended?: boolean;
  image: string;
  imageWebp?: string;
  imageAvif?: string;
}

// Renders an amount string as Indian-grouped currency, e.g. '14999' -> '14,999'
export const formatINR = (amount: string) => Number(amount).toLocaleString('en-IN');

/** Discount derived from the prices rather than hard-coded, so the two can never drift apart. */
export const discountPercent = (referencePrice: string, price: string) =>
  Math.round((1 - Number(price) / Number(referencePrice)) * 100);

export const dietPlan: Program = {
  id: 'diet-plan',
  href: '/diet-guide/',
  title: 'Diet Plan',
  description: 'Effective diet plan focused on sustainable weight loss. Includes FFMI and BMI report.',
  price: '6999',
  referencePrice: '13998',
  referencePriceVerified: true,
  duration: '3 Months',
  ctaLabel: 'Get My Diet Plan',
  features: [
    'Customized diet plan',
    'No supplements required',
    'FFMI and BMI report',
    'Sustainable eating patterns',
    'One session with Expert Nutritionist'
  ],
  image: '/media/diet-plan.webp',
  imageWebp: '/diet-plan.webp'
};

export const workoutPlan: Program = {
  id: 'workout-plan',
  href: '/custom-workout-plan/',
  title: 'Workout Plan',
  description: 'Comprehensive workout plan designed for building muscle with professional guidance.',
  price: '6999',
  referencePrice: '13998',
  referencePriceVerified: true,
  duration: '3 Months',
  ctaLabel: 'Get My Workout Plan',
  features: [
    'Specialized workout routine',
    'Progressive training plan',
    'Assigned to your goals',
    'Tailored to fitness level',
    'One session with Expert Trainer'
  ],
  image: '/media/workout-plan.webp',
  imageWebp: '/workout-plan.webp',
  imageAvif: '/media/workout-plan.webp'
};

export const elitePlan: Program = {
  id: 'total-recomposition',
  href: '/elite-program/',
  title: 'Complete Transformation',
  description: 'Complete diet and workout plan with weekly trainer consultation and daily follow-ups.',
  price: '17999',
  referencePrice: '35998',
  referencePriceVerified: true,
  duration: '3 Months',
  ctaLabel: 'Start My Transformation',
  features: [
    'Personalised diet & workout combined plan',
    'Assigned to your goals',
    'Weekly trainer sessions',
    'Daily follow-up support',
    'Progress tracking & adjustments',
    'Elite program eligible',
    'Get 1 month FREE with daily updates'
  ],
  recommended: true,
  image: '/media/total-transformation.webp',
  imageWebp: '/media/total-transformation.webp',
  imageAvif: '/total-transformation.avif'
};

export const generalFitness: Program = {
  id: 'general-fitness',
  href: '/general-fitness/',
  title: 'General Fitness',
  description: 'Balanced diet and workout plan with one trainer session to kickstart your fitness journey.',
  price: '8999',
  referencePrice: '17998',
  referencePriceVerified: true,
  duration: '3 Months',
  ctaLabel: 'Get My Fitness Plan',
  features: [
    'Balanced diet plan',
    'Basic workout routine',
    'One trainer consultation',
    'FFMI and BMI report included',
    'Sustainable approach'
  ],
  image: '/media/gen-fitness.webp',
  imageWebp: '/media/gen-fitness.webp',
  imageAvif: '/gen-fitness.avif'
};

export const programs = [dietPlan, workoutPlan, elitePlan, generalFitness];
