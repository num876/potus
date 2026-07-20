import { Choice } from '@/types/game';

interface DecisionPanelProps {
  choices: Choice[];
  onSelect: (choiceId: string) => void;
  disabled?: boolean;
}

const DecisionPanel = ({ choices, onSelect, disabled }: DecisionPanelProps) => {
  return (
    <div className="w-full bg-surface border-t border-border px-3 py-3 md:px-6 md:py-6 flex flex-col md:flex-row md:justify-center gap-2 md:gap-4 shrink-0">
      {choices.map(choice => (
        <button
          key={choice.id}
          onClick={() => onSelect(choice.id)}
          disabled={disabled}
          className={`w-full md:flex-1 md:max-w-sm flex flex-row md:flex-col items-center md:justify-center gap-3 md:gap-1 px-4 py-3 md:p-4 rounded transition-all duration-200 border-2 active:scale-[0.98] ${
            choice.risk === 'low' ? 'border-accent/30 hover:border-accent active:border-accent text-accent bg-accent/5 hover:bg-accent/10' :
            choice.risk === 'medium' ? 'border-yellow-500/30 hover:border-yellow-500 active:border-yellow-500 text-yellow-500 bg-yellow-500/5 hover:bg-yellow-500/10' :
            choice.risk === 'high' ? 'border-red-500/30 hover:border-red-500 active:border-red-500 text-red-500 bg-red-500/5 hover:bg-red-500/10' :
            'border-alert hover:bg-alert/10 active:bg-alert/10 text-alert animate-pulse hover:animate-none'
          } ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
          <span className="font-display text-sm md:text-lg font-bold text-left md:text-center flex-1">{choice.label || choice.text}</span>
          {(choice.hint || choice.description || choice.tooltip) && (
            <span className="text-[10px] md:text-xs font-mono opacity-80 text-right md:text-center shrink-0 max-w-[140px] md:max-w-[250px] leading-tight">
              {choice.hint || choice.description || choice.tooltip}
            </span>
          )}
        </button>
      ))}
    </div>
  );
};

export default DecisionPanel;
