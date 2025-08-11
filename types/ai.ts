export interface DesignContext {
  projectId?: string;
  currentCanvas?: CanvasState;
  designHistory?: DesignHistoryItem[];
  userPreferences?: UserPreferences;
}

export interface CanvasState {
  elements: DesignElement[];
  dimensions: { width: number; height: number };
  zoom: number;
  selectedElement?: string;
}

export interface DesignElement {
  id: string;
  type: 'text' | 'shape' | 'image' | 'group';
  position: { x: number; y: number };
  properties: Record<string, any>;
}

export interface DesignHistoryItem {
  id: string;
  timestamp: Date;
  type: 'user-action' | 'ai-suggestion' | 'version-save';
  data: any;
  description: string;
}

export interface UserPreferences {
  style: 'modern' | 'vintage' | 'minimalist' | 'bold' | 'custom';
  colorScheme: 'light' | 'dark' | 'auto';
  complexity: 'simple' | 'moderate' | 'complex';
  aiAssistanceLevel: 'minimal' | 'moderate' | 'high';
}

export interface AIToolInvocation {
  toolName: string;
  state: 'loading' | 'result' | 'error';
  args?: Record<string, any>;
  result?: any;
  error?: string;
}

export interface ColorPalette {
  colors: string[];
  style: string;
  purpose: string;
  accessibility: string;
  reasoning: string;
}

export interface LayoutSuggestion {
  type: string;
  sections: string[];
  variants: string[];
  recommendations: string;
}

export interface DesignAnalysis {
  score: number;
  strengths: string[];
  areas: string[];
  suggestions: string[];
}
