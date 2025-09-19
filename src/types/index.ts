export type FlowType = 
  | 'chatbot' 
  | 'trd-result' 
  | 'er-diagram' 
  | 'excluded-features' 
  | 'move-forward' 
  | 'success';

export interface Message {
  id: string;
  type: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  fileAttachment?: {
    name: string;
    type: string;
    url: string;
  };
}

export interface UploadedDocument {
  name: string;
  type: string;
  content: string;
  uploadTime: Date;
}

export interface TRDResult {
  summary: string;
  requirements: string[];
  timeline: string;
  budget: string;
}

export interface ERDiagramNode {
  id: string;
  type: string;
  position: { x: number; y: number };
  data: {
    label: string;
    description?: string;
    fields?: string[];
  };
}

export interface ERDiagramEdge {
  id: string;
  source: string;
  target: string;
  type?: string;
  label?: string;
}

export interface ExcludedFeature {
  id: string;
  name: string;
  description: string;
  reason: string;
  prdDetails?: string;
  trdDetails?: string;
}

export interface FlowData {
  uploadedDocument?: {
    id: string;
    name: string;
    type: string;
    size: number;
    uploadTime: string;
    preview: string;
  };
  trdResult?: {
    id: string;
    summary: string;
    requirements: string[];
    timeline: string;
    budget: string;
    technicalSpecs?: {
      architecture: string;
      database: string;
      frontend: string;
      backend: string;
      deployment: string;
    };
  };
  erDiagram?: {
    id: string;
    nodes: ERDiagramNode[];
    edges: ERDiagramEdge[];
  };
  excludedFeatures: ExcludedFeature[];
  selectedNode?: ERDiagramNode;
}