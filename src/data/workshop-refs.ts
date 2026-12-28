// Official Microsoft documentation for the services each workshop section describes, keyed by workshop id. The
// workshop page cites them on a separate line after the section, so setup lists stay as the repository states them
// and Microsoft facts carry their own source.
export interface WorkshopRefs { about: string[]; outcomes: string[]; agenda: string[]; prereq: string[]; start: string[] }
// Roles in workshop prerequisites that have their own Microsoft page, cited where the role is listed.
const roleSources: [RegExp, string[]][] = [[/Cognitive Services Usages Reader/i, ['S9']]];
export const roleRefs = (role: string) => roleSources.filter(([re]) => re.test(role)).flatMap(([, ids]) => ids);
// Cost lines on start cards cite how to estimate Foundry costs before deploying.
export const costRefs = ['S2'];
export const claudeCostRefs = ['S38', 'S34'];
export const workshopRefs: Record<string, WorkshopRefs> = {
  'foundry-operations-deep-dives': {
    about: ['D2', 'I1'], outcomes: ['I1'], agenda: ['S2', 'D2', 'I1'], prereq: ['D2', 'G1', 'S2'], start: ['I1'],
  },
  'agentic-ai-immersion': {
    about: ['A3', 'A4', 'B2', 'P1'],
    outcomes: ['A3', 'A4'],
    agenda: ['B5', 'B4', 'M1', 'F5', 'M2', 'M6', 'B2', 'K2', 'D4', 'E1', 'E4', 'C5', 'D3', 'H2', 'H3', 'N6', 'O1'],
    prereq: ['A2', 'M1', 'D2', 'D3', 'F2', 'L1', 'L2', 'F5', 'H1', 'H2', 'B5'],
    start: [],
  },
  'foundry-claude-workshop': {
    about: ['N4', 'N5'],
    outcomes: ['N5', 'N4', 'M1', 'M3'],
    agenda: ['N4', 'B1', 'B4', 'F5', 'M1', 'M3', 'M6', 'B5', 'I5', 'I4', 'W45', 'W36', 'D4', 'K6', 'E1', 'E4', 'N6', 'H5'],
    prereq: ['N5', 'N4', 'H5', 'M1', ...claudeCostRefs],
    start: ['N4', 'F6'],
  },
  'foundry-compute-finetuning': {
    about: ['O1', 'N3'],
    outcomes: ['O1'],
    agenda: ['O1', 'N3'],
    prereq: ['A2', 'D2', 'O1', 'N3', 'H1'],
    start: ['O1', 'N3'],
  },
};

// References order for one StartDetails block, in render order: the scope line, the roles, the requirements and the cost.
export const startDetailsRefs = (e: { collection: 'samples'; data: { sources: string[] } } | { collection: 'workshops'; id: string; data: { prerequisites: { roles: string[] } } }) =>
  e.collection === 'samples'
    ? [...e.data.sources, ...costRefs]
    : [...(workshopRefs[e.id]?.outcomes ?? []), ...e.data.prerequisites.roles.flatMap(roleRefs), ...(workshopRefs[e.id]?.prereq ?? [])];
