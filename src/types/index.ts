export type ContextType = 'ui' | 'marketing' | 'dev' | 'game';

export interface PromptTemplate {
  subjects: string[];
  actions: string[];
  modifiers: string[];
  styles: string[];
}

export interface GeneratedPrompt {
  id: string;
  text: string;
  context: ContextType;
  timestamp: number;
}
