type LeadEvent = 'coach_contact_open' | 'coach_request_start' | 'coach_request_error' | 'fitness_tool_open' | 'fitness_tool_result' | 'fitness_tool_plan_click' | 'plan_finder_start' | 'plan_finder_complete' | 'plan_finder_preview' | 'generate_lead' | 'coaching_enquiry_click' | 'free_plan_start' | 'free_plan_error';

declare global {
  interface Window {
    gtag?: (command: 'event', name: LeadEvent, params: { method: string; finder_source?: string }) => void;
  }
}

export function trackLeadEvent(event: LeadEvent, method: 'coach_request' | 'coach_contact' | 'fitness_tool' | 'free_plan_signup' | 'whatsapp' | 'coaching_intake' | 'plan_finder', source?: string) {
  try {
    window.gtag?.('event', event, source ? { method, finder_source: source } : { method });
  } catch {
    // A blocked analytics script must not interrupt a signup or download.
  }
}

export function trackEnquiryClick(event: MouseEvent) {
  const link = event.target instanceof Element ? event.target.closest('a[href]') : null;
  if (!(link instanceof HTMLAnchorElement)) return;
  if (link.hostname === 'wa.me' && link.pathname === '/919380422603') {
    const source = link.dataset.coachSource;
    const known = ['website', 'tools', 'calorie-calculator', 'protein-calculator', 'body-recomposition', 'bmi-ffmi-calculator'];
    trackLeadEvent('coaching_enquiry_click', 'whatsapp', source && known.includes(source) ? source : undefined);
  } else if (link.hostname === 'docs.google.com' && link.pathname === '/forms/d/e/1FAIpQLSete64Jstrmxzhc05D3BYd0g45XGHrYo52EIfaViQhBelxezg/viewform') {
    trackLeadEvent('coaching_enquiry_click', 'coaching_intake');
  }
}
