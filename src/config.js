// Where inquiry forms send their messages.
// The site is static (no server), so the forms open the visitor's email app
// with the details pre-filled. TODO: replace with your real inbox.
export const CONTACT_EMAIL = 'hello@example.com';

export const NAV_LINKS = [
  { to: '/buyers', label: 'Buyers' },
  { to: '/sellers', label: 'Sellers' },
  { to: '/trust', label: 'Trust & compliance' },
  { to: '/government', label: 'Government' },
  { to: '/tender', label: 'Tender reader' },
];

// Per-page document title and the call-to-action shown in the top bar.
// `target` is the id of the inquiry section the button scrolls to.
export const PAGE_META = {
  '/': {
    title: 'Commonwork | Recycled construction materials, Singapore',
    cta: { label: 'Request a demo', to: '/buyers', target: 'demo' },
  },
  '/buyers': {
    title: 'For contractors and developers | Commonwork',
    cta: { label: 'Request a demo', to: '/buyers', target: 'demo' },
  },
  '/sellers': {
    title: 'For processors and plant operators | Commonwork',
    cta: { label: 'Start onboarding', to: '/sellers', target: 'onboarding' },
  },
  '/trust': {
    title: 'Trust and compliance | Commonwork',
    cta: { label: 'Request a demo', to: '/buyers', target: 'demo' },
  },
  '/tender': {
    title: 'Tender reader | Ashable',
    cta: { label: 'Request a demo', to: '/buyers', target: 'demo' },
  },
  '/government': {
    title: 'Public sector and landfill mining | Commonwork',
    cta: { label: 'Discuss a pilot', to: '/government', target: 'pilot' },
  },
};
