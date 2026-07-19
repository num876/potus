export type CrisisLevel = 'routine' | 'elevated' | 'critical' | 'constitutional'

export type AdvisorLoyalty = 'loyal' | 'wavering' | 'plotting' | 'resigned'

export interface Advisor {
  id: string
  name: string
  role: string               // e.g. "Chief of Staff", "Attorney General"
  loyalty: AdvisorLoyalty
  influence: number          // 0–100
  notes: string[]
}

export interface ForeignRelation {
  country: string
  leader: string
  relationship: 'allied' | 'neutral' | 'strained' | 'hostile'
  activeIssues: string[]     // e.g. ["Gaza ceasefire", "arms deal pending"]
}

export interface NewsItem {
  id?: string
  source: 'AP' | 'Reuters' | 'Fox News' | 'CNN' | 'NYT' | 'Truth Social' | 'Washington Post' | string
  headline?: string
  urgency?: 'low' | 'medium' | 'high' | 'breaking' | string
  requiresResponse?: boolean
  text?: string
}

export interface GameState {
  sessionId?: string
  scenarioId: string
  turn: number
  date: string               // e.g. "March 14, 2025"
  currentDate?: string       // Fallback for date
  crisisLevel: CrisisLevel
  approvalRating: number     // 0–100
  approvalByGroup: {
    republicans: number
    independents: number
    maga_base: number
    senate_republicans: number
  }
  advisors: Advisor[]
  foreignRelations: ForeignRelation[]
  activeFiles: string[]      // sensitive ongoing issues
  pendingLegislation: string[]
  legalExposure: number      // 0–100, risk of impeachment/indictment
  ticker: NewsItem[]
  currentBriefing: string
  currentSceneTitle: string
  choices: Choice[]
  gameOver: boolean
  outcome?: 'term_complete' | 'resigned' | 'impeached' | 'constitutional_crisis'
  flags: string[]            // Track specific decisions for consequences
}

export interface Choice {
  id: string
  label?: string
  risk: 'low' | 'medium' | 'high' | 'nuclear' | string
  hint?: string
  description?: string
  text?: string
  requires?: any
  tooltip?: string
}
