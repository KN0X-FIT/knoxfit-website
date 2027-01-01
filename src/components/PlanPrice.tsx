import { discountPercent, formatINR, type Program } from '../data/programs';

export function PlanPrice({ plan }: { plan: Program }) {
  const list = plan.referencePriceVerified && plan.referencePrice;
  return (
    <div className="mb-5 text-center">
      <p className="mb-1 text-xs uppercase tracking-widest text-[var(--champagne)]">New Year price · 3 months</p>
      <div className="flex items-baseline justify-center gap-2 whitespace-nowrap">
        <strong className="text-2xl">₹{formatINR(plan.price)}</strong>
        {list && <>
          <del className="text-sm text-gray-300" aria-label={`List price ₹${formatINR(list)}`}>₹{formatINR(list)}</del>
          <span className="text-sm font-bold text-[var(--champagne)]">{discountPercent(list, plan.price)}% off</span>
        </>}
      </div>
    </div>
  );
}
