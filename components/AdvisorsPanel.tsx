import { Advisor } from '@/types/game';

const AdvisorsPanel = ({ advisors }: { advisors: Advisor[] }) => {
  return (
    <div className="flex flex-col bg-surface border-l border-border p-4 space-y-6">
      <h2 className="font-mono text-xs uppercase tracking-widest text-secondary mb-2">Cabinet & Advisors</h2>
      <div className="space-y-4">
        {advisors.map(adv => (
          <div key={adv.id} className="flex flex-col space-y-1">
            <div className="flex justify-between items-center">
              <span className="font-bold text-sm text-primary">{adv.name}</span>
              <div className="flex space-x-1">
                {[...Array(5)].map((_, i) => (
                  <div 
                    key={i} 
                    className={`w-1.5 h-1.5 rounded-full ${i < Math.floor(adv.influence / 20) ? 'bg-info' : 'bg-border'}`} 
                  />
                ))}
              </div>
            </div>
            <div className="flex justify-between items-center text-xs">
              <span className="text-secondary">{adv.role}</span>
              <span className={`px-1.5 py-0.5 rounded uppercase text-[10px] font-bold ${
                adv.loyalty === 'loyal' ? 'bg-info/20 text-info' :
                adv.loyalty === 'wavering' ? 'bg-yellow-500/20 text-yellow-500' :
                adv.loyalty === 'plotting' ? 'bg-alert/20 text-alert' : 'bg-border text-secondary'
              }`}>
                {adv.loyalty}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdvisorsPanel;
