import { GameState, Choice, NewsItem, Advisor } from '@/types/game';

// ─── Narrative Engine ────────────────────────────────────────────────
// A self-contained branching story engine that drives the game forward
// without requiring the Claude API. Each choice leads to unique narrative
// outcomes, state mutations, and new decision branches.

export interface NarrativeResponse {
  narrative: string;
  speakerLines: { character: string; line: string }[];
  ticker: NewsItem[];
  choices: Choice[];
  stateUpdates: Partial<GameState>;
}

import { releaseBranches } from './branches-release';
import { sealBranches } from './branches-seal';
import { leverageBranches } from './branches-leverage';
import { israelBranches } from './branches-israel';
import { tariffBranches } from './branches-tariffs';
import { loyalistBranches } from './branches-loyalist';
import { borderBranches } from './branches-border';
import { scotusBranches } from './branches-scotus';
import { cyberBranches } from './branches-cyber';
import { midtermsBranches } from './branches-midterms';
import { twentyFifthBranches } from './branches-25th';
import { deepfakeBranches } from './branches-deepfake';
import { taiwanBranches } from './branches-taiwan';
import { terrorBranches } from './branches-terror';
import { siliconBranches } from './branches-silicon';

type ChoiceKey = string;

// Maps a choice ID to the narrative outcome it produces
const narrativeBranches: Record<ChoiceKey, (state: GameState) => NarrativeResponse> = {
  ...releaseBranches,
  ...sealBranches,
  ...leverageBranches,
  ...israelBranches,
  ...tariffBranches,
  ...loyalistBranches,
  ...borderBranches,
  ...scotusBranches,
  ...cyberBranches,
  ...midtermsBranches,
  ...twentyFifthBranches,
  ...deepfakeBranches,
  ...taiwanBranches,
  ...terrorBranches,
  ...siliconBranches,

  // ═══════════════════════════════════════════════════════════════════
  // TURN 0 — THE FILES: Initial three choices
  // ═══════════════════════════════════════════════════════════════════

  'c1': (state) => ({
    // RELEASE IN FULL
    narrative: `The Oval Office is suffocatingly silent, the only sound the rhythmic, judgmental ticking of the grandfather clock near the door. You deliberately slide the crisp executive order across the gleaming surface of the Resolute Desk toward your Attorney General. "Release everything. Unredacted. By morning." The AG's face entirely drains of color, looking physically struck. He slowly picks up the heavy manila folder, breaks the presidential seal, and scans the first page. You both know the names printed there. His jaw tightens so hard you can see the muscle jumping. 

The Chief of Staff, standing rigidly near the fireplace, sets his coffee down so forcefully it audibly cracks the porcelain saucer. Outside the thick, bulletproof glass, the Rose Garden is pitch dark, illuminated only by the stark white security floods. The magnitude of what you have just ordered is earth-shattering. In exactly twelve hours, these explosive names—senators, billionaires, beloved entertainers, and a foreign head of state—will be on every single screen in America. You are detonating a nuclear bomb in the center of the Beltway establishment, and there is no bunker deep enough to hide from the fallout. The long-awaited reckoning has officially arrived.`,
    speakerLines: [
      { character: 'Attorney General', line: `Mr. President, I want to be absolutely, legally clear — once this is out, we cannot control the narrative. We cannot put this genie back. Several of these names have full diplomatic immunity. Two are sitting members of Congress. This is going to paralyze the justice system.` },
      { character: 'Chief of Staff', line: `The Hill is going to completely lose its mind, sir. Half of K-Street will be boarding private jets to non-extradition countries by sunrise. We need a massive war room operational immediately. I need authorization to wake up the entire comms team.` },
      { character: 'Senior Strategist', line: `This is exactly the play. This is why they sent you here. The base has desperately wanted this for years. Let the chips fall. Anyone who flinches or begs for redactions tonight is telling you exactly who they really are.` },
      { character: 'Vice President', line: `Sir, with respect, I have friends on that list. Good men. If we drop this without any warning or context, the ensuing panic is going to crash the markets and spark a massive constitutional crisis.` }
    ],
    ticker: [
      { id: 'c1_t1', source: 'AP', headline: 'BREAKING: White House schedules highly unusual emergency press briefing for 6 AM; senior staff reportedly recalled to West Wing', urgency: 'high', requiresResponse: false },
      { id: 'c1_t2', source: 'Fox News', headline: 'EXCLUSIVE: Deep state panics as sources confirm President will fully declassify highly guarded Epstein client list', urgency: 'breaking', requiresResponse: false },
      { id: 'c1_t3', source: 'CNN', headline: 'Legal experts furiously warn unredacted release could severely compromise dozens of sensitive ongoing federal investigations', urgency: 'medium', requiresResponse: false },
      { id: 'c1_t4', source: 'NYT', headline: 'European financial markets experience sudden, sharp slide amid massive geopolitical uncertainty emanating from Washington', urgency: 'low', requiresResponse: false },
      { id: 'c1_t5', source: 'Reuters', headline: 'Private aviation tracking shows sudden spike in international outbound flights from D.C. area airports', urgency: 'medium', requiresResponse: false }
    ],
    choices: [
      { id: 'c1_a', label: 'Hold a live national address to frame the release', risk: 'medium', hint: 'Control the narrative, but you become the face of every name in those files.' },
      { id: 'c1_b', label: 'Let the documents speak for themselves — no comment', risk: 'low', hint: 'Plausible distance, but you cede the news cycle to your enemies.' },
      { id: 'c1_c', label: 'Call the implicated congressmen first — give them one hour to resign', risk: 'nuclear', hint: 'A purge. Could be seen as blackmail if the calls leak.' },
    ],
    stateUpdates: {
      turn: 1,
      date: 'January 29, 2025',
      crisisLevel: 'critical',
      approvalRating: state.approvalRating + 3,
      approvalByGroup: {
        ...state.approvalByGroup,
        maga_base: Math.min(99, state.approvalByGroup.maga_base + 5),
        independents: state.approvalByGroup.independents + 2,
        senate_republicans: state.approvalByGroup.senate_republicans - 12,
      },
      legalExposure: state.legalExposure + 8,
      currentSceneTitle: 'Full Disclosure',
      currentBriefing: 'The executive order is signed. The files will be public by morning. The question now is how you manage the fallout.',
      advisors: state.advisors.map(a => 
        a.id === 'ag' ? { ...a, loyalty: 'wavering' as const, notes: [...a.notes, 'Visibly uncomfortable with full release'] } :
        a.id === 'strat' ? { ...a, loyalty: 'loyal' as const, influence: Math.min(100, a.influence + 10), notes: [...a.notes, 'Energized by the decision'] } :
        a
      ),
      flags: [...(state.flags || []), 'released_unredacted'],
    },
  }),

  'c2': (state) => ({
    // INDEFINITE SEAL
    narrative: `You lean back deeply into the leather chair, fold your arms across your chest, and stare down your assembled cabinet. "Seal it. National security exemption." The words hang in the heavy air of the Oval Office like acrid smoke. The Attorney General exhales a long, trembling breath—whether it is profound relief or bitter disappointment, you genuinely cannot tell. The Chief of Staff wordlessly pulls out his encrypted phone and begins frantically composing a holding statement for the press. 

Somewhere deep in the Executive Office Building, a secure printer whirs to life, generating the classification orders that will bury this explosive truth for another generation. The cold, calculated decision is made. But as you look at the faces of your senior staff, you realize the problem hasn't gone away; it has simply mutated. The veteran investigative reporter from the Times is still waiting in the cramped press pool downstairs, and she already knows something is terribly wrong. Furthermore, the leak—the unseen operative who originally tipped off the press—is still out there, likely walking the halls of this very building. You have chosen the path of the cover-up, and historically, that path is littered with broken presidencies.`,
    speakerLines: [
      { character: 'Attorney General', line: `I will issue a blanket national security classification order within the hour. But Mr. President, I must warn you — if this unilaterally leaks, and it reads like an orchestrated cover-up to protect the elite, we permanently lose the moral high ground.` },
      { character: 'Chief of Staff', line: `We can realistically hold this containment line for maybe seventy-two hours before an aggressive committee chair on the Hill issues a binding subpoena. We need a ruthless strategy for the Senate Judiciary Committee immediately.` },
      { character: 'Vice President', line: `Sir, may I speak freely? If it ever comes out that we sat on this explosive evidence, it won't matter what's actually in the files. The cover-up is always worse than the crime. We are tying our own noose.` },
      { character: 'Senior Strategist', line: `They are all panicking. You made the strong choice. We control the narrative, we control the timeline, and we find out exactly who the rat in the West Wing is before they strike again.` }
    ],
    ticker: [
      { id: 'c2_t1', source: 'NYT', headline: 'EXCLUSIVE: Anonymous sources claim White House actively reviewing highly classified documents related to Epstein network', urgency: 'high', requiresResponse: false },
      { id: 'c2_t2', source: 'Truth Social', headline: 'THE FAKE NEWS IS LYING AGAIN! PRESIDENT PROMISES FULL TRANSPARENCY ON ALL MATTERS!', urgency: 'medium', requiresResponse: false },
      { id: 'c2_t3', source: 'CNN', headline: 'Furious Senate Democrats publicly demand immediate, unredacted congressional briefing on rumored Epstein files', urgency: 'high', requiresResponse: false },
      { id: 'c2_t4', source: 'Reuters', headline: 'White House press secretary abruptly cancels scheduled afternoon briefing, citing "scheduling conflicts"', urgency: 'medium', requiresResponse: false },
      { id: 'c2_t5', source: 'AP', headline: 'Transparency advocates file emergency FOIA requests targeting Department of Justice communications', urgency: 'low', requiresResponse: false }
    ],
    choices: [
      { id: 'c2_a', label: 'Launch an internal investigation to find the leaker', risk: 'medium', hint: 'Buys time, but turns the West Wing into a paranoid bunker.' },
      { id: 'c2_b', label: 'Offer a classified briefing to Senate leadership only', risk: 'low', hint: 'Compromise. But Schumer will leak it in forty-eight hours.' },
      { id: 'c2_c', label: 'Have the AG destroy the most sensitive pages', risk: 'nuclear', hint: 'Obstruction of justice. If discovered, this is an impeachable act.' },
    ],
    stateUpdates: {
      turn: 1,
      date: 'January 29, 2025',
      crisisLevel: 'elevated',
      approvalRating: state.approvalRating - 1,
      approvalByGroup: {
        ...state.approvalByGroup,
        maga_base: state.approvalByGroup.maga_base - 3,
        independents: state.approvalByGroup.independents - 2,
        senate_republicans: state.approvalByGroup.senate_republicans + 5,
      },
      legalExposure: state.legalExposure + 4,
      currentSceneTitle: 'Sealed Orders',
      currentBriefing: 'The files are sealed — for now. But the clock is ticking on the leak, the press, and the Hill.',
      advisors: state.advisors.map(a => 
        a.id === 'vp' ? { ...a, loyalty: 'wavering' as const, notes: [...a.notes, 'Privately disagrees with the seal'] } :
        a.id === 'ag' ? { ...a, notes: [...a.notes, 'Relieved but uneasy'] } :
        a
      ),
      flags: [...(state.flags || []), 'sealed_files'],
    },
  }),

  'c3': (state) => ({
    // USE AS LEVERAGE
    narrative: `You don't ever explicitly say the word "blackmail." You don't have to; the implication is heavy enough to crush the air out of the room. You simply look directly into the Attorney General's eyes and say, softly, "I want a consolidated list. Names, current positions, and exactly what they have to lose." 

The AG stares at you for a long, horrifying moment, his moral compass violently colliding with his fierce ambition. He wordlessly closes his thick leather folder, stands up, and walks out without a single syllable of acknowledgement. The Chief of Staff watches him leave, then turns back to you with an expression you haven't seen before—not fear, exactly, but the dark, quiet recognition that an uncrossable line has just been ruthlessly crossed. The polished oak of the Resolute Desk suddenly feels incredibly vast and isolating. The historic portraits of Lincoln and Washington hanging on the walls seem to be judging you in the dim light. You have just transformed the most explosive criminal evidence of the decade into a private, highly illegal political weapon. The game has changed forever.`,
    speakerLines: [
      { character: 'Chief of Staff', line: `Mr. President... I urgently need you to understand what you're asking me to facilitate here. This isn't standard opposition research. If any of these coerced conversations are recorded, it is textbook felony extortion.` },
      { character: 'Senior Strategist', line: `This is raw power, and raw power is exactly what this office was built for. LBJ did it with FBI files. Hoover did it for decades. The only difference is we are going to do it better, and we are going to win.` },
      { character: 'Attorney General', line: `I want it explicitly on the official record that I fiercely advised against this incredibly dangerous course of action. I'll have the redacted list delivered by morning, but I will not be in the room when those calls are made.` },
      { character: 'Vice President', line: `If you use these files as leverage, you are no better than the monsters who compiled them in the first place. You are playing with absolute fire, sir.` }
    ],
    ticker: [
      { id: 'c3_t1', source: 'Fox News', headline: 'White House strategically hints "all options on the table" regarding handling of explosive Epstein documents', urgency: 'medium', requiresResponse: false },
      { id: 'c3_t2', source: 'AP', headline: 'Panic in D.C.: Dozens of high-profile political figures hurriedly retain elite criminal defense counsel amid document speculation', urgency: 'high', requiresResponse: false },
      { id: 'c3_t3', source: 'CNN', headline: 'Deep Dive Analysis: What the unredacted Epstein files could specifically mean for entrenched Washington power brokers', urgency: 'medium', requiresResponse: false },
      { id: 'c3_t4', source: 'Politico', headline: 'Whispers of a "kill list" circulating among terrified Capitol Hill staffers as White House remains ominously silent', urgency: 'high', requiresResponse: false },
      { id: 'c3_t5', source: 'Reuters', headline: 'Unexplained late-night meetings observed at Department of Justice headquarters', urgency: 'low', requiresResponse: false }
    ],
    choices: [
      { id: 'c3_a', label: 'Start with a wavering senator — demand their vote on the tax bill', risk: 'high', hint: 'Transactional. Effective if it stays quiet. Career-ending if it doesn\'t.' },
      { id: 'c3_b', label: 'Use the list to neutralize a foreign leader making demands', risk: 'nuclear', hint: 'International blackmail. A violation of every diplomatic norm. But it could work.' },
      { id: 'c3_c', label: 'Reconsider — shred the list and release the files clean', risk: 'medium', hint: 'Walk it back before it\'s too late. The AG will respect you for it.' },
    ],
    stateUpdates: {
      turn: 1,
      date: 'January 29, 2025',
      crisisLevel: 'critical',
      approvalRating: state.approvalRating,
      approvalByGroup: { ...state.approvalByGroup },
      legalExposure: state.legalExposure + 22,
      currentSceneTitle: 'The List',
      currentBriefing: 'You have the names. The question is whether you are the kind of president who uses them.',
      advisors: state.advisors.map(a => 
        a.id === 'ag' ? { ...a, loyalty: 'plotting' as const, notes: [...a.notes, 'Deeply disturbed. May be documenting conversations.'] } :
        a.id === 'cos' ? { ...a, loyalty: 'wavering' as const, notes: [...a.notes, 'Compliant but visibly shaken'] } :
        a.id === 'strat' ? { ...a, loyalty: 'loyal' as const, influence: Math.min(100, a.influence + 15), notes: [...a.notes, 'Thrilled. This is his vision of power.'] } :
        a
      ),
      flags: [...(state.flags || []), 'leveraged_files'],
    },
  }),

  // ═══════════════════════════════════════════════════════════════════
  // TURN 1 — RELEASE path branches
  // ═══════════════════════════════════════════════════════════════════

  'c1_a': (state) => ({
    narrative: `The East Room is blindingly white under the intense heat of the television lights, capturing the historic gravity of the moment. Every major network on the planet is carrying this feed live. You step up to the polished mahogany podium, feeling the heavy brass of the presidential seal beneath your fingertips, and take a slow, deep breath. The teleprompter glass reflects the opening lines, but you know perfectly well that the words scrolling there were drafted by a panicked, risk-averse committee—they are cautious, heavily lawyered, and utterly bloodless. 

The real question, the one keeping your Chief of Staff awake right now, is whether you are going to go off-script and burn the establishment down on live television. In the front row, the veteran NYT correspondent has her pen poised, her eyes locked on you like a hawk. In the back of the crowded room, a Fox News camera operator gives you a subtle, encouraging thumbs up. Forty-seven million Americans are watching from their living rooms, holding their collective breath. The silence in the room is absolute, heavy with the terrifying potential of what you are about to do.`,
    speakerLines: [
      { character: 'Chief of Staff', line: `You have exactly eight minutes before the Asian financial markets open and react to this. Whatever you are going to say, say it fast, and for the love of God, please stick to the prompter.` },
      { character: 'NYT Reporter', line: `Mr. President! Can you definitively confirm that sitting, prominent members of your own political party appear in these unredacted documents? And if so, will you publicly call for their immediate resignation tonight?` },
      { character: 'Senior Strategist', line: `Don't you dare flinch now, sir. Name the names. Break the system. The base will carry you through the ensuing storm on their shoulders.` },
      { character: 'Vice President', line: `If you name names from this podium, you are personally acting as judge and jury. You will face defamation suits by sunrise, and the party will fracture.` }
    ],
    ticker: [
      { id: 'c1a_t1', source: 'AP', headline: 'BREAKING: President steps to podium to address deeply divided nation on explosive Epstein declassification', urgency: 'breaking', requiresResponse: false },
      { id: 'c1a_t2', source: 'CNN', headline: 'Dow futures plunge an astonishing 400 points as Wall Street nervously anticipates presidential address', urgency: 'high', requiresResponse: false },
      { id: 'c1a_t3', source: 'Fox News', headline: 'Massive crowds of MAGA faithful rally outside White House gates in unprecedented show of populist support', urgency: 'medium', requiresResponse: false },
      { id: 'c1a_t4', source: 'Truth Social', headline: 'THE STORM IS FINALLY HERE! TRUST THE PLAN! THE SWAMP IS ABOUT TO BE DRAINED!', urgency: 'high', requiresResponse: false },
      { id: 'c1a_t5', source: 'Reuters', headline: 'Global audiences tune in as US President prepares to deliver potentially historic, paradigm-shifting remarks', urgency: 'low', requiresResponse: false }
    ],
    choices: [
      { id: 'c1_a_1', label: 'Stick to the script — measured and presidential', risk: 'low', hint: 'Safe. Forgettable. The story becomes about the documents, not about you.' },
      { id: 'c1_a_2', label: 'Go off-script and name specific individuals', risk: 'high', hint: 'Historic television. But defamation lawsuits will arrive by morning.' },
      { id: 'c1_a_3', label: 'Announce a special prosecutor with full subpoena power', risk: 'nuclear', hint: 'Unleashes an investigation you cannot control. It may come back to you.' },
    ],
    stateUpdates: {
      turn: 2,
      date: 'January 30, 2025',
      crisisLevel: 'critical',
      approvalRating: state.approvalRating + 4,
      approvalByGroup: {
        ...state.approvalByGroup,
        maga_base: Math.min(99, state.approvalByGroup.maga_base + 3),
        independents: state.approvalByGroup.independents + 5,
        senate_republicans: state.approvalByGroup.senate_republicans - 8,
      },
      legalExposure: state.legalExposure + 3,
      currentSceneTitle: 'Prime Time',
      currentBriefing: 'You are live. The nation is watching. What kind of president are you?',
    },
  }),

  'c1_b': (state) => ({
    narrative: `The unredacted documents quietly hit the Federal Register at exactly 5:47 AM Eastern Time. There is no grand press conference, no polished presidential statement from the Oval Office. There is just a simple, devastating hyperlink on a generic .gov website, followed closely by the slow-building, deafening roar of a nation waking up and reading the absolute worst of its own elite class. 

By 7:00 AM, all three major cable networks have abruptly broken into their standard morning shows with glaring red breaking news graphics. By 8:00 AM, the name of a highly prominent, deeply respected Senator is trending worldwide across every social media platform. By 9:00 AM, the Senator's panicked office releases a furious, typo-ridden statement calling the documents "maliciously fabricated." By 10:00 AM, relentless investigative journalists cross-reference original court records and definitively confirm they are not. You watch the entire catastrophic spectacle unfold on the television screens in the private residence, eating a quiet breakfast of eggs and toast, saying absolutely nothing. The silence is your strategy, but the vacuum you created is violently sucking all the oxygen out of Washington.`,
    speakerLines: [
      { character: 'Chief of Staff', line: `The strategic silence is currently working. Every single journalist in Washington is furiously writing about the horrifying contents of the documents, not about our role in releasing them. But we cannot stay quiet forever—the Hill is forcefully demanding a response.` },
      { character: 'Vice President', line: `Sir, Senator Mitchell is holding on line two. He sounds... he's not well, sir. He's hyperventilating. He's desperately asking if you personally knew his name was in there before you authorized the release.` },
      { character: 'Attorney General', line: `We are getting highly aggressive preliminary calls from three major foreign embassies requesting urgent meetings. The UK ambassador just explicitly used the word "betrayal" with the State Department.` },
      { character: 'Senior Strategist', line: `Let them burn. Every single one of them. The longer we stay quiet, the more they panic and turn on each other. Do not give them a life raft.` }
    ],
    ticker: [
      { id: 'c1b_t1', source: 'NYT', headline: 'BREAKING: Respected Senator Mitchell explicitly named in unredacted Epstein documents, fiercely denies all allegations', urgency: 'breaking', requiresResponse: false },
      { id: 'c1b_t2', source: 'Reuters', headline: 'UK government takes extraordinary step of recalling ambassador from Washington for "urgent consultations"', urgency: 'high', requiresResponse: false },
      { id: 'c1b_t3', source: 'Fox News', headline: 'Explosive documents definitively confirm what middle America suspected all along — the corrupt swamp is entirely real', urgency: 'high', requiresResponse: false },
      { id: 'c1b_t4', source: 'AP', headline: 'US Financial markets open sharply lower as investors panic amid unprecedented D.C. political chaos', urgency: 'medium', requiresResponse: false },
      { id: 'c1b_t5', source: 'CNN', headline: 'White House remains eerily silent as cascading scandal threatens to consume dozens of political careers', urgency: 'medium', requiresResponse: false }
    ],
    choices: [
      { id: 'c1_b_1', label: 'Take Senator Mitchell\'s call — hear him out', risk: 'low', hint: 'Shows mercy. But it could look like you\'re protecting your own.' },
      { id: 'c1_b_2', label: 'Issue a terse statement: "The documents speak for themselves"', risk: 'medium', hint: 'Cold. Effective. Makes enemies of everyone named.' },
      { id: 'c1_b_3', label: 'Tweet: "No one is above the law. NO ONE."', risk: 'nuclear', hint: 'The base explodes with approval. But you just declared war on your own party.' },
    ],
    stateUpdates: {
      turn: 2,
      date: 'January 30, 2025',
      crisisLevel: 'critical',
      approvalRating: state.approvalRating + 6,
      approvalByGroup: {
        ...state.approvalByGroup,
        maga_base: Math.min(99, state.approvalByGroup.maga_base + 4),
        independents: state.approvalByGroup.independents + 8,
        senate_republicans: state.approvalByGroup.senate_republicans - 18,
      },
      legalExposure: state.legalExposure + 2,
      currentSceneTitle: 'The Morning After',
      currentBriefing: 'The documents are out. The fallout is just beginning. Three fires are burning and you can only fight one.',
      foreignRelations: state.foreignRelations.map(r =>
        r.country === 'Israel' ? { ...r, relationship: 'strained' as const, activeIssues: [...r.activeIssues, 'Epstein diplomatic fallout'] } : r
      ),
    },
  }),

  'c1_c': (state) => ({
    narrative: `At 11:47 PM, you sit completely alone in the dim light of the Oval Office with a secure, encrypted phone and a single, crisp piece of paper bearing four names. The Chief of Staff has already abruptly left the building—he vaguely claimed he had an urgent "family matter," but you know perfectly well he simply doesn't want to be in the room for this historic, brutal purge. 

The first call goes to a powerful, tenured congressman from Florida. He picks up on the second ring, his breathing shallow. His voice is already noticeably shaking. He knows exactly why the President is calling him at midnight. You don't raise your voice; you calmly, coldly give him the non-negotiable terms: resign by Friday, cite unspecified personal health reasons, and the highly classified documents naming him will eventually be released with minimal executive commentary. Refuse, and the release will be accompanied by a devastating, prime-time presidential statement explicitly highlighting his involvement. The congressman is openly, pathetically crying when you hang up the receiver. You take a sip of water, draw a line through his name with a black pen, and look at the next target on the list. The night is young.`,
    speakerLines: [
      { character: 'Senior Strategist', line: `That's two down, two left to go. The Florida congressman will announce his sudden retirement tomorrow morning. The federal judge from the Third Circuit is stubbornly lawyering up, though — he may actually try to fight this.` },
      { character: 'Attorney General', line: `I am officially recusing myself from all matters related to these files effective immediately. I've sent a formal, drafted letter to the Deputy AG. I will absolutely not be a part of this illegal coercion.` },
      { character: 'Vice President', line: `Sir, I urgently need to tell you something. I've just been contacted directly by the Washington Post. They are aggressively asking about late-night calls made from the White House to individuals named in the files. They are explicitly calling it a "purge."` },
      { character: 'Chief of Staff', line: `I warned you this wouldn't stay quiet. If they have the call logs, this goes from a ruthless political maneuver to a massive, impeachable abuse of executive power.` }
    ],
    ticker: [
      { id: 'c1c_t1', source: 'AP', headline: 'BREAKING: Powerful Florida congressman announces completely unexpected surprise resignation, vaguely cites "personal health reasons"', urgency: 'breaking', requiresResponse: false },
      { id: 'c1c_t2', source: 'NYT', headline: 'EXCLUSIVE: Deep sources allege White House made threatening late-night calls to prominent figures named in Epstein files', urgency: 'breaking', requiresResponse: false },
      { id: 'c1c_t3', source: 'CNN', headline: 'Leading constitutional scholars fiercely warn of potential historic abuse of presidential power amid resignation wave', urgency: 'high', requiresResponse: false },
      { id: 'c1c_t4', source: 'Fox News', headline: 'President takes decisive, necessary action on Epstein revelations; establishment figures finally facing true accountability', urgency: 'high', requiresResponse: false },
      { id: 'c1c_t5', source: 'Truth Social', headline: 'THE PRESIDENT IS CLEANING HOUSE! FINALLY! THE DEEP STATE IS RESIGNING IN TERROR!', urgency: 'medium', requiresResponse: false }
    ],
    choices: [
      { id: 'c1_c_1', label: 'Continue the calls — finish the list', risk: 'high', hint: 'You\'ve started this. Stopping now looks weak and leaves witnesses.' },
      { id: 'c1_c_2', label: 'Stop and release all files publicly to change the story', risk: 'medium', hint: 'Pivot to transparency. But the calls you already made are on the record.' },
      { id: 'c1_c_3', label: 'Fire the AG before he talks', risk: 'nuclear', hint: 'Saturday Night Massacre vibes. The comparison will be immediate and devastating.' },
    ],
    stateUpdates: {
      turn: 2,
      date: 'January 30, 2025',
      crisisLevel: 'constitutional',
      approvalRating: state.approvalRating - 2,
      approvalByGroup: {
        ...state.approvalByGroup,
        maga_base: Math.min(99, state.approvalByGroup.maga_base + 6),
        independents: state.approvalByGroup.independents - 8,
        senate_republicans: state.approvalByGroup.senate_republicans - 20,
      },
      legalExposure: state.legalExposure + 25,
      currentSceneTitle: 'The Purge',
      currentBriefing: 'Two resignations secured. The AG has recused. The Post is asking questions. You are on the edge.',
      advisors: state.advisors.map(a => 
        a.id === 'ag' ? { ...a, loyalty: 'resigned' as const, influence: 0, notes: [...a.notes, 'Formally recused. May testify.'] } :
        a.id === 'cos' ? { ...a, loyalty: 'plotting' as const, notes: [...a.notes, 'Left the building during the calls. Distancing.'] } :
        a
      ),
    },
  }),

  // ═══════════════════════════════════════════════════════════════════
  // TURN 1 — SEAL path branches
  // ═══════════════════════════════════════════════════════════════════

  'c2_a': (state) => ({
    narrative: `The Director of the FBI arrives at the White House unannounced, slipping through the East Wing entrance—the only one the press pool cameras cannot see. He is carrying a heavily encrypted tablet containing a highly sensitive preliminary analysis of who inside the West Wing had both the required security clearance to access the raw files and the technical capability to orchestrate the leak. 

The suspect list he slides across your desk is disturbingly, terrifyingly short: exactly four people. As your eyes scan the names, your stomach drops—one of them is currently sitting across the room from you right now. The internal investigation will be exceptionally quiet, the Director repeatedly assures you. He proposes mandatory polygraphs for all senior staff. Complete seizure of personal and burner phone records. Deep-dive sweeps of encrypted email metadata. "This is simply standard counterintelligence protocol, Mr. President," he says, his voice devoid of any emotion, acting as if there is absolutely anything standard about ruthlessly investigating your own inner circle. Paranoia begins to seep into the Oval Office like a cold, toxic gas.`,
    speakerLines: [
      { character: 'Chief of Staff', line: `If we mandate polygraphs for the senior staff, it will instantaneously leak to the press. The desperate act of looking for a leaker will violently become the entire story. We need to be utterly surgical about this.` },
      { character: 'Senior Strategist', line: `Forget the damn polygraphs, they're unreliable anyway. Check exactly who has been having off-the-record drinks with reporters. Pull the private phone records and the visitor logs. We find the rat, and we publicly destroy them.` },
      { character: 'Vice President', line: `Mr. President, I want to formally and voluntarily submit to whatever invasive investigation you see fit. I have absolutely nothing to hide. Furthermore, I would strongly encourage everyone else in this room to do exactly the same.` },
      { character: 'Attorney General', line: `Using the FBI to investigate your own political staff without a formal criminal referral is legally perilous. If the Inspector General catches wind of this, we are looking at obstruction charges.` }
    ],
    ticker: [
      { id: 'c2a_t1', source: 'NYT', headline: 'Inside the bunker: Anonymous sources describe highly toxic "atmosphere of deep suspicion" gripping the West Wing', urgency: 'medium', requiresResponse: false },
      { id: 'c2a_t2', source: 'Fox News', headline: 'President rightfully takes decisive, uncompromising action to aggressively protect highly sensitive national security documents', urgency: 'medium', requiresResponse: false },
      { id: 'c2a_t3', source: 'AP', headline: 'Senate Democrats officially file sweeping emergency FOIA request targeting hidden Epstein-related White House documents', urgency: 'high', requiresResponse: false },
      { id: 'c2a_t4', source: 'Reuters', headline: 'Paranoia inside the administration reportedly stalling major domestic policy initiatives, insiders claim', urgency: 'high', requiresResponse: false },
      { id: 'c2a_t5', source: 'Truth Social', headline: 'THE DEEP STATE MOLES WILL BE FOUND AND PROSECUTED TO THE FULLEST EXTENT OF THE LAW!', urgency: 'medium', requiresResponse: false }
    ],
    choices: [
      { id: 'c2_a_1', label: 'Polygraph everyone — including the VP', risk: 'high', hint: 'Thorough but brutal. The VP volunteered, but the optics of testing your own VP are terrible.' },
      { id: 'c2_a_2', label: 'Focus on phone records only — quiet and deniable', risk: 'low', hint: 'Less invasive, but may not find the source in time.' },
      { id: 'c2_a_3', label: 'Set a trap — feed different versions of a fake document to each suspect', risk: 'nuclear', hint: 'Counterintelligence tradecraft. But if the fake doc leaks, you\'ve been caught planting disinformation.' },
    ],
    stateUpdates: {
      turn: 2,
      date: 'January 31, 2025',
      crisisLevel: 'elevated',
      approvalRating: state.approvalRating - 2,
      approvalByGroup: {
        ...state.approvalByGroup,
        maga_base: state.approvalByGroup.maga_base - 1,
        senate_republicans: state.approvalByGroup.senate_republicans - 3,
      },
      legalExposure: state.legalExposure + 6,
      currentSceneTitle: 'The Mole Hunt',
      currentBriefing: 'The investigation is underway. Trust in the West Wing is evaporating by the hour.',
    },
  }),

  'c2_b': (state) => ({
    narrative: `The Senate SCIF is a secure, windowless, electromagnetically shielded room buried three floors beneath the Capitol building. You have reluctantly agreed to an emergency, highly classified briefing for the "Gang of Eight"—the top four congressional leaders from both parties, along with the chairs and ranking members of the intelligence committees. 

The thick, red-stamped binders are meticulously laid out on the sterile metal table, each one individually numbered and ruthlessly tracked. There are no cell phones allowed, no written notes permitted, and absolutely no staff present. It is just eight powerful senators, your Attorney General, and you. The room is dead silent. The Republican Senate Majority Leader reads the unredacted pages for eleven agonizing minutes without speaking a single word. When he finally looks up, his face is physically changed—he looks ten years older. Across the table, the Democratic Minority Leader is staring into space; you can literally see him composing his devastating public statement in his head. The Pandora's box is cracked open, and the monsters are crawling out.`,
    speakerLines: [
      { character: 'Senate Majority Leader', line: `Mr. President... some of these names in this binder... these are good men I have served with for over twenty years. I urgently need time to process this. We absolutely cannot let this go public without a coordinated transition plan.` },
      { character: 'Attorney General', line: `I want to aggressively emphasize to everyone in this room that these documents are strictly classified under Title 18, Section 798. Any unauthorized disclosure to the press would be prosecuted as a severe federal crime.` },
      { character: 'Chief of Staff', line: `Sir, the Minority Leader just abruptly left the SCIF and immediately asked his senior aide to urgently schedule a meeting with the Washington Post editorial board. It's starting. We have maybe thirty-six hours before this detonates.` },
      { character: 'Vice President', line: `You just handed the opposition party the loaded gun they've been begging for. They aren't going to keep this quiet. They are going to selectively leak it to destroy us while protecting their own.` }
    ],
    ticker: [
      { id: 'c2b_t1', source: 'AP', headline: 'BREAKING: Congressional leaders emerge from emergency classified White House briefing looking "visibly shaken and pale"', urgency: 'high', requiresResponse: false },
      { id: 'c2b_t2', source: 'CNN', headline: 'EXCLUSIVE: Deep sources claim unprecedented classified Epstein briefing left veteran senators "completely stunned"', urgency: 'breaking', requiresResponse: false },
      { id: 'c2b_t3', source: 'Fox News', headline: 'What exactly is the corrupt establishment desperately trying to hide? Viewers furiously demand full transparency now!', urgency: 'high', requiresResponse: false },
      { id: 'c2b_t4', source: 'NYT', headline: 'Senate Minority Leader abruptly cancels all scheduled afternoon events following highly secretive intelligence briefing', urgency: 'medium', requiresResponse: false },
      { id: 'c2b_t5', source: 'Politico', headline: 'Rumors of massive impending resignations sweeping through Capitol Hill as aides scramble for information', urgency: 'high', requiresResponse: false }
    ],
    choices: [
      { id: 'c2_b_1', label: 'Demand a bipartisan agreement to keep the briefing sealed', risk: 'low', hint: 'Reasonable, but Democrats have no incentive to cooperate.' },
      { id: 'c2_b_2', label: 'Pre-empt the leak — release a curated summary to the press', risk: 'medium', hint: 'Controlled disclosure. But "curated" will be read as "redacted to protect allies."' },
      { id: 'c2_b_3', label: 'Threaten to release everything if anyone leaks', risk: 'nuclear', hint: 'Mutually assured destruction. Makes you look desperate, but it might actually work.' },
    ],
    stateUpdates: {
      turn: 2,
      date: 'February 1, 2025',
      crisisLevel: 'critical',
      approvalRating: state.approvalRating - 4,
      approvalByGroup: {
        ...state.approvalByGroup,
        maga_base: state.approvalByGroup.maga_base - 6,
        independents: state.approvalByGroup.independents - 3,
      },
      legalExposure: state.legalExposure + 3,
      currentSceneTitle: 'The Briefing',
      currentBriefing: 'The senators have seen the files. The clock is now ticking on a leak from the Hill.',
    },
  }),

  'c2_c': (state) => ({
    narrative: `You say it quietly, almost casually, while staring intensely at the Resolute Desk. "The most sensitive pages. The ones explicitly naming the foreign nationals. Remove them from the file immediately before absolutely anyone else sees them." 

The Attorney General doesn't move. He completely stops breathing. He's staring at you with wide eyes as if you've just casually ordered him to jump from the roof of the White House. The Chief of Staff turns away from the reinforced window and looks at you both with the hollow, terrified expression of a man watching a horrific multi-car crash in terrifying slow motion. The antique clock on the mantle strikes exactly midnight, its chimes echoing unnaturally loud in the dead silence of the Oval Office. Somewhere heavily guarded in the DOJ building, the unredacted original documents sit in a secure vault. By morning, you have just decreed, some of them will simply cease to exist. The rubicon has been crossed.`,
    speakerLines: [
      { character: 'Attorney General', line: `Mr. President... I absolutely cannot do what you are asking me to do. This is the willful destruction of classified evidence in a matter of supreme federal interest. I would be committing a severe felony. I would be permanently disbarred. I would go to federal prison.` },
      { character: 'Chief of Staff', line: `We need to aggressively stop this conversation right now. Right this second. Sir, you do not know who else is listening, and there are almost certainly recordings—` },
      { character: 'Senior Strategist', line: `The AG is completely right about the letter of the law, but he is completely wrong about the reality of the politics. There are other, quieter ways to make sensitive pages miraculously disappear. The DOJ vault isn't the only copy we have.` },
      { character: 'Vice President', line: `If we intentionally destroy those pages, and it eventually leaks—which it always does—we are no longer talking about a political scandal. We are talking about the complete collapse of this administration.` }
    ],
    ticker: [
      { id: 'c2c_t1', source: 'AP', headline: 'BREAKING: Attorney General abruptly and unexpectedly schedules "personal day" amid intense Epstein document review', urgency: 'medium', requiresResponse: false },
      { id: 'c2c_t2', source: 'NYT', headline: 'EXCLUSIVE: Deep sources warn of unprecedented internal tension at DOJ over highly irregular handling of classified files', urgency: 'high', requiresResponse: false },
      { id: 'c2c_t3', source: 'CNN', headline: 'Leading legal experts sternly warn: Willful destruction of sensitive federal records carries up to 3 years in federal prison', urgency: 'high', requiresResponse: false },
      { id: 'c2c_t4', source: 'Reuters', headline: 'Speculation mounts over potential DOJ resignations as White House demands absolute loyalty', urgency: 'high', requiresResponse: false },
      { id: 'c2c_t5', source: 'Fox News', headline: 'Stock market unexpectedly rallies on exceptionally strong jobs report, completely ignoring Beltway drama', urgency: 'low', requiresResponse: false }
    ],
    choices: [
      { id: 'c2_c_1', label: 'Back down — tell the AG it was a test of loyalty', risk: 'medium', hint: 'Humiliating, but it stops the bleeding. The AG won\'t believe you.' },
      { id: 'c2_c_2', label: 'Fire the AG and appoint someone who will comply', risk: 'nuclear', hint: 'Saturday Night Massacre 2.0. Impeachment proceedings could begin within days.' },
      { id: 'c2_c_3', label: 'Find the other copies yourself — go around the DOJ', risk: 'high', hint: 'Back channels through intelligence agencies. Dangerous, possibly treasonous, but no paper trail.' },
    ],
    stateUpdates: {
      turn: 2,
      date: 'January 30, 2025',
      crisisLevel: 'constitutional',
      approvalRating: state.approvalRating,
      approvalByGroup: { ...state.approvalByGroup },
      legalExposure: Math.min(100, state.legalExposure + 35),
      currentSceneTitle: 'Obstruction',
      currentBriefing: 'You have asked the Attorney General to destroy evidence. He has refused. The next move determines whether this presidency survives.',
      advisors: state.advisors.map(a => 
        a.id === 'ag' ? { ...a, loyalty: 'plotting' as const, notes: [...a.notes, 'Refused direct order. Likely documenting everything.'] } :
        a.id === 'cos' ? { ...a, loyalty: 'plotting' as const, notes: [...a.notes, 'Warned about recordings. May be cooperating with AG.'] } :
        a
      ),
    },
  }),

  // ═══════════════════════════════════════════════════════════════════
  // TURN 1 — LEVERAGE path branches
  // ═══════════════════════════════════════════════════════════════════

  'c3_a': (state) => ({
    narrative: `Senator Caldwell answers on the third ring. He represents Iowa — corn, soybeans, and the kind of stubborn independence that makes the Senate ungovernable. He's been threatening to vote against the tax reconciliation bill, and he has the numbers to sink it. You've never liked him. But tonight, you have something he doesn't know you have. "Senator," you begin, "I want to talk about your vote on Thursday. And then I want to talk about a trip you took to the Caribbean in 2014." The line goes very, very quiet.`,
    speakerLines: [
      { character: 'Senior Strategist', line: 'Caldwell folded. He\'ll vote yes on Thursday and he\'ll keep his mouth shut. One down.' },
      { character: 'Chief of Staff', line: 'I wasn\'t in the room for that call, and I don\'t want to know what was said. But if Caldwell records calls — and senators do — we have a problem.' },
      { character: 'Vice President', line: 'Mr. President, I\'ve been hearing things from the Hill. People are scared. Scared people do unpredictable things.' },
    ],
    ticker: [
      { id: 't9', source: 'AP', headline: 'Senator Caldwell reverses position on tax bill, cites "new information"', urgency: 'high', requiresResponse: false },
      { id: 't10', source: 'NYT', headline: 'White House arm-twisting intensifies ahead of key vote', urgency: 'medium', requiresResponse: false },
      { id: 't11', source: 'CNN', headline: 'Sources: Multiple senators report receiving "unusual" calls from White House', urgency: 'high', requiresResponse: true },
      { id: 't12', source: 'Truth Social', headline: 'THE ART OF THE DEAL IS BACK', urgency: 'medium', requiresResponse: false },
    ],
    choices: [
      { id: 'lev_a_1', label: 'Press the advantage — call two more senators tonight', risk: 'high', hint: 'Momentum is everything. But each call doubles the exposure.' },
      { id: 'lev_a_2', label: 'Secure the tax vote and stop — destroy the list', risk: 'medium', hint: 'Take the win and burn the evidence. But you lose future leverage.' },
      { id: 'lev_a_3', label: 'Caldwell is talking to the FBI. Pre-empt with a pardon offer.', risk: 'nuclear', hint: 'Offering a pardon to silence a witness is textbook obstruction.' },
    ],
    stateUpdates: {
      turn: 2,
      date: 'January 31, 2025',
      crisisLevel: 'critical',
      approvalRating: state.approvalRating + 1,
      approvalByGroup: {
        ...state.approvalByGroup,
        maga_base: Math.min(99, state.approvalByGroup.maga_base + 2),
        senate_republicans: state.approvalByGroup.senate_republicans - 10,
      },
      legalExposure: state.legalExposure + 18,
      currentSceneTitle: 'The Call',
      currentBriefing: 'Caldwell has flipped. The tax bill will pass. But at what cost?',
    },
  }),

  'c3_b': (state) => ({
    narrative: `The secure line to the British Prime Minister is routed through the Situation Room. What you're about to do has no precedent in modern American diplomacy. A senior member of the British establishment — close to the Crown — appears in the Epstein files. Not peripherally. Centrally. You are about to tell the leader of America's closest ally that you know, and that you expect something in return. The trade deal. The intelligence-sharing agreement. The UN vote on Iran. The ask is enormous. The leverage is absolute. The aide patching the call looks at you with something approaching horror.`,
    speakerLines: [
      { character: 'Chief of Staff', line: 'Sir, I am formally advising against this call. I want that on the record. What you are describing is — there is no precedent for this. None.' },
      { character: 'Senior Strategist', line: 'There\'s no precedent for a lot of things that work. The Brits need us more than we need them. They\'ll cave.' },
      { character: 'Attorney General', line: 'I have tendered my resignation effective immediately. It will be on your desk by morning.' },
    ],
    ticker: [
      { id: 't9', source: 'Reuters', headline: 'BREAKING: US Attorney General resigns, cites "irreconcilable differences"', urgency: 'breaking', requiresResponse: true },
      { id: 't10', source: 'NYT', headline: 'Sources: AG resignation linked to dispute over classified document handling', urgency: 'breaking', requiresResponse: false },
      { id: 't11', source: 'AP', headline: 'UK-US relations described as "under severe strain" by diplomatic sources', urgency: 'high', requiresResponse: false },
      { id: 't12', source: 'Fox News', headline: 'AG departure opens door for stronger law enforcement leadership', urgency: 'medium', requiresResponse: false },
    ],
    choices: [
      { id: 'lev_b_1', label: 'Accept the AG\'s resignation and appoint a loyalist', risk: 'high', hint: 'You need someone who won\'t ask questions. The Senate confirmation will be ugly.' },
      { id: 'lev_b_2', label: 'Refuse the resignation and try to bring the AG back in line', risk: 'medium', hint: 'The AG knows too much to let go. But keeping an enemy inside the tent is dangerous.' },
      { id: 'lev_b_3', label: 'Make the call to the British PM anyway — you\'ve come too far to stop', risk: 'nuclear', hint: 'International blackmail without your AG. You are completely exposed.' },
    ],
    stateUpdates: {
      turn: 2,
      date: 'January 31, 2025',
      crisisLevel: 'constitutional',
      approvalRating: state.approvalRating - 5,
      approvalByGroup: {
        ...state.approvalByGroup,
        independents: state.approvalByGroup.independents - 12,
        senate_republicans: state.approvalByGroup.senate_republicans - 15,
      },
      legalExposure: Math.min(100, state.legalExposure + 30),
      currentSceneTitle: 'The Resignation',
      currentBriefing: 'The Attorney General has resigned. The nation smells blood. And you still have the British PM on hold.',
      advisors: state.advisors.map(a =>
        a.id === 'ag' ? { ...a, loyalty: 'resigned' as const, influence: 0, notes: [...a.notes, 'Resigned. Expected to cooperate with investigators.'] } : a
      ),
    },
  }),

  'c3_c': (state) => ({
    narrative: `You stare down at the printed list for a very, very long time. Four names. Each one is a devastating political weapon. Each one is a massive, impeachable crime waiting to happen if you choose to use it. You can feel the gravitational pull of that dark power, the temptation to bend Washington to your absolute will. 

But then, you slowly pick up the list, walk over to the crackling Oval Office fireplace, and hold the edge of the paper to the open flame. You watch the names curl, blacken, and turn to ash. The Chief of Staff exhales a long, shaky breath, watching it burn with profound, visible relief. The Attorney General, who had been standing tensely near the heavy oak door with his coat on and his resignation letter already half-written in his mind, slowly takes his coat off and sits back down on the sofa. Something fundamental has shifted. The room feels entirely different—morally lighter, but also politically emptier. The terrifying, absolute power you held in your hands just five minutes ago is now nothing more than gray ash in the grate. You chose the hard way.`,
    speakerLines: [
      { character: 'Attorney General', line: `Thank you, Mr. President. I mean that sincerely, from the bottom of my heart. I will immediately prepare a clean release protocol—full, unvarnished transparency, no strategic redactions, no political games. We are going to do this the right way.` },
      { character: 'Chief of Staff', line: `This was absolutely the right call, sir. Now we urgently need to get ahead of the narrative. Full release, an aggressive morning briefing, and we frame this as the single most transparent, courageous administration in American history.` },
      { character: 'Senior Strategist', line: `You just willingly threw away the most powerful political hand any sitting president has ever held in the history of this country. I really hope "transparency" keeps you warm at night when the Senate inevitably turns on you.` },
      { character: 'Vice President', line: `You did the right thing. But doing the right thing in Washington rarely goes unpunished. Brace yourself for the incoming fire.` }
    ],
    ticker: [
      { id: 'c3c_t1', source: 'AP', headline: 'White House aggressively signals imminent, completely unredacted release of all Epstein-related documents', urgency: 'high', requiresResponse: false },
      { id: 'c3c_t2', source: 'Fox News', headline: 'Supporters passionately praise President\'s unprecedented, courageous commitment to absolute transparency', urgency: 'medium', requiresResponse: false },
      { id: 'c3c_t3', source: 'NYT', headline: 'In rare move, White House voluntarily cedes leverage, promises fully independent document release', urgency: 'medium', requiresResponse: false },
      { id: 'c3c_t4', source: 'CNN', headline: 'Analysis: Can a radical pivot to total transparency actually restore shattered public trust in government?', urgency: 'low', requiresResponse: false },
      { id: 'c3c_t5', source: 'Politico', headline: 'Establishment panic sets in as President refuses to play traditional Washington protection games', urgency: 'high', requiresResponse: false }
    ],
    choices: [
      { id: 'lev_c_1', label: 'Release the files with a presidential letter calling for accountability', risk: 'low', hint: 'Presidential. Historic. But you still take the hit for what\'s in those files.' },
      { id: 'lev_c_2', label: 'Pair the release with a call for a bipartisan reform commission', risk: 'medium', hint: 'Moves the conversation from scandal to reform. Smart politics, but slow.' },
      { id: 'lev_c_3', label: 'Release the files, then immediately pivot to the China tariff crisis', risk: 'high', hint: 'Change the subject. The files become yesterday\'s news. But it looks like you\'re running.' },
    ],
    stateUpdates: {
      turn: 2,
      date: 'January 30, 2025',
      crisisLevel: 'elevated',
      approvalRating: state.approvalRating + 2,
      approvalByGroup: {
        ...state.approvalByGroup,
        maga_base: state.approvalByGroup.maga_base - 4,
        independents: state.approvalByGroup.independents + 6,
        senate_republicans: state.approvalByGroup.senate_republicans + 8,
      },
      legalExposure: Math.max(0, state.legalExposure - 15),
      currentSceneTitle: 'Redemption',
      currentBriefing: 'The list is ash. The files will be released clean. You chose transparency over power. The question is whether it was worth it.',
      advisors: state.advisors.map(a =>
        a.id === 'ag' ? { ...a, loyalty: 'loyal' as const, notes: [...a.notes, 'Deeply grateful. Renewed commitment.'] } :
        a.id === 'strat' ? { ...a, loyalty: 'wavering' as const, influence: Math.max(0, a.influence - 15), notes: [...a.notes, 'Disgusted by the decision. Considering resignation.'] } :
        a.id === 'cos' ? { ...a, loyalty: 'loyal' as const, notes: [...a.notes, 'Relieved. Back on board.'] } :
        a
      ),
    },
  }),
};

// ─── Generic fallback branches for deep turns ────────────────────────
// When the player reaches a branch we haven't hand-written, generate a
// plausible continuation based on the current state.

function generateFallbackResponse(state: GameState, choiceLabel: string): NarrativeResponse {
  // Increment time normally so we don't skip Act triggers
  const turn = state.turn + 1;
  const daysPassed = Math.floor(Math.random() * 14) + 5; // 5 to 18 days
  const currentDay = parseInt(state.date.split(' ')[1]) || 28;
  const newDay = currentDay + daysPassed;
  const month = newDay > 31 ? (state.date.includes('January') ? 'February' : 'March') : (state.date.includes('January') ? 'January' : 'February');
  const dayOfMonth = newDay > 31 ? Math.max(1, newDay - 31) : newDay;

  const isHighRisk = state.legalExposure > 60;
  const isLowApproval = state.approvalRating < 35;

  const narratives = [
    `Weeks have blurred together into a dizzying, exhausting marathon. The West Wing no longer operates on typical political strategy; it runs purely on cold coffee, adrenaline, and pervasive, quiet fear. Your highly scrutinized decision to "${choiceLabel}" set off a volatile chain reaction across the Beltway that absolutely no one fully understands yet. 

The Chief of Staff has brutally cancelled all non-essential meetings, turning the Executive Office Building into a paranoid fortress. Inside the windowless Situation Room, three massive plasma screens simultaneously display three different cable news networks—all of them showing your face, all of them telling a wildly different, deeply polarized story about who you are and what you are doing to the country. Outside the gates, the protests have settled into a permanent, rhythmic hum of anger that you can feel through the floorboards. The presidency has become a siege.`,

    `Time jumps forward ruthlessly. It is now ${month}. The Oval Office smells stale—a mixture of cold coffee, dry-cleaning fluid, and nervous sweat. You made your incredibly controversial move, and now the vast, uncaring machinery of consequence is grinding forward. 

Phone calls come in aggressive, relentless waves. Frantic allies are checking in, desperately seeking reassurance you cannot provide, while political enemies are relentlessly probing your weak flanks for a fatal opening. The daily intelligence brief sits entirely unread on your desk, a grim reminder that the dangerous outside world hasn't stopped turning just because Washington is consuming itself alive. You rub your eyes, stare at the Resolute Desk, and realize that surviving the day is no longer a metaphor—it is the only objective you have left.`,

    `The morning light slicing through the Oval Office windows is thin, gray, and unforgiving. Your deeply polarizing decision to "${choiceLabel.toLowerCase()}" is still being viciously dissected on every single media platform, cable panel, and editorial board in the country. 

Just as you sit down, a breathless courier arrives from the Defense Department carrying a sealed, highly classified envelope from the Pentagon. It is completely unrelated to your current domestic nightmares—a sudden flare-up in a region you haven't thought about in weeks. It is a brutal, sobering reminder that the presidency is never just one crisis at a time; it is a relentless onslaught of impossible choices. You sign for the envelope, knowing perfectly well that the moment you open it, another timer will start ticking. Every single day in this building feels like an entire month.`,
  ];

  const speakerSets = [
    [
      { character: 'Chief of Staff', line: 'We\'re getting incoming from the Hill. Three senators want meetings. Two of them are friendly. One of them is not.' },
      { character: 'Vice President', line: 'Sir, I think we need to talk about the long game here. Where does this end? What does the exit look like?' },
    ],
    [
      { character: 'Senior Strategist', line: 'The base is holding. That\'s what matters. Everything else is noise from people who were never going to vote for us anyway.' },
      { character: 'Attorney General', line: 'I have an update on the legal front. It\'s... complicated. Can we speak privately?' },
    ],
    [
      { character: 'Chief of Staff', line: 'CNN is running a countdown clock. A countdown clock, sir. "Days of Crisis," they\'re calling it. We need to change the subject.' },
      { character: 'Senate Majority Leader', line: 'Mr. President, I\'m calling as a friend. You\'re losing the caucus. I can hold them for maybe another week, but you need to give me something.' },
    ],
  ];

  const idx = Math.floor(Math.random() * narratives.length);

  const genericChoicePool = [
    { id: `gen_${turn}_1`, label: 'Hold a hostile press conference to attack the media', risk: 'high', hint: 'Play to the base, but risk an unforced error on live TV.' },
    { id: `gen_${turn}_2`, label: 'Pivot to the economy — announce major tax cuts', risk: 'medium', hint: 'Change the subject to something voters actually care about.' },
    { id: `gen_${turn}_3`, label: 'Invoke executive privilege over all communications', risk: 'nuclear', hint: 'This guarantees a Supreme Court battle.' },
    { id: `gen_${turn}_4`, label: 'Fire the Director of the FBI', risk: 'nuclear', hint: 'A massive show of force. Will be compared to the Saturday Night Massacre.' },
    { id: `gen_${turn}_5`, label: 'Launch a military strike on Iranian proxies in Syria', risk: 'high', hint: 'The ultimate distraction. High risk of broader conflict.' },
    { id: `gen_${turn}_6`, label: 'Cooperate with the Senate Judiciary Committee', risk: 'low', hint: 'Looks reasonable, but gives them a foothold.' },
    { id: `gen_${turn}_7`, label: 'Hold a massive rally in Florida to energize the base', risk: 'medium', hint: 'You need friendly crowds right now.' },
    { id: `gen_${turn}_8`, label: 'Leak damaging intelligence about the opposition leader', risk: 'high', hint: 'Muddy the waters. If everyone is dirty, no one is.' },
    { id: `gen_${turn}_9`, label: 'Demand absolute loyalty from your Cabinet on national TV', risk: 'high', hint: 'Force them to take a side publicly.' },
    { id: `gen_${turn}_10`, label: 'Go dark. No press, no statements, no leaks for 72 hours.', risk: 'low', hint: 'Starve the media of oxygen.' },
  ];

  const choices = genericChoicePool.sort(() => 0.5 - Math.random()).slice(0, 3);

  // Inject a handcrafted cinematic ending if we are close to the end of the term!
  if (turn >= 24) {
    if (state.legalExposure > 75) {
      choices[2] = { id: 'r_impeach', label: 'Face the music — submit to the Senate trial', risk: 'nuclear', hint: 'This is it. The endgame.' };
    } else if (state.approvalRating < 30) {
      choices[2] = { id: 'lev_resignation', label: 'Draft a letter of resignation', risk: 'low', hint: 'The writing is on the wall.' };
    } else {
      choices[2] = { id: 'r_survive', label: 'Push through the final storm', risk: 'medium', hint: 'You will survive this. But at what cost?' };
    }
  }

  return {
    narrative: narratives[idx],
    speakerLines: speakerSets[idx],
    ticker: [
      { id: `tg${turn}_1`, source: 'AP', headline: `White House enters next phase of ongoing crisis`, urgency: 'medium', requiresResponse: false },
      { id: `tg${turn}_2`, source: isHighRisk ? 'CNN' : 'Fox News', headline: isHighRisk ? 'Legal experts: Impeachment inquiry "increasingly likely"' : 'President maintains strong support among Republican base', urgency: isHighRisk ? 'high' : 'medium', requiresResponse: false },
      { id: `tg${turn}_3`, source: 'Reuters', headline: 'Global markets mixed amid US political uncertainty', urgency: 'low', requiresResponse: false },
      { id: `tg${turn}_4`, source: 'NYT', headline: isLowApproval ? 'Poll: Majority of Americans disapprove of White House handling of crisis' : 'Analysis: Political landscape shifts as document saga continues', urgency: isLowApproval ? 'high' : 'medium', requiresResponse: isLowApproval },
    ],
    choices,
    stateUpdates: {
      turn,
      date: `${month} ${dayOfMonth}, 2025`,
      approvalRating: Math.max(10, Math.min(90, state.approvalRating + (Math.random() > 0.5 ? -4 : 2))),
      approvalByGroup: {
        republicans: Math.max(20, state.approvalByGroup.republicans + (Math.random() > 0.5 ? -3 : 2)),
        independents: Math.max(10, state.approvalByGroup.independents + (Math.random() > 0.6 ? -4 : 1)),
        maga_base: Math.max(40, state.approvalByGroup.maga_base + (Math.random() > 0.4 ? -2 : 3)),
        senate_republicans: Math.max(10, state.approvalByGroup.senate_republicans + (Math.random() > 0.5 ? -5 : 2)),
      },
      legalExposure: Math.min(100, state.legalExposure + Math.floor(Math.random() * 12)),
      currentSceneTitle: `Weeks Later`,
      currentBriefing: `The situation has accelerated. Your approval stands at ${state.approvalRating}%. Legal exposure: ${state.legalExposure}%.`,
    },
  };
}

// ─── Public API ──────────────────────────────────────────────────────

export function processChoice(state: GameState, choiceId: string): NarrativeResponse {
  let response: NarrativeResponse | null = null;
  const handler = narrativeBranches[choiceId];
  if (handler) {
    response = handler(state);
  } else {
    // Check for generic choices (gen_1, gen_2, gen_3 pattern used in later turns)
    const genericKey = choiceId.replace(/_\d+_/, '_');
    const genericHandler = narrativeBranches[genericKey];
    if (genericHandler) {
      response = genericHandler(state);
    }
  }

  // The "Campaign Director" strict deterministic routing logic:
  if (!response) {
    if (choiceId === 'continue_to_12' && narrativeBranches['border_start']) {
      response = narrativeBranches['border_start'](state);
    } else if (choiceId === 'continue_to_15' && narrativeBranches['scotus_start']) {
      response = narrativeBranches['scotus_start'](state);
    } else if (choiceId === 'continue_to_18' && narrativeBranches['cyber_start']) {
      response = narrativeBranches['cyber_start'](state);
    } else if (choiceId === 'continue_to_21' && narrativeBranches['midterms_start']) {
      response = narrativeBranches['midterms_start'](state);
    } else if (state.turn === 2 && narrativeBranches['israel_start']) {
      response = narrativeBranches['israel_start'](state);
    } else if (state.turn === 5 && narrativeBranches['tariffs_start']) {
      response = narrativeBranches['tariffs_start'](state);
    } else if (state.turn === 8 && narrativeBranches['loyalist_start']) {
      response = narrativeBranches['loyalist_start'](state);
    } else if (state.turn === 11 && narrativeBranches['border_start']) {
      response = narrativeBranches['border_start'](state);
    } else if (state.turn === 14 && narrativeBranches['scotus_start']) {
      response = narrativeBranches['scotus_start'](state);
    } else if (state.turn === 17 && narrativeBranches['cyber_start']) {
      response = narrativeBranches['cyber_start'](state);
    } else if (state.turn === 20 && narrativeBranches['midterms_start']) {
      response = narrativeBranches['midterms_start'](state);
    } else if (choiceId === 'continue_to_23' && narrativeBranches['twentyfifth_start']) {
      response = narrativeBranches['twentyfifth_start'](state);
    } else if (state.turn === 23 && narrativeBranches['twentyfifth_start']) {
      response = narrativeBranches['twentyfifth_start'](state);
    } else if (choiceId === 'continue_to_26' && narrativeBranches['deepfake_start']) {
      response = narrativeBranches['deepfake_start'](state);
    } else if (state.turn === 26 && narrativeBranches['deepfake_start']) {
      response = narrativeBranches['deepfake_start'](state);
    } else if (choiceId === 'continue_to_29' && narrativeBranches['taiwan_start']) {
      response = narrativeBranches['taiwan_start'](state);
    } else if (state.turn === 29 && narrativeBranches['taiwan_start']) {
      response = narrativeBranches['taiwan_start'](state);
    } else if (choiceId === 'continue_to_32' && narrativeBranches['terror_start']) {
      response = narrativeBranches['terror_start'](state);
    } else if (state.turn === 32 && narrativeBranches['terror_start']) {
      response = narrativeBranches['terror_start'](state);
    } else if (choiceId === 'continue_to_35' && narrativeBranches['silicon_start']) {
      response = narrativeBranches['silicon_start'](state);
    } else if (state.turn === 35 && narrativeBranches['silicon_start']) {
      response = narrativeBranches['silicon_start'](state);
    } else {
      const choice = state.choices.find(c => c.id === choiceId);
      response = generateFallbackResponse(state, choice?.label || 'an unexpected decision');
    }
  }

  // Intercept ending branches (which have no choices) to inject a Continue button
  // so the player can actually advance to the next Act!
  if (response && (!response.choices || response.choices.length === 0)) {
    const nextTurn = response.stateUpdates?.turn;
    if (nextTurn && nextTurn < 39) {
      response.choices = [{
        id: `continue_to_${nextTurn}`,
        label: 'Months pass...',
        risk: 'low',
        hint: 'The next crisis approaches.'
      }];
    }
  }

  return response;
}

// ─── Game Over checks ────────────────────────────────────────────────

export function checkGameOver(state: GameState): { gameOver: boolean; outcome?: GameState['outcome'] } {
  // The user explicitly requested to play all 39 turns regardless of choices, 
  // so we disabled early game-overs to let the story play out completely.
  if (state.turn >= 39) {
    // At turn 39, check the final state to determine the ending outcome.
    if (state.legalExposure > 95 && state.approvalByGroup.senate_republicans < 20) {
      return { gameOver: true, outcome: 'impeached' };
    }
    if (state.approvalRating < 25 && state.advisors.filter(a => a.loyalty === 'resigned').length >= 2) {
      return { gameOver: true, outcome: 'resigned' };
    }
    if (state.crisisLevel === 'constitutional' && state.legalExposure > 75) {
      return { gameOver: true, outcome: 'constitutional_crisis' };
    }
    return { gameOver: true, outcome: 'term_complete' };
  }
  return { gameOver: false };
}
