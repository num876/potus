import { GameState, Choice, NewsItem } from '@/types/game';
import { NarrativeResponse } from './narrative-engine';

export const siliconBranches: Record<string, (state: GameState) => NarrativeResponse> = {
  // TURN 35 (Start)
  'silicon_start': (state) => ({
    narrative: `The Situation Room smells of stale ozone and sheer panic. On the main cluster of monitors, the telemetry data over the Taiwan Strait has gone completely, terrifyingly black. Julian Vance, the erratic, messianic billionaire behind the OmniLink satellite constellation, has unilaterally deactivated coverage over the region. His stated reason, delivered via a smirking late-night post to his 200 million followers on his own social platform, is that he "refuses to let his elegant engineering be the catalyst for World War III." In doing so, he has effectively blinded the Taiwanese military and the US Seventh Fleet just as the People's Liberation Army Navy initiates unannounced, highly aggressive live-fire exercises across the median line. 

The President of Taiwan is currently holding on a rapidly degrading, unsecured sub-oceanic cable line. The Pentagon is apoplectic, warning that without OmniLink’s low-earth orbit targeting telemetry, US naval assets are operating with one hand tied behind their back. Vance is not taking calls from the White House; his PR team claims he is on a silent meditation retreat on his private atoll, though he continues to post memes mocking the National Security Council. 

Your Chief of Staff is demanding a drone strike on Vance’s compound—only half-jokingly. The Attorney General is furiously thumbing through the Defense Production Act, searching for a legal loophole to seize the satellites. Meanwhile, your Senior Strategist warns that Vance’s cult-like base of tech-libertarians and crypto-bros makes him politically radioactive to attack right before an election cycle. The most powerful nation on earth is being held hostage by a tech bro with a god complex. You have minutes to restore the grid before China mistakes this self-inflicted blindness for an opening to strike.`,
    speakerLines: [
      { character: 'Chief of Staff', line: 'He is ignoring the Pentagon, sir. He just posted a meme of himself as Atlas holding up the globe. We need to drone strike his server farm.' },
      { character: 'Attorney General', line: 'The Defense Production Act was not written for orbital infrastructure, Mr. President. If we seize those servers, we are declaring war on Silicon Valley.' },
      { character: 'Vice President', line: 'If we do not get those satellites back online in the next ten minutes, the Seventh Fleet is blind and Taiwan is exposed. We might have to pay him.' },
      { character: 'NYT Reporter', line: 'Mr. President, is it true that a private citizen is currently dictating US military posture in the Pacific?' }
    ],
    ticker: [
      { id: 't_s1', source: 'CNN', headline: 'Taiwan Strait goes dark as OmniLink satellites mysteriously power down', urgency: 'breaking', requiresResponse: true },
      { id: 't_s2', source: 'Fox News', headline: 'Tech billionaire Julian Vance praised by anti-war activists for defying White House', urgency: 'high', requiresResponse: false },
      { id: 't_s3', source: 'AP', headline: 'Pentagon scrambles as critical telemetry lost over Pacific fleet', urgency: 'breaking', requiresResponse: false },
      { id: 't_s4', source: 'Truth Social', headline: 'VANCE IS A PATRIOT! NO WW3!', urgency: 'low', requiresResponse: false }
    ],
    choices: [
      { id: 'silicon_seize', label: 'Invoke the Defense Production Act and seize OmniLink servers', risk: 'nuclear', hint: 'Nationalize the satellites by force. Will cause a massive economic shockwave.' },
      { id: 'silicon_arrest', label: 'Indict Vance under the Logan Act and arrest him immediately', risk: 'high', hint: 'Target the man directly, but risk enraging his loyalist tech base.' },
      { id: 'silicon_concede', label: 'Negotiate and offer a massive defense contract to restore service', risk: 'medium', hint: 'Swallow your pride to save Taiwan, but look incredibly weak domestically.' },
    ],
    stateUpdates: {
      turn: 35,
      crisisLevel: 'critical',
      currentSceneTitle: 'The Silicon Hostage',
      currentBriefing: 'Julian Vance has turned off the satellites. The military is blind, and China is moving.',
    }
  }),

  // TURN 36 (Seize)
  'silicon_seize': (state) => ({
    narrative: `The order goes out, and within the hour, a phalanx of armed US Marshals accompanied by Cyber Command technicians breach the glass-and-steel monolith of OmniLink’s Silicon Valley headquarters. You have invoked the Defense Production Act in a manner not seen since the height of the Cold War, effectively nationalizing a trillion-dollar private enterprise. The footage of federal agents dragging OmniLink engineers away from their terminals hits the networks like a shockwave. 

On Wall Street, the Nasdaq enters an absolute free-fall, shedding thousands of points in minutes as terrified venture capitalists and tech conglomerates realize the US government can and will expropriate their life's work at the barrel of a gun. The satellite grid over Taiwan flickers back to life, buying the Seventh Fleet enough time to reposition and forcing the PLA Navy to back down from the median line. But the geopolitical victory is overshadowed by the domestic carnage. 

Julian Vance, speaking from an undisclosed location via a grainy livestream, declares you a tyrant and calls upon his fiercely loyal, heavily armed base to "resist the analog dictatorship." Protestors are already swarming federal buildings in San Francisco and Seattle. The Attorney General informs you that every major tech firm in the country is drafting injunctions, and the Supreme Court is preparing for an emergency session. You have averted a kinetic war in the Pacific, but you have ignited a cold one with the titans of American industry.`,
    speakerLines: [
      { character: 'Senior Strategist', line: 'The Nasdaq is bleeding out, but you look like a goddamn president. You took the toy away from the petulant child.' },
      { character: 'Attorney General', line: 'We are looking at thousands of injunctions. Half the tech sector is threatening to move their headquarters to Dubai by midnight.' },
      { character: 'Senate Majority Leader', line: 'My donors are in absolute hysterics. You just nationalized an American corporation. Are you a Marxist now?' }
    ],
    ticker: [
      { id: 't_s5', source: 'Reuters', headline: 'Nasdaq halts trading after unprecedented federal raid on OmniLink HQ', urgency: 'breaking', requiresResponse: true },
      { id: 't_s6', source: 'NYT', headline: 'A chilling precedent: Did the President just kill the free market?', urgency: 'high', requiresResponse: false },
      { id: 't_s7', source: 'Fox News', headline: 'US Marshals storm Silicon Valley; tech elites vow massive retaliation', urgency: 'high', requiresResponse: false }
    ],
    choices: [
      { id: 'continue_to_37', label: 'Double down: Threaten to revoke contracts for uncooperative tech firms', risk: 'nuclear', hint: 'Commit to the war against Silicon Valley.' },
      { id: 'continue_to_37', label: 'Address the nation: Frame the seizure as a temporary security imperative', risk: 'medium', hint: 'Try to calm the markets and explain the military necessity.' },
      { id: 'continue_to_37', label: 'Quietly retreat: Begin returning servers to OmniLink board control', risk: 'low', hint: 'Backpedal before the Supreme Court rules against you.' },
    ],
    stateUpdates: {
      turn: 36,
      crisisLevel: 'constitutional',
      currentSceneTitle: 'Tech Cold War',
      currentBriefing: 'The satellites are back, but you have declared war on American industry.',
      approvalRating: Math.max(0, state.approvalRating - 3),
    }
  }),

  // TURN 36 (Arrest)
  'silicon_arrest': (state) => ({
    narrative: `The FBI intercepts Julian Vance's private Gulfstream just as it touches down in Austin. Agents swarm the tarmac, placing the wealthiest man in the world in handcuffs under a hastily drafted, deeply aggressive indictment citing the Logan Act and gross violations of the Espionage Act. Vance smiles for his mugshot, knowing exactly what is coming next. 

Within minutes of his arrest going public, the algorithms on his social platform systematically throttle all content from the White House, the DOJ, and mainstream news outlets, replacing them with AI-generated videos of Vance portraying himself as a political martyr. His supporters, a volatile coalition of techno-anarchists and extreme libertarians, begin executing coordinated, highly sophisticated DDoS attacks against federal infrastructure. The IRS portal crashes; the FAA's grounding system flickers ominously. 

Meanwhile, the situation in the Taiwan Strait remains precariously dark. Without Vance’s biometric authorization, OmniLink’s engineers claim they are locked out of the orbital override commands. The Chinese Navy edges closer, probing the blind spots in your radar coverage. The Vice President paces the Oval Office, warning that you have just turned a narcissistic billionaire into an unstoppable cult leader, and you still haven't solved the immediate military crisis. The Attorney General is fielding calls from terrified lawmakers demanding you cut a deal before the nation's digital infrastructure is entirely paralyzed.`,
    speakerLines: [
      { character: 'Attorney General', line: 'The Logan Act has not been successfully prosecuted in centuries. We are on incredibly thin ice here, Mr. President.' },
      { character: 'Chief of Staff', line: 'His followers are DDoSing the IRS. They are threatening the power grid. He is running a domestic insurgency from a holding cell.' },
      { character: 'Vice President', line: 'And Taiwan is still blind. We arrested the only man who knows the password. This is a complete disaster.' }
    ],
    ticker: [
      { id: 't_s8', source: 'AP', headline: 'Julian Vance arrested on tarmac; faces unprecedented espionage charges', urgency: 'breaking', requiresResponse: true },
      { id: 't_s9', source: 'CNN', headline: 'Federal websites crash as Vance supporters launch massive cyber-offensive', urgency: 'high', requiresResponse: false },
      { id: 't_s10', source: 'Fox News', headline: 'Is Julian Vance a political prisoner? The debate tearing America apart', urgency: 'high', requiresResponse: false }
    ],
    choices: [
      { id: 'continue_to_37', label: 'Squeeze him: Deny bail and threaten solitary confinement', risk: 'high', hint: 'Try to break his resolve before the grid collapses.' },
      { id: 'continue_to_37', label: 'Seek help: Beg rival tech firms to hack the OmniLink mainframe', risk: 'medium', hint: 'Bypass Vance, but owe massive favors to his competitors.' },
      { id: 'continue_to_37', label: 'Retreat: Offer a full pardon in exchange for restoring the network', risk: 'low', hint: 'Humiliating, but it gets the satellites back online instantly.' },
    ],
    stateUpdates: {
      turn: 36,
      crisisLevel: 'elevated',
      currentSceneTitle: 'The Martyr of Silicon Valley',
      currentBriefing: 'Vance is in custody, but his network is locked and his followers are rioting.',
    }
  }),

  // TURN 36 (Concede)
  'silicon_concede': (state) => ({
    narrative: `You swallow your pride, clear the room, and pick up the secure line to negotiate directly with a man who considers himself a sovereign nation. Julian Vance’s voice is insufferably calm as he dictates his terms: a multi-billion dollar, exclusive defense contract immune to congressional oversight, a complete waiver of all pending antitrust investigations against his empire, and a public statement from you praising his "visionary restraint." 

You grit your teeth and agree. Within ten seconds, the OmniLink satellites power back up. The telemetry data floods back into the Situation Room, painting the PLA Navy's positions in stark relief. Seeing the US Seventh Fleet suddenly re-energized and locking onto their coordinates, the Chinese vessels slowly alter course, retreating from the median line. World War III is averted, but the cost to your presidency is staggering. 

The leak of the deal happens almost instantly—likely by Vance himself, eager to humiliate you. The New York Times runs a brutal front-page editorial declaring the United States an oligarchy where elected officials bow to the whims of unelected tech barons. Your Senior Strategist resigns in disgust, leaving a scathing note on your desk about the death of American sovereignty. You have traded your political dignity for global stability, and every other billionaire with a federal contract is now taking notes. The Oval Office has never felt so small.`,
    speakerLines: [
      { character: 'Senior Strategist', line: 'You just handed the keys to the republic to a guy who sells flamethrowers on the internet. I cannot spin this.' },
      { character: 'Chief of Staff', line: 'It is ugly, but the Seventh Fleet has targeting data again. We avoided a shooting war with China.' },
      { character: 'NYT Reporter', line: 'Mr. President, can you confirm reports that Julian Vance was granted blanket antitrust immunity to turn the satellites back on?' }
    ],
    ticker: [
      { id: 't_s11', source: 'NYT', headline: 'The Oligarch\'s Veto: How Julian Vance brought the White House to heel', urgency: 'breaking', requiresResponse: true },
      { id: 't_s12', source: 'Reuters', headline: 'Markets surge as OmniLink restored; China pulls back from median line', urgency: 'medium', requiresResponse: false },
      { id: 't_s13', source: 'CNN', headline: 'White House faces fierce bipartisan backlash over alleged backroom deal with tech titan', urgency: 'high', requiresResponse: false }
    ],
    choices: [
      { id: 'continue_to_37', label: 'Retaliate: Secretly order the CIA to find dirt to destroy Vance', risk: 'nuclear', hint: 'The deep state strikes back. If caught, you will be impeached.' },
      { id: 'continue_to_37', label: 'Spin: Frame the deal as a masterstroke of public-private partnership', risk: 'medium', hint: 'Try to own the decision and project confidence.' },
      { id: 'continue_to_37', label: 'Accept: Accept the new reality and lean heavily on Vance', risk: 'low', hint: 'He owns you now. You might as well use his influence.' },
    ],
    stateUpdates: {
      turn: 36,
      crisisLevel: 'routine',
      currentSceneTitle: 'The Oligarch\'s Veto',
      currentBriefing: 'The crisis is averted, but your authority has been permanently damaged.',
      approvalRating: Math.max(0, state.approvalRating - 5),
    }
  })
};
