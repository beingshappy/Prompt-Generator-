import { ContextType, GeneratedPrompt } from '../types';
import { promptTemplates } from '../data/promptTemplates';

const getRandomItem = <T,>(array: T[]): T => {
  return array[Math.floor(Math.random() * array.length)];
};

export const generatePrompt = (context: ContextType): GeneratedPrompt => {
  const template = promptTemplates[context];

  const action = getRandomItem(template.actions);
  const subject = getRandomItem(template.subjects);
  const modifier = getRandomItem(template.modifiers);
  const style = getRandomItem(template.styles);

  const promptText = `${action} ${subject} ${modifier}, ${style}.`;

  return {
    id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    text: promptText,
    context,
    timestamp: Date.now()
  };
};
