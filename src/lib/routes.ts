export const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
export const url = (path = '') => `${base}${path.replace(/^\//, '')}`;

// Pillars replaced by the Security and Governance sections. Their old URLs are redirect pages, and every
// link to them goes straight to the new home.
export const movedPillars: Record<string, string> = {
  'security-networking': 'production/security/networking/',
  'identity-access': 'production/security/identity/',
  'data-residency': 'production/security/data-protection/',
  'governance-risk': 'production/governance/',
};
export const movedPillarTitles: Record<string, string> = {
  'security-networking': 'Network security',
  'identity-access': 'Identity and access',
  'data-residency': 'Data protection',
  'governance-risk': 'Governance, risk and compliance',
};
export const pillarUrl = (id: string, anchor?: string) => url((movedPillars[id] ?? `production/${id}/`) + (anchor ? `#${anchor}` : ''));

export const nav = [
  { id: 'start', label: 'Start here', href: url('start/') },
  { id: 'workshops', label: 'Workshops', href: url('workshops/') },
  { id: 'use-cases', label: 'Use cases', href: url('use-cases/') },
  { id: 'production', label: 'Production readiness', href: url('production/') },
  { id: 'finops', label: 'FinOps', href: url('finops/') },
  { id: 'resources', label: 'Resources', href: url('resources/') },
] as const;

export type Section = (typeof nav)[number]['id'] | 'about' | 'writing' | 'guides' | 'samples' | 'home';

export const disclaimer = 'An independent community resource maintained by Kapil Dhanger. Not official Microsoft documentation. Samples use fictional customer data. Nothing here is financial, legal or compliance advice.';
