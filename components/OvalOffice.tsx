import { GameState } from '@/types/game';

interface OvalOfficeProps {
  state: GameState;
  narrativeHistory?: { role: string; content: string }[];
  scrollRef?: React.Ref<HTMLDivElement>;
}

const OvalOffice = ({ state, narrativeHistory = [], scrollRef }: OvalOfficeProps) => {
  return (
    <div ref={scrollRef} className="flex-1 flex flex-col bg-background relative overflow-y-auto">
      {/* Dynamic Vignette Overlay */}
      <div 
        className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-1000"
        style={{
          boxShadow: state.crisisLevel === 'constitutional' ? 'inset 0 0 150px rgba(220, 38, 38, 0.15)' :
                     state.crisisLevel === 'critical' ? 'inset 0 0 100px rgba(220, 38, 38, 0.08)' :
                     state.legalExposure > 80 ? 'inset 0 0 120px rgba(0, 0, 0, 0.8)' : 'inset 0 0 50px rgba(0, 0, 0, 0.3)'
        }}
      />
      <div className="sticky top-0 w-full bg-background/80 backdrop-blur-md border-b border-border p-4 flex justify-between items-center z-10">
        <div>
          <h1 className="font-display text-2xl font-bold text-primary">{state.currentSceneTitle}</h1>
          <p className="text-sm text-secondary font-mono mt-1">THE OVAL OFFICE</p>
        </div>
        <div className="text-right">
          <div className="font-mono text-accent text-sm">{state.date}</div>
          <div className="font-mono text-xs text-secondary mt-1 uppercase">
            Turn {state.turn} |{' '}
            <span className={
              state.crisisLevel === 'constitutional' ? 'text-alert animate-pulse' :
              state.crisisLevel === 'critical' ? 'text-alert' :
              state.crisisLevel === 'elevated' ? 'text-yellow-500' : 'text-secondary'
            }>
              {state.crisisLevel.toUpperCase()}
            </span>
          </div>
          {state.legalExposure > 50 && (
            <div className="font-mono text-xs text-alert mt-1 animate-pulse">
              ⚠ Legal Exposure: {state.legalExposure}%
            </div>
          )}
        </div>
      </div>

      <div className="p-8 max-w-3xl mx-auto w-full space-y-6 pb-32 relative z-10">
        {/* Initial briefing — only show when no history yet */}
        {narrativeHistory.length === 0 && (
          <div className="prose prose-invert max-w-none">
            <p className="font-display text-lg leading-relaxed text-primary">{state.currentBriefing}</p>
          </div>
        )}

        {/* Narrative history */}
        {narrativeHistory.length > 0 && (
          <div className="space-y-6">
            {narrativeHistory.map((msg, idx) => (
              <div
                key={idx}
                className={`flex flex-col animate-fadeIn ${
                  msg.role === 'narrator'
                    ? ''
                    : msg.role === 'President'
                    ? 'pl-6 border-l-2 border-accent/50'
                    : 'pl-6 border-l-2 border-border'
                }`}
              >
                {msg.role !== 'narrator' && (
                  <span
                    className={`font-mono text-xs uppercase mb-1 ${
                      msg.role === 'President' ? 'text-accent' : 'text-secondary'
                    }`}
                  >
                    {msg.role}
                  </span>
                )}
                <p
                  className={`leading-relaxed ${
                    msg.role === 'narrator'
                      ? 'font-display text-primary text-lg'
                      : msg.role === 'President'
                      ? 'font-display text-accent/90 italic'
                      : 'font-display text-primary/90 italic'
                  }`}
                >
                  {msg.role === 'narrator' ? msg.content : `"${msg.content}"`}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default OvalOffice;
