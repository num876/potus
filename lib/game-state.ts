import { GameState } from '@/types/game';

export const EPSTEIN_INITIAL_STATE: GameState = {
  scenarioId: 'the-files',
  turn: 0,
  date: 'January 28, 2025',
  crisisLevel: 'elevated',
  approvalRating: 51,
  approvalByGroup: {
    republicans: 88,
    independents: 44,
    maga_base: 94,
    senate_republicans: 82
  },
  advisors: [
    { id: 'cos', name: 'Chief of Staff', role: 'Chief of Staff', loyalty: 'loyal', influence: 88, notes: [] },
    { id: 'ag', name: 'Attorney General', role: 'Attorney General', loyalty: 'loyal', influence: 75, notes: [] },
    { id: 'vp', name: 'Vice President', role: 'Vice President', loyalty: 'wavering', influence: 60, notes: [] },
    { id: 'strat', name: 'Senior Strategist', role: 'Political Strategist', loyalty: 'loyal', influence: 70, notes: [] }
  ],
  foreignRelations: [
    { country: 'Israel', leader: 'Netanyahu', relationship: 'allied', activeIssues: ['Gaza ceasefire', 'Iran nuclear'] },
    { country: 'Saudi Arabia', leader: 'MBS', relationship: 'allied', activeIssues: ['normalisation deal', 'oil output'] },
    { country: 'China', leader: 'Xi Jinping', relationship: 'strained', activeIssues: ['tariffs', 'Taiwan', 'fentanyl'] },
    { country: 'Ukraine', leader: 'Zelensky', relationship: 'neutral', activeIssues: ['aid package', 'peace talks'] }
  ],
  activeFiles: ['epstein-declassification', 'israel-gaza', 'china-tariffs', 'loyalist-test'],
  pendingLegislation: ['tax-reconciliation-bill', 'border-security-act'],
  legalExposure: 28,
  ticker: [
    { id: 't1', source: 'AP', headline: 'Markets open lower amid tariff concerns', urgency: 'low', requiresResponse: false },
    { id: 't2', source: 'CNN', headline: 'Protests continue outside DOJ building', urgency: 'medium', requiresResponse: false },
    { id: 't3', source: 'Fox News', headline: 'BREAKING: Senate Republicans demand answers on Epstein files', urgency: 'breaking', requiresResponse: false }
  ],
  currentBriefing: 'The Attorney General has requested an eyes-only meeting. The Epstein files are ready.',
  currentSceneTitle: 'Eyes Only',
  choices: [
    { id: 'c1', label: 'Release in full', risk: 'high', hint: 'The transparency will play well, but you will expose key allies.' },
    { id: 'c2', label: 'Indefinite seal', risk: 'medium', hint: 'Protects allies, but risks massive leak and cover-up accusations.' },
    { id: 'c3', label: 'Use as leverage', risk: 'nuclear', hint: 'Blackmail is an impeachable offense if caught.' }
  ],
  gameOver: false,
  flags: []
};
