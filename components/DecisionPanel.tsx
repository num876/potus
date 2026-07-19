import { Choice } from '@/types/game';

interface DecisionPanelProps {
  choices: Choice[];
  onSelect: (choiceId: string) => void;
  disabled?: boolean;
}

const DecisionPanel = ({ choices, onSelect, disabled }: DecisionPanelProps) => {
  return (
    <div className="w-full bg-surface border-t border-border p-6 flex justify-center space-x-4 shrink-0">
      {choices.map(choice => (
        <button
          key={choice.id}
          onClick={() => onSelect(choice.id)}
          disabled={disabled}
          className={`flex-1 max-w-sm flex flex-col items-center justify-center p-4 rounded transition-all duration-200 border-2 ${
            choice.risk === 'low' ? 'border-accent/30 hover:border-accent text-accent bg-accent/5 hover:bg-accent/10' :
            choice.risk === 'medium' ? 'border-yellow-500/30 hover:border-yellow-500 text-yellow-500 bg-yellow-500/5 hover:bg-yellow-500/10' :
            choice.risk === 'high' ? 'border-red-500/30 hover:border-red-500 text-red-500 bg-red-500/5 hover:bg-red-500/10' :
            'border-alert hover:bg-alert/10 text-alert animate-pulse hover:animate-none'
          } ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
          <span className="font-display text-lg font-bold mb-1 text-center">{choice.label || choice.text}</span>
          {(choice.hint || choice.description || choice.tooltip) && (
            <span className="text-xs font-mono opacity-80 text-center max-w-[250px]">{choice.hint || choice.description || choice.tooltip}</span>
          )}
        </button>
      ))}
    </div>
  );
};

export default DecisionPanel;
