export enum StepStatus {
  PENDING = 'PENDING',
  ACTIVE = 'ACTIVE',
  COMPLETED = 'COMPLETED',
  CRITICAL = 'CRITICAL'
}

export interface WorkflowNode {
  id: string;
  label: string;
  description: string;
  technicalSpecs: string[];
  x: number;
  y: number;
  type: 'start' | 'process' | 'decision' | 'end' | 'database';
  status: StepStatus;
  icon?: string;
}

export interface WorkflowEdge {
  id: string;
  source: string;
  target: string;
  label?: string;
  animated?: boolean;
}

export interface StatMetric {
  name: string;
  value: number;
  unit: string;
  change: number;
}