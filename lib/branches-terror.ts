import { GameState, Choice, NewsItem } from '@/types/game';
import { NarrativeResponse } from './narrative-engine';

export const terrorBranches: Record<string, (state: GameState) => NarrativeResponse> = {
  // TURN 32 (Start)
  'terror_start': (state) => ({
    narrative: `The shockwave from the federal building in Oklahoma City was felt three miles away, but the political detonation in the West Wing is absolute. Smoke is still rising from the cratered remains of the annex when the FBI Director drops a classified dossier onto the Resolute Desk. The perpetrators are not foreign terrorists. They are not left-wing anarchists. They are heavily armed, hyper-radicalized members of a militia deeply embedded in the furthest extremes of your own political base. They left a manifesto drenched in the rhetoric of your last campaign, citing your speeches as their explicit mandate to "cleanse the deep state." 

The Oval Office is a pressure cooker of panic and recrimination. The Attorney General is demanding immediate, sweeping raids across six states, wanting to designate the militia as a domestic terror organization and round up hundreds of sympathizers before they can strike again. The Senior Strategist is violently opposed, warning that declaring war on these militias will alienate the very voters you need to survive the impending elections, suggesting instead a narrative pivot to blame border insecurity or shadowy deep-state provocateurs. 

Outside, the media is practically vibrating with righteous fury, their chyrons already drawing a direct, bloody line from your rhetoric to the carnage in the heartland. The victims' families are weeping on CNN. The Vice President is staring at you with barely concealed terror, realizing that this moment will define the administration in the history books. You are boxed into a horrific corner: unleash the full, terrifying power of the federal government against your own most fervent supporters, or look the other way as domestic terrorists murder federal employees in your name. The silence in the room is deafening, waiting for your order.`,
    speakerLines: [
      { character: 'Attorney General', line: 'Mr. President, we have actionable intelligence on three more cells. We need authorization for tactical raids tonight. We cannot let them breathe.' },
      { character: 'Senior Strategist', line: 'If you unleash the FBI on our own voters, the base will abandon us by morning. We need to raise questions about Antifa involvement immediately.' },
      { character: 'Vice President', line: 'People are dead. If we play politics with a domestic terror attack, we will be impeached by the end of the week.' },
      { character: 'Chief of Staff', line: 'The press briefing is in twenty minutes. We need a definitive stance before the New York Times runs with the manifesto.' },
      { character: 'FBI Director', line: 'Sir, with respect, my agents are going in with or without your blessing. The law is clear.' }
    ],
    ticker: [
      { id: 't_t1', source: 'CNN', headline: 'BREAKING: Massive explosion rips through federal building, dozens feared dead', urgency: 'breaking', requiresResponse: true },
      { id: 't_t2', source: 'NYT', headline: 'Leaked manifesto ties bombers directly to extremist pro-administration militias', urgency: 'high', requiresResponse: false },
      { id: 't_t3', source: 'Fox News', headline: 'Questions swirl over potential deep-state involvement in federal bombing', urgency: 'medium', requiresResponse: false },
      { id: 't_t4', source: 'Reuters', headline: 'Global leaders express horror at unprecedented domestic attack on US soil', urgency: 'low', requiresResponse: false }
    ],
    choices: [
      { id: 'terror_raids', label: 'Authorize sweeping DOJ raids and designate them as domestic terrorists', risk: 'high', hint: 'You go to war with your own base, projecting strength but alienating core voters.' },
      { id: 'terror_downplay', label: 'Push a false-flag narrative, blaming Antifa or deep-state actors', risk: 'nuclear', hint: 'Gaslight the nation. The FBI will revolt, but the base will love you.' },
      { id: 'terror_unity', label: 'Deliver a generic Oval Office address condemning "all political violence"', risk: 'medium', hint: 'The traditional pivot, but the media will call it a cowardly dodge.' }
    ],
    stateUpdates: {
      turn: 32,
      date: 'April 19, 2027',
      crisisLevel: 'critical',
      currentSceneTitle: 'The Enemy Within',
      currentBriefing: 'A domestic terror attack by your own supporters has shattered the nation. Choose your response.'
    }
  }),

  // TURN 33 (Raids)
  'terror_raids': (state) => ({
    narrative: `The FBI raids are brutal, swift, and televised. Heavily armored tactical teams smash through doors in Idaho, Texas, and Michigan, dragging dozens of camouflage-clad militiamen into unmarked vans. The Attorney General is parading the seized arsenals on national television like war trophies. But the political backlash is instantaneous and ferocious. Conservative media goes apocalyptic, painting you as a tyrant who has weaponized the justice system against God-fearing patriots. Your approval ratings among the MAGA base are in freefall, and primary challengers are already sharpening their knives. 

The Chief of Staff warns that you've effectively declared martial law on your own voters. The FBI Director reports that while they've dismantled the immediate threat, splinter cells are going completely underground, communicating via encrypted networks and plotting revenge. You have projected undeniable strength, but you have shattered the fragile coalition that put you in power. 

The West Wing feels less like a command center and more like a bunker. You have stopped the bleeding, but the patient might not survive the cure. The Senate Majority Leader is demanding a meeting, furious that you didn't consult him before turning the DOJ into a wrecking ball. The question now is how to regain the initiative before the fractured party completely collapses.`,
    speakerLines: [
      { character: 'Senior Strategist', line: 'You just handed the opposition their talking points for the next decade. We are hemorrhaging support in every rural county.' },
      { character: 'Attorney General', line: 'We did the right thing. The republic is safer tonight. Let the political chips fall where they may.' },
      { character: 'Vice President', line: 'The moderates are breathing a sigh of relief, but the donor class is terrified of a primary challenge.' },
      { character: 'Senate Majority Leader', line: 'My members are being harassed in their districts for supporting you. You need to dial this back, immediately.' }
    ],
    ticker: [
      { id: 't_r1', source: 'Fox News', headline: 'Administration declares war on heartland patriots in unprecedented DOJ overreach', urgency: 'breaking', requiresResponse: true },
      { id: 't_r2', source: 'AP', headline: 'FBI seizes massive weapons caches in multi-state raids against extremist cells', urgency: 'high', requiresResponse: false },
      { id: 't_r3', source: 'CNN', headline: 'President breaks with radical base in decisive move against domestic terrorism', urgency: 'medium', requiresResponse: false }
    ],
    choices: [
      { id: 'continue_to_35_a', label: 'Pivot to an emergency relief package for the victims', risk: 'low', hint: 'Play it safe and act presidential.' },
      { id: 'continue_to_35_b', label: 'Manufacture a foreign policy crisis to distract the media', risk: 'high', hint: 'Wag the dog.' },
      { id: 'continue_to_35_c', label: 'Fire the FBI Director to appease the angry base', risk: 'nuclear', hint: 'Total chaos. The ultimate betrayal of the institutions.' }
    ],
    stateUpdates: {
      turn: 33,
      approvalRating: Math.max(0, state.approvalRating - 5),
      crisisLevel: 'elevated',
      currentSceneTitle: 'The Purge',
      currentBriefing: 'The immediate threat is neutralized, but your political coalition is violently fracturing.'
    }
  }),

  // TURN 33 (Downplay)
  'terror_downplay': (state) => ({
    narrative: `The gaslighting of the American public begins before the fires are even fully extinguished. From the White House briefing room, your Press Secretary deflects, obfuscates, and plants the seeds of a sprawling conspiracy, suggesting that the bombing bears all the hallmarks of a deep-state false flag orchestrated to frame your supporters. The right-wing media ecosystem devours the narrative instantly, amplifying it across millions of screens. 

But the institutional revolt is instantaneous. The FBI Director leaks the perpetrators' manifesto directly to the New York Times in a blistering act of insubordination. The Attorney General threatens a high-profile resignation, and moderate Republicans in the Senate are publicly discussing censure. The Vice President is refusing to appear on camera, terrified of the historical stain. 

You have thrown red meat to the most rabid elements of your base, but you have completely lost control of the federal apparatus. The intelligence community is now actively at war with the Oval Office, leaking highly classified assessments that paint you as a sympathizer to domestic terrorism. The constitutional crisis has arrived, and the walls of the executive branch are closing in fast.`,
    speakerLines: [
      { character: 'FBI Director', line: 'I will not lie to the American people to protect your poll numbers. If you order me to stand down, I will testify before Congress.' },
      { character: 'Chief of Staff', line: 'We have completely lost the narrative. The NYT just published the manifesto, and it quotes you by name.' },
      { character: 'Senior Strategist', line: 'Hold the line. The base is eating up the false-flag theory. We just need to ride out the media storm.' },
      { character: 'Attorney General', line: 'Mr. President, I cannot legally defend this position. I am drafting my resignation.' }
    ],
    ticker: [
      { id: 't_d1', source: 'NYT', headline: 'FBI Director leaks manifesto, contradicting White House false-flag claims', urgency: 'breaking', requiresResponse: true },
      { id: 't_d2', source: 'Truth Social', headline: 'The Deep State is panicking! Stand strong, Patriots! False Flag EXPOSED!', urgency: 'high', requiresResponse: false },
      { id: 't_d3', source: 'Reuters', headline: 'DOJ in chaos as Attorney General threatens resignation over bombing cover-up', urgency: 'high', requiresResponse: false }
    ],
    choices: [
      { id: 'continue_to_35_a', label: 'Pivot to an emergency relief package for the victims', risk: 'low', hint: 'Play it safe and act presidential.' },
      { id: 'continue_to_35_b', label: 'Manufacture a foreign policy crisis to distract the media', risk: 'high', hint: 'Wag the dog.' },
      { id: 'continue_to_35_c', label: 'Fire the FBI Director to appease the angry base', risk: 'nuclear', hint: 'Total chaos. The ultimate betrayal of the institutions.' }
    ],
    stateUpdates: {
      turn: 33,
      legalExposure: Math.min(100, state.legalExposure + 15),
      crisisLevel: 'constitutional',
      currentSceneTitle: 'The Gaslight',
      currentBriefing: 'You have protected the base, but the federal bureaucracy is in open revolt against your administration.'
    }
  }),

  // TURN 33 (Unity)
  'terror_unity': (state) => ({
    narrative: `You choose the middle path, which in Washington means you choose to bleed out slowly. You sit behind the Resolute Desk, looking grave and solemn, and deliver a ten-minute prime-time address condemning "the tragic loss of life" and "all forms of political extremism, regardless of ideology." You pointedly refuse to utter the name of the militia or acknowledge their political leanings. 

The speech lands with a sickening thud. The left-leaning media eviscerates you for cowardice, comparing your "both sides" rhetoric to the darkest days of the administration. The right-wing base feels abandoned, sensing your hesitation to defend them against the impending federal crackdown. The FBI is furious, feeling completely unsupported as they try to investigate a sprawling domestic terror network without the full, vocal backing of the commander-in-chief. 

You have managed to alienate everyone simultaneously. Your Senior Strategist is throwing things in their office, screaming about the wasted opportunity to control the narrative. The crisis continues to smolder, a slow-burning fuse that you have merely kicked further down the hall. The wolves are circling, and they can smell the weakness in the Oval Office.`,
    speakerLines: [
      { character: 'NYT Reporter', line: 'Mr. President, why couldn\'t you explicitly condemn the right-wing militia responsible for the attack?' },
      { character: 'Vice President', line: 'That speech was a disaster. We look weak to the moderates and disloyal to the base.' },
      { character: 'Chief of Staff', line: 'The media is tearing us apart. We need a decisive action to show we are still in control.' },
      { character: 'Senior Strategist', line: 'Never pick the middle. The middle is just a target painted on your back. We have to pivot, hard.' }
    ],
    ticker: [
      { id: 't_u1', source: 'CNN', headline: 'President delivers tepid response to bombing, refuses to name extremist group', urgency: 'high', requiresResponse: true },
      { id: 't_u2', source: 'Fox News', headline: 'Base confused by President\'s lack of support amidst media witch hunt', urgency: 'medium', requiresResponse: false },
      { id: 't_u3', source: 'AP', headline: 'FBI investigators frustrated by lack of White House support in domestic terror probe', urgency: 'medium', requiresResponse: false }
    ],
    choices: [
      { id: 'continue_to_35_a', label: 'Pivot to an emergency relief package for the victims', risk: 'low', hint: 'Play it safe and act presidential.' },
      { id: 'continue_to_35_b', label: 'Manufacture a foreign policy crisis to distract the media', risk: 'high', hint: 'Wag the dog.' },
      { id: 'continue_to_35_c', label: 'Fire the FBI Director to appease the angry base', risk: 'nuclear', hint: 'Total chaos. The ultimate betrayal of the institutions.' }
    ],
    stateUpdates: {
      turn: 33,
      approvalRating: Math.max(0, state.approvalRating - 3),
      crisisLevel: 'elevated',
      currentSceneTitle: 'The Coward\'s Path',
      currentBriefing: 'Your attempt to play both sides has backfired, leaving you isolated and under siege from all directions.'
    }
  })
};
