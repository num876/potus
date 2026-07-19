import { GameState } from '@/types/game';
import { NarrativeResponse } from './narrative-engine';

export const taiwanBranches: Record<string, (state: GameState) => NarrativeResponse> = {
  // TURN 29 (Start)
  'taiwan_start': (state) => ({
    narrative: `The Situation Room is freezing, filled with the hum of secure servers and the sharp scent of stale adrenaline. The Joint Chiefs are assembled in full dress uniform, their faces etched in grim, uncompromising granite. Three hours ago, Beijing executed a massive, completely silent maritime maneuver. Without a single shot fired, the PLA Navy has established a 'quarantine zone' encircling the island of Taiwan. Commercial shipping has been halted. The global semiconductor supply chain has effectively ceased to exist. 

The markets reacted with terrifying velocity. Within minutes of the news breaking in Asian markets, the contagion spread. The Dow plunged twenty percent before circuit breakers paused the bloodbath, erasing trillions of dollars of wealth in a single morning. The tech sector is effectively in freefall. 

The Pentagon is demanding blood. The Chairman of the Joint Chiefs slides a satellite dossier across the polished mahogany, detailing the exact positions of Chinese destroyers. He insists the United States must immediately run the blockade with a Carrier Strike Group to re-establish freedom of navigation, a move that could trigger World War III by nightfall. The Vice President, staring at a Bloomberg terminal that looks like a crime scene, argues for urgent de-escalation, warning that a military confrontation will bankrupt the country and destroy the global economy. Your Senior Strategist points out that if you blink now, your legacy is finished, and the American century ends before your term does. 

The red phone is dead silent. Beijing is waiting for you to move first. The survival of the modern global economy, and perhaps millions of lives, depends entirely on your next order.`,
    speakerLines: [
      { character: 'Chairman of the Joint Chiefs', line: 'Mr. President, if we allow this quarantine to stand, we surrender the Pacific. We have the Seventh Fleet on standby. Give the order to run the blockade.' },
      { character: 'Vice President', line: 'Are we insane? A shooting war with China means mutually assured economic destruction. The markets are already melting down. We need back-channel diplomacy right now.' },
      { character: 'Senior Strategist', line: 'The world is watching. If you cower behind the Oval Office desk while Xi Jinping strangles Taiwan, you might as well hand him the keys to the White House.' },
      { character: 'Chief of Staff', line: 'We have thirty minutes before the European markets open and this gets infinitely worse. We need a definitive posture, sir.' }
    ],
    ticker: [
      { id: 'tw1', source: 'Reuters', headline: 'BREAKING: PLA Navy establishes "quarantine zone" around Taiwan, halting commercial vessels', urgency: 'breaking', requiresResponse: true },
      { id: 'tw2', source: 'Bloomberg', headline: 'S&P 500 triggers circuit breakers following 20% opening plunge on Taiwan news', urgency: 'high', requiresResponse: false },
      { id: 'tw3', source: 'NYT', headline: 'White House remains silent as global semiconductor supply chain freezes overnight', urgency: 'medium', requiresResponse: false },
      { id: 'tw4', source: 'Fox News', headline: 'WEAKNESS IN THE PACIFIC: China challenges American dominance with unprecedented blockade', urgency: 'high', requiresResponse: false }
    ],
    choices: [
      { id: 'taiwan_blockade_run', label: 'Order the Seventh Fleet to violently punch a hole through the Chinese blockade', risk: 'nuclear', hint: 'The ultimate roll of the dice. Risks immediate global war.' },
      { id: 'taiwan_sanctions', label: 'Freeze all Chinese sovereign assets and initiate a total embargo', risk: 'high', hint: 'Economic nuclear warfare. Will crater both economies.' },
      { id: 'taiwan_negotiate', label: 'Open an urgent back-channel offering major concessions to lift the quarantine', risk: 'low', hint: 'Saves the economy, but sacrifices American hegemony and your legacy.' }
    ],
    stateUpdates: {
      turn: 29,
      date: 'May 14, 2027',
      crisisLevel: 'critical',
      currentSceneTitle: 'The Quarantine',
      currentBriefing: 'China has blockaded Taiwan. The markets are collapsing. The Pentagon is demanding war.'
    }
  }),

  // TURN 30 (Blockade Run)
  'taiwan_blockade_run': (state) => ({
    narrative: `The order is given. The Seventh Fleet, led by the USS Ronald Reagan, steams at flank speed directly into the heart of the PLA's maritime quarantine. The tension in the Situation Room is agonizingly thick, every monitor tuned to live feeds from combat aircraft patrolling the airspace above the South China Sea. For three excruciating hours, the world holds its breath as two nuclear-armed superpowers play an apocalyptic game of chicken. 

When the confrontation finally occurs, it is brief, terrifying, and completely chaotic. A Chinese destroyer attempts to ram an American guided-missile cruiser. Warning shots are fired across the bow. A PLA jet buzzes the carrier deck, resulting in defensive flares and a near-miss collision. But the American armada does not flinch, pushing through the hastily drawn exclusion zone. Beijing, unwilling to start a hot war in broad daylight, blinks. Their ships pull back, allowing the carrier strike group to dock at Kaohsiung. 

But the victory is horribly pyrrhic. While you have avoided World War III, the Chinese have responded with devastating economic retaliation. Beijing formally nationalizes all American corporate assets on the mainland and bans the export of rare earth minerals. The American economy is now locked in a brutal decoupling that will plunge the nation into a deep, grinding recession. Your loyalists cheer the projection of American might, but the Chief of Staff quietly hands you a grim analysis from the Treasury: the price of your heroism will be a generation of economic stagnation.`,
    speakerLines: [
      { character: 'Chairman of the Joint Chiefs', line: 'They blinked, sir. The Reagan is in port. We called their bluff and held the line.' },
      { character: 'Chief of Staff', line: 'At a catastrophic cost. Beijing just seized a trillion dollars of US assets. We won the battle, but we might have just lost the global economy.' },
      { character: 'Senior Strategist', line: 'The voters won\'t care about rare earth minerals. They care that the President stood up to China and won. Play the hero card.' },
      { character: 'Vice President', line: 'We need to start bailing out the tech sector immediately, or the unemployment numbers next month will be historic.' }
    ],
    ticker: [
      { id: 'tw5', source: 'CNN', headline: 'CHINA BLINKS: US Navy successfully runs Taiwan blockade after tense standoff', urgency: 'breaking', requiresResponse: false },
      { id: 'tw6', source: 'WSJ', headline: 'Beijing nationalizes US assets; bans rare earth exports in sweeping economic retaliation', urgency: 'high', requiresResponse: false },
      { id: 'tw7', source: 'Fox News', headline: 'PRESIDENT SHOWS STRENGTH: American armada secures the Pacific', urgency: 'medium', requiresResponse: false },
      { id: 'tw8', source: 'NYT', headline: 'The price of victory: Economists warn of imminent global recession following decoupling', urgency: 'high', requiresResponse: false }
    ],
    choices: [
      { id: 'continue_to_32', label: 'Deliver an Oval Office address declaring total victory and projecting strength', risk: 'low', hint: 'Own the narrative before the economic pain sets in.' },
      { id: 't30_br_bailout', label: 'Announce a massive, multi-trillion dollar bailout for impacted domestic industries', risk: 'medium', hint: 'Try to soften the blow, but blow up the deficit.' },
      { id: 't30_br_escalate', label: 'Push the advantage and formally recognize Taiwan as a sovereign nation', risk: 'nuclear', hint: 'Cross Beijing\'s ultimate red line while they are on the back foot.' }
    ],
    stateUpdates: {
      turn: 30,
      date: 'May 16, 2027',
      crisisLevel: 'elevated',
      currentSceneTitle: 'Pyrrhic Victory',
      currentBriefing: 'The blockade is broken, but the economic war has just begun.',
      approvalRating: Math.max(10, state.approvalRating + 5)
    }
  }),

  // TURN 30 (Sanctions)
  'taiwan_sanctions': (state) => ({
    narrative: `You choose the weapon of modern economic warfare. Rather than sending the Seventh Fleet to risk a shooting war, you authorize the most devastating package of financial sanctions in human history. The Treasury Department instantly freezes trillions in Chinese sovereign assets, expels Beijing from the SWIFT banking system, and places a total embargo on the Communist Party's leadership. The U.S. essentially attempts to erase China from the global financial system overnight.

The immediate fallout is apocalyptic for both sides. The global economy snaps completely in two. Wall Street endures its worst week since 1929, with Apple, Tesla, and massive manufacturers losing half their market capitalization in days. Supply chains instantly evaporate. The shelves at American retailers begin to empty, and inflation threatens to spike to unimaginable levels. But the pain in Beijing is even more acute. Their economy, reliant on exports and dollar-denominated reserves, goes into a violent tailspin. Capital flight accelerates, and internal party documents leaked by the CIA suggest immense pressure on Xi Jinping from the politburo.

However, the blockade around Taiwan remains fiercely intact. China responds to the sanctions by digging in, turning the quarantine into an impenetrable siege. The island is slowly suffocating, and the Pentagon warns that Taiwan has perhaps four weeks of fuel and food remaining. You have launched a financial nuclear weapon, but the strategic reality on the water hasn't changed an inch. The world is watching to see who will starve first.`,
    speakerLines: [
      { character: 'Vice President', line: 'The markets are decimated, sir. We are intentionally plunging ourselves into a depression to prove a point.' },
      { character: 'Attorney General', line: 'Legally, we have frozen assets we may never be able to return. We have fundamentally broken the international financial order.' },
      { character: 'Chairman of the Joint Chiefs', line: 'The sanctions are biting, but Taiwan is bleeding out. They have four weeks of fuel left. We still need to clear those ships.' },
      { character: 'NYT Reporter', line: 'Mr. President, with the blockade still active and the economy crashing, what is the administration\'s endgame?' }
    ],
    ticker: [
      { id: 'tw9', source: 'Bloomberg', headline: 'MARKETS IN FREEFALL: Dow posts worst week since 1929 as US-China economic war begins', urgency: 'breaking', requiresResponse: false },
      { id: 'tw10', source: 'Reuters', headline: 'China expelled from SWIFT; Treasury freezes trillions in sovereign assets', urgency: 'high', requiresResponse: false },
      { id: 'tw11', source: 'AP', headline: 'Taiwan warns of imminent shortages as Chinese naval siege tightens', urgency: 'high', requiresResponse: false },
      { id: 'tw12', source: 'Fox News', headline: 'Shelves empty across America as supply chains collapse overnight', urgency: 'medium', requiresResponse: false }
    ],
    choices: [
      { id: 'continue_to_32', label: 'Hold the line on sanctions and demand Beijing capitulate unconditionally', risk: 'high', hint: 'A test of pure endurance. Who breaks first?' },
      { id: 't30_sa_military', label: 'Pivot to military intervention before Taiwan completely runs out of supplies', risk: 'nuclear', hint: 'The sanctions failed to lift the blockade. Time for force.' },
      { id: 't30_sa_diplomatic', label: 'Use the devastating economic pain as leverage to force a ceasefire agreement', risk: 'medium', hint: 'Offer an off-ramp before both economies are totally destroyed.' }
    ],
    stateUpdates: {
      turn: 30,
      date: 'May 16, 2027',
      crisisLevel: 'critical',
      currentSceneTitle: 'Financial Armageddon',
      currentBriefing: 'The global economy is collapsing, but the blockade holds firm.',
      approvalRating: Math.max(10, state.approvalRating - 8)
    }
  }),

  // TURN 30 (Negotiate)
  'taiwan_negotiate': (state) => ({
    narrative: `You swallow your pride and order the State Department to open an immediate, ultra-classified back-channel with Beijing. While the Pentagon fumes and the press screams about American weakness, your diplomats meet their Chinese counterparts in a sterile room in Geneva. The negotiations are brutal, humiliating, and entirely one-sided. Beijing knows they hold the absolute upper hand with the global economy held hostage. 

To lift the blockade, China demands massive, systemic concessions: the withdrawal of all American mid-range missiles from the Pacific theater, a public declaration supporting the One China policy with unprecedented language, and the lifting of all tech and semiconductor tariffs. Against the ferocious objections of your military leadership, you authorize the deal. Within hours, the 'quarantine' is quietly lifted, and commercial shipping resumes. The markets instantly rebound, surging to record highs as the specter of war evaporates.

But the political bleeding is catastrophic. Word of the secret concessions inevitably leaks to the press. You are branded a coward on the front page of every major newspaper. The hawkish wing of your party introduces articles of impeachment, accusing you of selling out an ally and surrendering the Pacific to a foreign adversary. The Vice President distances themselves in public, and your approval ratings plummet to historic lows. You have saved the global economy, but you may have permanently destroyed your presidency.`,
    speakerLines: [
      { character: 'Chief of Staff', line: 'The ships are moving again, sir. The crisis is over. But the political fallout is going to be an absolute bloodbath.' },
      { character: 'Senior Strategist', line: 'You didn\'t just blink, you surrendered. Fox News is calling you the Chinese Manchurian Candidate. We are going to get slaughtered.' },
      { character: 'Vice President', line: 'It was the only rational choice to save the economy. History will vindicate you, even if the voters won\'t.' },
      { character: 'Senate Majority Leader', line: 'My caucus is in open revolt. There are active discussions about impeachment for abandoning our strategic posture in the Pacific.' }
    ],
    ticker: [
      { id: 'tw13', source: 'AP', headline: 'China quietly lifts Taiwan blockade following secret Geneva negotiations', urgency: 'medium', requiresResponse: false },
      { id: 'tw14', source: 'WSJ', headline: 'Markets surge to record highs as threat of Pacific war dissipates', urgency: 'low', requiresResponse: false },
      { id: 'tw15', source: 'Fox News', headline: 'SURRENDER IN THE PACIFIC: White House accused of massive concessions to Beijing', urgency: 'breaking', requiresResponse: true },
      { id: 'tw16', source: 'NYT', headline: 'Hawks introduce articles of impeachment as details of Chinese deal leak', urgency: 'high', requiresResponse: false }
    ],
    choices: [
      { id: 'continue_to_32', label: 'Launch a massive domestic PR campaign focusing entirely on the booming economy', risk: 'low', hint: 'Ignore the foreign policy disaster and sell the peace dividend.' },
      { id: 't30_ne_retaliate', label: 'Order the DOJ to hunt down and prosecute the Pentagon officials who leaked the deal', risk: 'medium', hint: 'A brutal purge to assert dominance over the deep state.' },
      { id: 't30_ne_distract', label: 'Manufacture a massive sudden domestic crisis to distract the media', risk: 'high', hint: 'Wag the dog, but on the home front.' }
    ],
    stateUpdates: {
      turn: 30,
      date: 'May 16, 2027',
      crisisLevel: 'elevated',
      currentSceneTitle: 'The Appeasement',
      currentBriefing: 'The economy is saved, but your political survival is in critical danger.',
      approvalRating: Math.max(10, state.approvalRating - 15)
    }
  })
};
