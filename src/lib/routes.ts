import type { CaseFile } from '../data/cases';

export const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
export const workshopUrl = (id: string) => `${base}workshops/${id}/`;

export function caseUrl(item: Pick<CaseFile, 'sector' | 'id'>) {
  return `${base}${item.sector}/${item.id === item.sector ? '' : `${item.id}/`}`;
}

export const learn = {
  choose: 'https://learn.microsoft.com/en-us/azure/foundry/concepts/capabilities#start-with-your-goal',
  evaluate: 'https://learn.microsoft.com/en-us/azure/foundry/concepts/evaluation-overview#choose-where-to-start',
  test: 'https://learn.microsoft.com/en-us/azure/well-architected/ai/test#validate-agentic-workflows',
  assess: 'https://learn.microsoft.com/en-us/azure/well-architected/ai/assessment',
};
