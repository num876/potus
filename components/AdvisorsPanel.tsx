import { Advisor } from '@/types/game';

const AdvisorsPanel = ({ advisors }: { advisors: Advisor[] }) => {
  return (
    <div className="flex flex-col bg-surface border-b md:border-b-0 md:border-l border-border p-4">
      <h2 className="font-mono text-xs uppercase tracking-widest text-secondary mb-3">Cabinet &amp; Advisors</h2>
      <div className="space-y-3">
        {advisors.map(adv => (
          <div key={adv.id} className="flex items-center gap-3">
            <div className="flex-1 min-w-0">
              <div className="flex justify-between items-center gap-1">
                <span className="font-bold text-sm text-primary truncate">{adv.name}</span>
                <span className={`shrink-0 px-1.5 py-0.5 rounded uppercase text-[10px] font-bold ${
                  adv.loyalty === 'loyal' ? 'bg-info/20 text-info' :
                  adv.loyalty === 'wavering' ? 'bg-yellow-500/20 text-yellow-500' :
                  adv.loyalty === 'plotting' ? 'bg-alert/20 text-alert' : 'bg-border text-secondary'
                }`}>
                  {adv.loyalty}
                </span>
              </div>
              <div className="flex items-center justify-between mt-0.5">
                <span className="text-secondary text-xs truncate">{adv.role}</span>
                <div className="flex gap-0.5 shrink-0 ml-2">
                  {[...Array(5)].map((_, i) => (
                    <div 
                      key={i} 
                      className={`w-1.5 h-1.5 rounded-full ${i < Math.floor(adv.influence / 20) ? 'bg-info' : 'bg-border'}`} 
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdvisorsPanel;
