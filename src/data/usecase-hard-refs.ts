// Official sources for the "What decides whether it reaches production" items on each use-case page, keyed by
// use-case id and the item's position in its `hard` list. The use-case page cites them after the item.
export const hardRefs: Record<string, Record<number, string[]>> = {
  'advisor-assistant': { 2: ['Q5'], 3: ['B1', 'J3'] },
  'benefits-benchmarking': { 2: ['M3', 'D6'], 3: ['J2'] },
  'claims-intake': { 1: ['J2'], 2: ['G1', 'G3'] },
  'claude-in-foundry': { 0: ['H5'], 1: ['N4'], 2: ['F6'] },
  'contract-review': { 0: ['M5'], 1: ['M3', 'D4'] },
  'document-translation': { 0: ['W70', 'W135'], 1: ['L4'] },
  'employee-assistant': { 0: ['C1'], 2: ['D5', 'D6'] },
  'fine-tuned-small-models': { 2: ['L1', 'L2'] },
  'market-intelligence-briefs': { 2: ['B5'] },
  'merchant-data-enrichment': { 0: ['H2'], 1: ['G4'], 2: ['U11'] },
  'model-serving-foundation': { 1: ['G5', 'F1'], 2: ['H3', 'S22'] },
  'regulatory-reporting': { 3: ['B1', 'B4'] },
  'underwriting-intake': { 1: ['L3'], 2: ['F1', 'G1'] },
};
