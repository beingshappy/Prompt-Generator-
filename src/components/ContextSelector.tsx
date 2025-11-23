import { ContextType } from '../types';
import { Palette, Megaphone, Code, Gamepad2 } from 'lucide-react';

interface ContextSelectorProps {
  selected: ContextType;
  onSelect: (context: ContextType) => void;
}

const contexts: { value: ContextType; label: string; icon: React.FC<{ className?: string }> }[] = [
  { value: 'ui', label: 'UI/UX', icon: Palette },
  { value: 'marketing', label: 'Marketing', icon: Megaphone },
  { value: 'dev', label: 'Development', icon: Code },
  { value: 'game', label: 'Game Design', icon: Gamepad2 }
];

export default function ContextSelector({ selected, onSelect }: ContextSelectorProps) {
  return (
    <div className="flex flex-wrap gap-3 justify-center">
      {contexts.map(({ value, label, icon: Icon }) => (
        <button
          key={value}
          onClick={() => onSelect(value)}
          className={`px-6 py-3 rounded-xl font-medium transition-all duration-200 flex items-center gap-2 ${
            selected === value
              ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30 scale-105'
              : 'bg-white text-gray-700 hover:bg-gray-50 hover:scale-105 shadow-md'
          }`}
        >
          <Icon className="w-5 h-5" />
          {label}
        </button>
      ))}
    </div>
  );
}
