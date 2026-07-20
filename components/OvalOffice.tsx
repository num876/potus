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
      <div className="sticky top-0 w-full bg-background/90 backdrop-blur-md border-b border-border px-3 py-2.5 md:p-4 flex justify-between items-center z-10 gap-2">
        <div className="min-w-0 flex-1">
          <h1 className="font-display text-base md:text-2xl font-bold text-primary leading-tight truncate">{state.currentSceneTitle}</h1>
          <p className="text-[10px] md:text-sm text-secondary font-mono mt-0.5 uppercase tracking-widest">The Oval Office</p>
        </div>
        <div className="text-right shrink-0">
          <div className="font-mono text-accent text-xs md:text-sm">{state.date}</div>
          <div className="font-mono text-[10px] md:text-xs text-secondary mt-0.5 uppercase">
            T{state.turn} &nbsp;
            <span className={
              state.crisisLevel === 'constitutional' ? 'text-alert animate-pulse' :
              state.crisisLevel === 'critical' ? 'text-alert' :
              state.crisisLevel === 'elevated' ? 'text-yellow-500' : 'text-secondary'
            }>
              {state.crisisLevel.toUpperCase()}
            </span>
          </div>
          {state.legalExposure > 50 && (
            <div className="font-mono text-[10px] text-alert mt-0.5 animate-pulse">
              EXPOSURE {state.legalExposure}%
            </div>
          )}
        </div>
      </div>

      <div className="px-4 py-5 md:p-8 max-w-3xl mx-auto w-full space-y-5 pb-4 relative z-10">
        {/* Initial briefing — only show when no history yet */}
        {narrativeHistory.length === 0 && (
          <div className="prose prose-invert max-w-none">
            <p className="font-display text-base md:text-lg leading-relaxed text-primary">{state.currentBriefing}</p>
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
                      ? 'font-display text-primary text-base md:text-lg'
                      : msg.role === 'President'
                      ? 'font-display text-accent/90 italic text-sm md:text-base'
                      : 'font-display text-primary/90 italic text-sm md:text-base'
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
