'use client';

import { GameState } from '@/types/game';
import { motion } from 'framer-motion';

interface GameOverScreenProps {
  state: GameState;
  onRestart: () => void;
}

const endings: Record<string, { title: string; narrative: string; tone: 'victory' | 'defeat' | 'ambiguous' }> = {
  impeached: {
    title: 'IMPEACHED',
    tone: 'defeat',
    narrative: `The vote was 67-33. You watched it on the television in the residence, alone. The Chief Justice read the verdict in a voice calibrated to sound neither triumphant nor mournful. Outside, the Mall was full — half celebrating, half mourning, all of them certain they were right. The Secret Service detail that escorted you to Marine One was the same team that had protected you for years. None of them would meet your eyes. As the helicopter lifted off the South Lawn, you looked down at the White House one last time. The building looked smaller than you remembered. History will record that you were the second president removed from office by the United States Senate. History will not record the silence in the cabin as you flew away.`,
  },
  resigned: {
    title: 'RESIGNED',
    tone: 'defeat',
    narrative: `The letter was three sentences long. You wrote it yourself, on White House stationery, in longhand. "I hereby resign the Office of President of the United States, effective at noon tomorrow." No explanation. No apology. No self-pity. The Chief of Staff — the one who stayed — delivered it to the Secretary of State at 9:47 PM. By morning, the flags would be at half-staff, though no one had died. You walked through the Cross Hall one last time. The portraits of your predecessors lined both walls — men who had faced their own impossible moments, some with grace, some without. You didn't stop to look at any of them. Marine One was waiting. The South Lawn was dark. You climbed the stairs, turned once, raised your hand in something that was not quite a wave, and disappeared into the helicopter. The door closed behind you with the sound of an ending.`,
  },
  constitutional_crisis: {
    title: 'CONSTITUTIONAL CRISIS',
    tone: 'defeat',
    narrative: `The Republic has entered territory that no Founder anticipated and no textbook covers. The Supreme Court has issued an order. The White House has declined to comply. The military Joint Chiefs have released a statement affirming their oath to the Constitution — without specifying what they believe the Constitution requires. Cable news has abandoned all pretense of analysis and is simply broadcasting live feeds from the Capitol, the White House, and the Supreme Court simultaneously. The Speaker of the House has called an emergency session. The Senate is deadlocked. In the Oval Office, the phone rings and rings. The world's oldest democracy is testing whether its institutions can survive the weight of the moment. Historians will spend decades arguing about how it came to this. Tonight, no one knows how it ends.`,
  },
  term_complete: {
    title: 'TERM COMPLETE',
    tone: 'victory',
    narrative: `The inauguration of your successor was held on a cold January morning, four years after your own. You sat on the platform in the heavy overcoat and watched someone else take the oath you once took. The crowd was large — not as large as yours, the Senior Strategist would have noted, but he resigned eighteen months ago. The Chief of Staff was there, three rows back, looking older than his years. The Attorney General was not in attendance. The files, the crises, the midnight phone calls, the decisions that cost you sleep and friendships and whatever remained of your innocence — all of it is now history. Your presidency will be debated for generations. Were you the president who told the truth? The one who played the game? The one who broke the rules and got away with it? That depends on who's telling the story. You stood, shook the new president's hand, and walked away from the most powerful office in the world. The helicopter was waiting. This time, you didn't look back.`,
  },
};

const flagLegacies: Record<string, string> = {
  'released_unredacted': 'You shattered the establishment with absolute transparency.',
  'withheld_names': 'You protected the elite, cementing the public\'s distrust.',
  'doj_purged': 'You gutted the Justice Department, bending it to your will.',
  'leveraged_files': 'You weaponized state secrets to consolidate domestic power.',
  'blackmailed_allies': 'You blackmailed foreign leaders, permanently damaging NATO.',
  'vp_fired': 'You ousted your own Vice President in a ruthless power struggle.',
  'taiwan_blockade_run': 'You risked World War III by running the Chinese blockade.',
  'taiwan_negotiated': 'You surrendered Taiwanese sovereignty to save the economy.',
  'fbi_revolt': 'You triggered a massive revolt within the intelligence community.',
  'martial_law_declared': 'You used the military to crush domestic protests.',
  'silicon_seized': 'You nationalized the tech sector to defeat a rogue oligarch.',
};

export default function GameOverScreen({ state, onRestart }: GameOverScreenProps) {
  const ending = endings[state.outcome || 'resigned'];

  return (
    <div className="flex flex-col min-h-screen bg-background items-center justify-start px-4 py-10 overflow-y-auto">
      <motion.div
        className="w-full max-w-2xl text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: 'easeOut' }}
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
        >
          <h1 className={`font-display text-5xl md:text-7xl font-bold mb-2 tracking-tight ${
            ending.tone === 'victory' ? 'text-accent' :
            ending.tone === 'defeat' ? 'text-alert' : 'text-primary'
          }`}>
            {ending.title}
          </h1>
          <p className="font-mono text-secondary text-xs md:text-sm uppercase tracking-widest mb-8">
            {state.date} • Turn {state.turn}
          </p>
        </motion.div>

        <motion.div
          className="text-left mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1.5 }}
        >
          <p className="font-display text-primary/90 text-base md:text-lg leading-relaxed">
            {ending.narrative}
          </p>
        </motion.div>

        <motion.div
          className="border border-border bg-surface p-4 md:p-6 mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5, duration: 1 }}
        >
          <h2 className="font-mono text-xs uppercase tracking-widest text-secondary mb-4">Presidential Record</h2>
          <div className="grid grid-cols-2 gap-3 text-left">
            <div>
              <p className="font-mono text-[10px] md:text-xs text-secondary">Final Approval</p>
              <p className="font-display text-xl md:text-2xl font-bold text-primary">{state.approvalRating}%</p>
            </div>
            <div>
              <p className="font-mono text-[10px] md:text-xs text-secondary">MAGA Base</p>
              <p className="font-display text-xl md:text-2xl font-bold text-accent">{state.approvalByGroup.maga_base}%</p>
            </div>
            <div>
              <p className="font-mono text-[10px] md:text-xs text-secondary">Legal Exposure</p>
              <p className={`font-display text-xl md:text-2xl font-bold ${state.legalExposure > 70 ? 'text-alert' : 'text-primary'}`}>
                {state.legalExposure}%
              </p>
            </div>
            <div>
              <p className="font-mono text-[10px] md:text-xs text-secondary">Senate Support</p>
              <p className={`font-display text-xl md:text-2xl font-bold ${state.approvalByGroup.senate_republicans < 40 ? 'text-alert' : 'text-primary'}`}>
                {state.approvalByGroup.senate_republicans}%
              </p>
            </div>
            <div>
              <p className="font-mono text-[10px] md:text-xs text-secondary">Turns Survived</p>
              <p className="font-display text-xl md:text-2xl font-bold text-primary">{state.turn}</p>
            </div>
            <div>
              <p className="font-mono text-[10px] md:text-xs text-secondary">Advisors Lost</p>
              <p className="font-display text-xl md:text-2xl font-bold text-primary">
                {state.advisors.filter(a => a.loyalty === 'resigned').length} / {state.advisors.length}
              </p>
            </div>
          </div>

          {/* Presidential Legacy (Dynamic based on flags) */}
          {state.flags && state.flags.length > 0 && (
            <div className="mt-6 pt-4 border-t border-border">
              <h3 className="font-mono text-xs uppercase tracking-widest text-secondary mb-3">Historical Legacy</h3>
              <ul className="space-y-3">
                {state.flags.map(flag => {
                  const desc = flagLegacies[flag];
                  if (!desc) return null;
                  return (
                    <li key={flag} className="flex items-start">
                      <span className="text-accent mr-2">›</span>
                      <span className="font-display text-primary text-sm">{desc}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}

          {/* Advisor fates */}
          <div className="mt-6 pt-4 border-t border-border">
            <h3 className="font-mono text-xs uppercase tracking-widest text-secondary mb-3">Cabinet Fates</h3>
            <div className="space-y-2">
              {state.advisors.map(a => (
                <div key={a.id} className="flex justify-between items-center">
                  <span className="font-mono text-sm text-primary">{a.name}</span>
                  <span className={`font-mono text-xs uppercase px-2 py-0.5 rounded ${
                    a.loyalty === 'loyal' ? 'bg-info/20 text-info' :
                    a.loyalty === 'wavering' ? 'bg-yellow-500/20 text-yellow-500' :
                    a.loyalty === 'plotting' ? 'bg-alert/20 text-alert' :
                    'bg-border text-secondary'
                  }`}>
                    {a.loyalty}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.button
          onClick={onRestart}
          className="bg-accent text-background font-bold px-10 py-4 font-mono text-sm uppercase hover:bg-accent/90 transition-colors"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3.5, duration: 0.8 }}
        >
          Play Again
        </motion.button>
      </motion.div>
    </div>
  );
}
