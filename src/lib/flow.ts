// Shape of a running flow diagram. Diagram data lives in src/data/flows/ so validate.mjs and the
// tests can read it. Node positions are grid cells: col across, row down.
export type FlowNode = { id: string; label: string; group?: string; at?: [number, number] };
export type FlowGroup = { id: string; label: string };
export type FlowStep = { node: string; badge?: string; check: string; text: string; refs: string[] };
export type Flow = {
  id: string;
  title: string;
  caption: string;
  synthesis?: boolean;
  // Allowlisted repository whose public README the flow follows; its steps cite it as GH:<repo>.
  source?: string;
  nodes: FlowNode[];
  groups?: FlowGroup[];
  paths: string[][];
  steps: FlowStep[];
  mistakes?: string[];
};
export const flowRefs = (f: Flow) => [...new Set(f.steps.flatMap((s) => s.refs))];
