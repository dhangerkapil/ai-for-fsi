export const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
export const url = (path = '') => `${base}${path.replace(/^\//, '')}`;

export const nav = [
  { id: 'start', label: 'Start here', href: url('start/') },
  { id: 'workshops', label: 'Workshops', href: url('workshops/') },
  { id: 'use-cases', label: 'Use cases', href: url('use-cases/') },
  { id: 'production', label: 'Production', href: url('production/') },
  { id: 'samples', label: 'Samples', href: url('samples/') },
  { id: 'resources', label: 'Resources', href: url('resources/') },
] as const;

export type Section = (typeof nav)[number]['id'] | 'about' | 'writing' | 'guides' | 'home';

export const disclaimer = 'An independent community resource maintained by Kapil Dhanger. Not official Microsoft documentation. Samples use fictional customer data. Nothing here is financial, legal or compliance advice.';
