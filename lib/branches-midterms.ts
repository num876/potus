import { GameState, Choice, NewsItem } from '@/types/game';
import { NarrativeResponse } from './narrative-engine';

export const midtermsBranches: Record<string, (state: GameState) => NarrativeResponse> = {
  // TURN 21 (Start)
  'midterms_start': (state) => ({
    narrative: `The midterms are six weeks away, and the Oval Office smells of stale coffee and creeping panic. The House is essentially a foregone conclusion—gerrymandered into a slow-motion execution—while the Senate is a coin toss that lands on a razor's edge in five rust belt states. Your entire legislative legacy, your cabinet's freedom, and the trajectory of the next two years hang entirely on November 3rd. The Chief of Staff slaps a battleground map onto the Resolute Desk; red and blue districts bleed together like an infected wound across the industrial Midwest. 

The Attorney General has been pacing in the corner for twenty minutes, grimly laying out hypothetical disaster scenarios about election integrity, mail-in ballot drop boxes, and rogue county clerks in Philadelphia and Maricopa. Meanwhile, your Senior Strategist, running on Adderall and spite, demands you spend every remaining minute on Air Force One, hitting four rallies a day until your vocal cords hemorrhage. Everyone in the West Wing is severely sleep-deprived; everyone is quietly compiling legal defense funds. 

The walls of the executive mansion feel like they are steadily closing in, suffocating any room for compromise. The decisions you make in the next forty-eight hours will cement the narrative for the final sprint. If you lose control of Congress, the opposing party will spend the next twenty-four months burying you in a blizzard of subpoenas, dragging your family, your donors, and your staff before televised tribunals. If you win, you secure an undeniable mandate to remake the federal government in your image, crushing the bureaucratic resistance once and for all. The stakes have never been this apocalyptic. It is time to choose exactly what kind of weapon you want to wield.`,
    speakerLines: [
      { character: 'Chief of Staff', line: 'The internal polling is catastrophic, sir. If we lose the Senate, the investigations start the day they are sworn in. Subpoenas for everyone in this room.' },
      { character: 'Senior Strategist', line: 'Forget the polls, they missed us last time anyway. We need to go scorched earth. Get out there, rip off the band-aid, and play to win.' },
      { character: 'Attorney General', line: 'Mr. President, we have unverified but actionable reports of mail-in ballot irregularities in three critical states. We could legally freeze the process now.' },
      { character: 'Vice President', line: 'Whatever we do, we have to look like we are governing, not just campaigning. The suburbs are watching us closely.' },
      { character: 'NYT Reporter', line: 'Mr. President, care to comment on the rumors that your campaign is practically out of cash for the final media buy?' }
    ],
    ticker: [
      { id: 't_m1', source: 'NYT', headline: 'Midterm outlook darkens for White House as inflation metrics cool too slowly', urgency: 'high', requiresResponse: false },
      { id: 't_m2', source: 'Fox News', headline: 'Voters demand immediate action on border and economy as election day nears', urgency: 'medium', requiresResponse: false },
      { id: 't_m3', source: 'CNN', headline: 'Control of Congress hangs in the balance as early voting begins in key states', urgency: 'high', requiresResponse: false },
      { id: 't_m3b', source: 'AP', headline: 'Presidential approval ratings stabilize at historic lows ahead of midterms', urgency: 'low', requiresResponse: false },
      { id: 't_m3c', source: 'Reuters', headline: 'Markets volatile amid uncertainty over potential gridlock in Washington', urgency: 'medium', requiresResponse: false }
    ],
    choices: [
      { id: 'midterms_suppress', label: 'Order the DOJ to aggressively challenge mail-in ballots in swing states', risk: 'nuclear', hint: 'Preemptive legal war. Huge constitutional implications that could backfire spectacularly.' },
      { id: 'midterms_tour', label: 'Launch an aggressive 30-city battleground tour', risk: 'low', hint: 'The traditional approach. Put your body on the line and rally the base.' },
      { id: 'midterms_surprise', label: 'Manufacture an October Surprise involving a foreign adversary', risk: 'high', hint: 'Create a massive international crisis to rally the public around the flag.' },
    ],
    stateUpdates: {
      turn: 21,
      date: 'September 15, 2026',
      crisisLevel: 'elevated',
      currentSceneTitle: 'The Midterm Reckoning',
      currentBriefing: 'The campaign has begun. Every choice now carries the weight of your presidency.',
    }
  }),

  // TURN 22 (Suppress)
  'midterms_suppress': (state) => ({
    narrative: `You have crossed the Rubicon. Acting on your explicit, unrecorded instructions, the Department of Justice files sweeping, unprecedented injunctions in Pennsylvania, Michigan, and Georgia, attempting to completely freeze mail-in ballot distribution. The legal justification is paper-thin, constructed on arcane statutes and partisan affidavits that border on outright perjury. Within hours of the filings, civil rights groups, voting rights advocates, and a coalition of state attorneys general file massive counter-suits. 

Protestors swarm the federal courthouse in Atlanta, violently clashing with local police, while effigies of you are burned in Philadelphia. In the Oval Office, the Attorney General is visibly trembling, clutching a resignation letter he hasn’t yet had the courage to sign, while the White House Counsel practically begs you to withdraw the motions. The media is hyperventilating, calling it a bloodless coup and the darkest day in modern American democracy. The international community is watching with bated breath, foreign adversaries mocking your supposed democratic values as the republic seemingly fractures in real-time. 

Your closest advisors are deeply, aggressively split. The hawkish loyalists urge you to crush the resistance and secure the election by any means, while the institutionalists warn that if the federal courts slap this down, the administration will be left completely castrated. The clock is ticking toward election day, and you have set the entire system on fire.`,
    speakerLines: [
      { character: 'Attorney General', line: 'I warned you about this. We are manufacturing a constitutional crisis from thin air. If a federal judge slaps this down, the DOJ loses all credibility for a generation.' },
      { character: 'Senior Strategist', line: 'Let them protest. Every image of chaos in Atlanta just reminds suburban voters why they need a strongman in the White House to maintain order.' },
      { character: 'Vice President', line: 'Mr. President, if this backfires, we won\'t just lose the Senate. We\'ll lose the republic, and we will all end up in federal prison.' },
      { character: 'Senate Majority Leader', line: 'My phone is ringing off the hook. Moderate donors are threatening to pull their funding. You are burning the house down with us inside it.' },
      { character: 'Chief of Staff', line: 'We need to decide our next move right now. The Supreme Court could take this up by tomorrow morning.' }
    ],
    ticker: [
      { id: 't_m4', source: 'AP', headline: 'DOJ files unprecedented challenges to halt mail-in voting in key states', urgency: 'breaking', requiresResponse: true },
      { id: 't_m5', source: 'CNN', headline: 'Protests erupt in Atlanta and Philadelphia over sweeping ballot access restrictions', urgency: 'high', requiresResponse: false },
      { id: 't_m6', source: 'Reuters', headline: 'Global markets dip sharply amid unprecedented US political instability', urgency: 'low', requiresResponse: false },
      { id: 't_m6b', source: 'Fox News', headline: 'Administration acts decisively to secure election integrity against massive fraud', urgency: 'medium', requiresResponse: false },
      { id: 't_m6c', source: 'NYT', headline: 'Legal scholars warn DOJ injunctions represent a "point of no return" for democracy', urgency: 'high', requiresResponse: false }
    ],
    choices: [
      { id: 'suppress_doubledown', label: 'Double down — deploy federal agents to "secure" polling locations', risk: 'nuclear', hint: 'Cross every line. Provoke a showdown.' },
      { id: 'suppress_scotus', label: 'Fast-track the challenges to the Supreme Court', risk: 'high', hint: 'Rely on the justices you appointed.' },
      { id: 'suppress_backtrack', label: 'Withdraw the suits and blame an overzealous DOJ', risk: 'medium', hint: 'Retreat before it destroys you.' },
    ],
    stateUpdates: {
      turn: 22,
      date: 'October 5, 2026',
      crisisLevel: 'constitutional',
      currentSceneTitle: 'The Ballot War',
      currentBriefing: 'The nation is on edge. Your legal gambit has sparked outrage, and the clock is ticking.',
      approvalRating: Math.max(0, state.approvalRating - 2),
    }
  }),

  // TURN 22 (Tour)
  'midterms_tour': (state) => ({
    narrative: `Air Force One has been transformed into a flying bunker of exhaustion and paranoia. You have launched a brutal, unforgiving thirty-city battleground tour, burning through time zones, teleprompter scripts, and throat lozenges at an alarming rate. The crowds are massive, rabid, and desperate for the raw red meat of populist outrage. But the physical and mental fatigue of the campaign trail is setting in hard. 

During an evening rally in Ohio, a sudden glitch causes you to lose the teleprompter for five grueling minutes. You veer entirely off script into a dark, conspiratorial tangent about deep-state saboteurs and compromised intelligence agencies that leaves even your most die-hard supporters looking bewildered. Within minutes, the clip is playing on an endless, looping montage across every major network. The Chief of Staff is practically drinking Pepto-Bismol straight from the bottle in the holding room. 

Your voice is a raspy hoarse whisper, your energy is visibly flagging under the unforgiving stadium lights, but the calendar is merciless—there are still ten long days left until the election. The pressure from your base to escalate your rhetoric is immense, but the data geeks in the basement are warning that the Ohio clip is hemorrhaging independent voters in the exact counties you need to hold the Senate. You are dancing on a tightrope without a net.`,
    speakerLines: [
      { character: 'Chief of Staff', line: 'The Ohio clip is an unmitigated disaster. Moderates are fleeing. We need to reel this rhetoric way back in before Pennsylvania tomorrow.' },
      { character: 'Senior Strategist', line: 'The base loved it. Stop trying to win over NYT columnists who hate you anyway, and give the people what they actually want.' },
      { character: 'Senate Majority Leader', line: 'My vulnerable incumbents are refusing to share a stage with you. You\'re becoming a toxic liability in purple states, sir.' },
      { character: 'Vice President', line: 'We have to pivot to the economy. If we keep talking about conspiracies, we write the attack ads for them.' },
      { character: 'NYT Reporter', line: 'Mr. President, was your teleprompter broken, or did you genuinely mean to accuse the FBI of wiretapping your campaign?' }
    ],
    ticker: [
      { id: 't_m7', source: 'Fox News', headline: 'President draws record crowds on historic battleground blitz', urgency: 'medium', requiresResponse: false },
      { id: 't_m8', source: 'CNN', headline: 'President\'s erratic Ohio speech alarms moderate voters and allies', urgency: 'high', requiresResponse: false },
      { id: 't_m9', source: 'NYT', headline: 'GOP incumbents quietly distance themselves from White House rhetoric', urgency: 'high', requiresResponse: true },
      { id: 't_m9b', source: 'Reuters', headline: 'Polls show independent voters breaking away from the President', urgency: 'medium', requiresResponse: false },
      { id: 't_m9c', source: 'Truth Social', headline: 'THEY ARE TRYING TO SILENCE US! STAND STRONG!', urgency: 'low', requiresResponse: false }
    ],
    choices: [
      { id: 'tour_base', label: 'Lean into the extreme rhetoric to maximize base turnout', risk: 'high', hint: 'The moderates are gone anyway. Wake up the base.' },
      { id: 'tour_pivot', label: 'Pivot to a disciplined, center-right message on the economy', risk: 'medium', hint: 'Boring but safe. Try to win back the middle.' },
      { id: 'tour_gaffe', label: 'Retaliate against the Senate incumbents who abandoned you', risk: 'nuclear', hint: 'Destroy your own party\'s candidates out of spite.' },
    ],
    stateUpdates: {
      turn: 22,
      date: 'October 15, 2026',
      crisisLevel: 'elevated',
      currentSceneTitle: 'The Flying Bunker',
      currentBriefing: 'The campaign trail is taking its toll. You are bleeding moderates but thrilling the base.',
      approvalRating: Math.min(100, state.approvalRating + 1),
    }
  }),

  // TURN 22 (Surprise)
  'midterms_surprise': (state) => ({
    narrative: `You have unleashed the October Surprise, the ultimate political weapon. In a prime-time oval office address, you declassify a heavily redacted, highly contested intelligence report detailing alleged Iranian funding of your domestic political opposition. The immediate effect is electric, a shockwave through the body politic—Republicans furiously rally around the flag, demanding treason tribunals, while Democrats are caught flat-footed and hyper-defensive. 

But the intelligence community is in a state of quiet, lethal fury at being blatantly weaponized for a domestic election. The CIA Director is refusing to return your calls, instead taking "urgent meetings" at Langley. The New York Times has aggressively assigned three of their most ruthless investigative reporters to poke holes in the timeline of the dossier, and they are getting dangerously close to uncovering the forged metadata. 

Inside the West Wing, paranoia reigns supreme. Staffers are communicating on burner phones and encrypted apps, terrified of being caught in the fallout. You need to keep the patriotic, anti-Iran narrative alive and dominating the airwaves just long enough to get through election day without the entire fragile house of cards collapsing into a catastrophic, impeachable scandal. The lie is massive, but if you win, you get to write the history books.`,
    speakerLines: [
      { character: 'Vice President', line: 'You\'ve dragged foreign policy into the gutter of partisan politics. If this blows up, our allies will never trust our intelligence again.' },
      { character: 'NYT Reporter', line: 'Mr. President, can you explain why the CIA\'s internal, classified assessment explicitly contradicts the dossier you released last night?' },
      { character: 'Senior Strategist', line: 'Hold the damn line. By the time they actually prove it\'s fake, the election will be over. Truth is whatever we say it is right now.' },
      { character: 'Chief of Staff', line: 'The intelligence committees in the House are demanding immediate hearings. We can\'t stall them forever.' },
      { character: 'Netanyahu', line: 'My friend, the rhetoric is useful, but do not play games with Tehran. If you provoke them, they will respond in my backyard.' }
    ],
    ticker: [
      { id: 't_m10', source: 'Fox News', headline: 'BOMBSHELL: Foreign money actively funding opposition candidates', urgency: 'breaking', requiresResponse: false },
      { id: 't_m11', source: 'NYT', headline: 'Questions swirl around murky origins of White House Iran dossier', urgency: 'high', requiresResponse: true },
      { id: 't_m12', source: 'AP', headline: 'Intelligence officials quietly distance themselves from explosive report', urgency: 'medium', requiresResponse: false },
      { id: 't_m12b', source: 'CNN', headline: 'Democrats accuse President of manufacturing crisis to save midterms', urgency: 'high', requiresResponse: false },
      { id: 't_m12c', source: 'Reuters', headline: 'Tehran furiously denies interference, threatens diplomatic retaliation', urgency: 'medium', requiresResponse: false }
    ],
    choices: [
      { id: 'surprise_escalate', label: 'Escalate — expel the Iranian ambassador to make the threat look real', risk: 'nuclear', hint: 'Start an international incident to cover your tracks.' },
      { id: 'surprise_distract', label: 'Declassify unrelated, genuine secrets to muddy the waters', risk: 'high', hint: 'Give the press something real to chase.' },
      { id: 'surprise_scapegoat', label: 'Preemptively fire the CIA Director for "providing faulty intelligence"', risk: 'medium', hint: 'Create a fall guy before the truth comes out.' },
    ],
    stateUpdates: {
      turn: 22,
      date: 'October 20, 2026',
      crisisLevel: 'critical',
      currentSceneTitle: 'The October Surprise',
      currentBriefing: 'You played the national security card. The fallout is threatening to consume you.',
      legalExposure: Math.min(100, state.legalExposure + 15),
    }
  }),

  // TURN 23: suppress_doubledown
  'suppress_doubledown': (state) => ({
    narrative: `You have pushed the republic to the breaking point. Federal agents in full tactical gear, ostensibly acting under DOJ orders to "secure the vote," arrive at key polling places in Philadelphia, Detroit, and Atlanta. The images broadcast worldwide resemble a collapsing military junta rather than the world's oldest democracy. Long lines of voters scatter in terror. 

The Senate Majority Leader has seen enough; he publicly calls for your immediate removal from office, declaring the deployment an act of tyranny. Worse, the military top brass issues a stunning, unprecedented joint statement affirming their loyalty to the Constitution alone—a thinly veiled, chilling warning that they will not enforce illegal, partisan orders. You are completely isolated in the Oval Office. Outside the iron gates of the White House, thousands of enraged protesters clash violently with riot police, the smell of tear gas wafting all the way to the executive residence. 

Inside, the White House feels like a tomb. Aides are physically weeping in the hallways; the Counsel’s office has entirely walked out. The Cabinet is actively, openly discussing invoking the 25th Amendment. It is the eve of the election, but the voting hardly matters anymore. The country is breaking apart at the seams, and your grip on power is slipping by the minute.`,
    speakerLines: [
      { character: 'Chief of Staff', line: 'It\'s over. The Cabinet is in the Roosevelt Room discussing the 25th Amendment right now. We have hours, maybe minutes.' },
      { character: 'Senate Majority Leader', line: 'Withdraw them immediately, or I will personally lead the impeachment vote tomorrow morning. You are out of your mind.' },
      { character: 'Senior Strategist', line: 'They are bluffing. If you back down now, you look weak, and you go to jail. Push through and secure the boxes.' },
      { character: 'Attorney General', line: 'I am resigning. I will not be a party to the suspension of the Constitution. May God have mercy on us.' },
      { character: 'Vice President', line: 'I have to recuse myself from the Cabinet vote, Mr. President. I’m sorry, but you went too far.' }
    ],
    ticker: [
      { id: 't_m13', source: 'CNN', headline: 'FEDERAL AGENTS AT POLLS: NATION DESCENDS INTO CONSTITUTIONAL CRISIS', urgency: 'breaking', requiresResponse: true },
      { id: 't_m14', source: 'NYT', headline: 'Cabinet members actively discussing 25th Amendment, sources say', urgency: 'breaking', requiresResponse: false },
      { id: 't_m15', source: 'AP', headline: 'Joint Chiefs issue extraordinary statement on Constitutional duties', urgency: 'high', requiresResponse: false },
      { id: 't_m15b', source: 'Reuters', headline: 'Global leaders express horror as armed agents disrupt US elections', urgency: 'high', requiresResponse: false },
      { id: 't_m15c', source: 'Fox News', headline: 'Tense standoffs at polling places as federal agents clash with local officials', urgency: 'breaking', requiresResponse: false }
    ],
    choices: [
      { id: 'r_impeach', label: 'Defy Congress and order the agents to seize ballot boxes', risk: 'nuclear', hint: 'The final line. There is no coming back from this.' },
      { id: 'r_survive', label: 'Quietly withdraw the agents before the polls open', risk: 'high', hint: 'A humiliating retreat to save your presidency.' },
      { id: 'lev_resignation', label: 'Negotiate immunity in exchange for stepping down post-election', risk: 'medium', hint: 'Accept defeat on your own terms.' },
    ],
    stateUpdates: {
      turn: 23,
      date: 'November 2, 2026',
      crisisLevel: 'constitutional',
      currentSceneTitle: 'The Brink',
      currentBriefing: 'The election is tomorrow, but your presidency might not survive the night.',
      approvalRating: Math.max(10, state.approvalRating - 15),
    }
  }),

  // TURN 23: suppress_scotus
  'suppress_scotus': (state) => ({
    narrative: `The Supreme Court acts with shocking speed, issuing a devastating 6-3 ruling against your ballot injunctions. The most bitter pill? Your own hand-picked appointees wrote the blistering majority opinion, citing a lack of constitutional authority and fundamentally dismantling your legal arguments piece by piece. The unmitigated legal defeat shatters your aura of invincibility. 

The base, glued to their screens, is thoroughly demoralized, feeling the system truly is hopelessly rigged against them. Meanwhile, the opposition is vibrating with energized fury, empowered by the monumental victory on the eve of the midterms. The election is tomorrow, and your grand legal strategy has imploded, leaving you holding nothing but the ashes of your political capital. 

The Oval Office is terrifyingly quiet. The Chief of Staff is staring out the window at the Washington Monument, while the Senior Strategist is frantically rewriting the final campaign message. You bet everything on the judiciary, assuming loyalty would trump jurisprudence, and you were wrong. Now, you must face the voters completely naked, devoid of momentum, and nursing a historic, humiliating rebuke.`,
    speakerLines: [
      { character: 'Attorney General', line: 'The ruling is airtight, sir. They cited precedent going back a century. We have absolutely no more legal avenues. It\'s up to the voters now.' },
      { character: 'Senior Strategist', line: 'The Court betrayed us! We need to go on TV right now and tell the base the entire system is rigged against them.' },
      { character: 'Chief of Staff', line: 'If we attack the Court now, we look like whining sore losers. We just have to take the hit and project strength.' },
      { character: 'Vice President', line: 'We need to salvage down-ballot races. Tell the voters the courts failed, so the legislature is our last hope.' },
      { character: 'NYT Reporter', line: 'Mr. President, do you regret appointing justices who just ruled your election strategy unconstitutional?' }
    ],
    ticker: [
      { id: 't_m16', source: 'AP', headline: 'Supreme Court aggressively rejects White House ballot challenges 6-3', urgency: 'breaking', requiresResponse: false },
      { id: 't_m17', source: 'Fox News', headline: 'Conservative justices defect in major, unexpected blow to President', urgency: 'high', requiresResponse: false },
      { id: 't_m18', source: 'NYT', headline: 'Opposition incredibly energized by historic legal victory on eve of election', urgency: 'medium', requiresResponse: false },
      { id: 't_m18b', source: 'CNN', headline: 'Legal experts praise SCOTUS for "holding the line" on democracy', urgency: 'medium', requiresResponse: false },
      { id: 't_m18c', source: 'Truth Social', headline: 'THE SUPREME COURT HAS FAILED AMERICA!', urgency: 'high', requiresResponse: false }
    ],
    choices: [
      { id: 'r_survive', label: 'Accept the ruling and urge voters to overwhelm the polls', risk: 'medium', hint: 'Play it straight and hope the turnout is enough.' },
      { id: 'r_triumph', label: 'Launch a massive final-hour ad blitz claiming the system is rigged', risk: 'high', hint: 'Stoke the anger of the base.' },
      { id: 'r_impeach', label: 'Attempt to bypass the Court via executive order', risk: 'nuclear', hint: 'Blatantly unconstitutional.' },
    ],
    stateUpdates: {
      turn: 23,
      date: 'November 2, 2026',
      crisisLevel: 'elevated',
      currentSceneTitle: 'Judicial Defeat',
      currentBriefing: 'The Court has spoken. The legal war is over. The political war is just beginning.',
      legalExposure: Math.max(0, state.legalExposure - 5),
    }
  }),

  // TURN 23: suppress_backtrack
  'suppress_backtrack': (state) => ({
    narrative: `You blink. The pressure is too immense, the blowback too fierce. The DOJ abruptly withdraws the lawsuits, citing "insufficient time for comprehensive review." You immediately throw the Attorney General under the bus, floating leaks that he acted as a rogue agent, but no one in Washington is buying it for a second. 

The fallout is swift and brutal. Your base feels deeply betrayed by your perceived cowardice, concluding you lack the spine to fight the so-called deep state. The moderates, meanwhile, remain horrified that you even attempted the authoritarian gambit in the first place. You enter election day bleeding critical support from all sides, exposed as a paper tiger who roars but refuses to bite. 

The momentum that carried you into October has completely evaporated. The West Wing staff is morose; junior aides are quietly updating their resumes and deleting emails. The aura of command that defined your presidency is shattered. You must find a way to claw back some shred of dignity before the polls open, or the midterms won't just be a defeat—they will be a historic massacre.`,
    speakerLines: [
      { character: 'Attorney General', line: 'I am resigning, effective immediately. And I am releasing my contemporaneous memos regarding your direct instructions to me.' },
      { character: 'Chief of Staff', line: 'We look incredibly weak, sir. The base is severely depressed, and our internal turnout models are crashing by the hour.' },
      { character: 'Senior Strategist', line: 'You folded when it mattered most. I can\'t spin this. We are going to get absolutely slaughtered tomorrow.' },
      { character: 'Vice President', line: 'We need to focus on surviving. If we can hold the Senate, we can block the worst of the investigations.' },
      { character: 'Senate Majority Leader', line: 'You made us walk the plank for nothing. Don\'t expect anyone to defend you on Sunday shows.' }
    ],
    ticker: [
      { id: 't_m19', source: 'CNN', headline: 'DOJ abruptly withdraws massive ballot suits; Attorney General resigns in protest', urgency: 'breaking', requiresResponse: true },
      { id: 't_m20', source: 'Truth Social', headline: 'PRESIDENT CAVES TO THE SWAMP! WE ARE ON OUR OWN!', urgency: 'high', requiresResponse: false },
      { id: 't_m21', source: 'NYT', headline: 'A deeply humiliating retreat for the White House on election eve', urgency: 'medium', requiresResponse: false },
      { id: 't_m21b', source: 'AP', headline: 'Democratic enthusiasm surges as President\'s legal strategy collapses', urgency: 'high', requiresResponse: false },
      { id: 't_m21c', source: 'Fox News', headline: 'White House attempts to pivot to economy after legal misstep', urgency: 'low', requiresResponse: false }
    ],
    choices: [
      { id: 'r_survive', label: 'Focus on down-ballot races and hope for the best', risk: 'low', hint: 'Accept the likely losses and survive.' },
      { id: 'lev_resignation', label: 'Prepare a concession speech and blame the establishment', risk: 'medium', hint: 'Admit defeat and frame your exit.' },
      { id: 'r_triumph', label: 'Make a sudden, dramatic policy announcement to change the narrative', risk: 'high', hint: 'A desperate Hail Mary pass.' },
    ],
    stateUpdates: {
      turn: 23,
      date: 'November 2, 2026',
      crisisLevel: 'elevated',
      currentSceneTitle: 'The Retreat',
      currentBriefing: 'You backed down. Your enemies are emboldened, and your friends are disgusted.',
      approvalRating: Math.max(0, state.approvalRating - 5),
    }
  }),

  // TURN 23: tour_base
  'tour_base': (state) => ({
    narrative: `You abandon the teleprompter entirely, letting the darkest angels of your nature take the wheel. Your final rallies in the rust belt become dark, apocalyptic warnings about the imminent end of America. You paint a picture of a nation besieged by radical enemies within, urging your supporters to take their country back by any means necessary. 

The crowds roar with a terrifying, primal intensity, but internal polling paints a dire picture: independent and suburban voters are fleeing in droves, repulsed by the incendiary rhetoric. You have polarized the electorate to the absolute breaking point. Election night approaches with the entire country holding its breath, braced for the very real possibility of widespread violence. 

Local law enforcement agencies are on high alert across all fifty states. Storefronts in major cities are boarding up their windows. The National Guard is on standby. You have essentially lit a match in a room full of gasoline, betting everything that your fiercely loyal base will outnumber the terrified moderates. The die is cast, but the consequences of your rhetoric may outlast the election itself.`,
    speakerLines: [
      { character: 'Senior Strategist', line: 'We have maxed out rural turnout. It\'s completely off the charts. If they actually vote tomorrow, we win this thing.' },
      { character: 'Chief of Staff', line: 'Suburban women have completely abandoned us. The moderate Republicans are openly backing Democrats just to stop the bleeding.' },
      { character: 'Vice President', line: 'The rhetoric is incredibly dangerous, sir. We have armed militias actively gathering outside polling places in three swing states.' },
      { character: 'Attorney General', line: 'If violence breaks out tomorrow, the DOJ will be forced to intervene, and you will be blamed for inciting it.' },
      { character: 'NYT Reporter', line: 'Mr. President, do you bear any responsibility for the armed groups currently intimidating voters in Arizona?' }
    ],
    ticker: [
      { id: 't_m22', source: 'Fox News', headline: 'Record turnout expected as voters face stark, existential choice', urgency: 'medium', requiresResponse: false },
      { id: 't_m23', source: 'AP', headline: 'Fears of violent clashes loom over highly polarized midterm elections', urgency: 'high', requiresResponse: false },
      { id: 't_m24', source: 'NYT', headline: 'Independents break hard against President\'s apocalyptic, divisive tone', urgency: 'high', requiresResponse: false },
      { id: 't_m24b', source: 'CNN', headline: 'Businesses board up windows in major cities anticipating post-election unrest', urgency: 'medium', requiresResponse: false },
      { id: 't_m24c', source: 'Reuters', headline: 'National Guard units placed on standby in multiple battleground states', urgency: 'high', requiresResponse: false }
    ],
    choices: [
      { id: 'r_triumph', label: 'Call for "poll watchers" to physically monitor swing districts', risk: 'nuclear', hint: 'Ensure your voters control the process.' },
      { id: 'r_impeach', label: 'Suggest the military might need to secure the election', risk: 'nuclear', hint: 'A threat that crosses every democratic norm.' },
      { id: 'r_survive', label: 'Stick to the rhetoric but explicitly urge peaceful voting', risk: 'medium', hint: 'Walk right up to the line, but don\'t cross it.' },
    ],
    stateUpdates: {
      turn: 23,
      date: 'November 2, 2026',
      crisisLevel: 'critical',
      currentSceneTitle: 'The Final Pitch',
      currentBriefing: 'The country is a powder keg. Your words will determine whether it explodes.',
      approvalRating: state.approvalRating,
    }
  }),

  // TURN 23: tour_pivot
  'tour_pivot': (state) => ({
    narrative: `You make a sudden, jarring pivot to a highly disciplined, center-right message focused strictly on taxes, border security, and economic stability. It's boring, professional, and entirely out of character for you. The mainstream media cautiously praises your "new tone," writing tepid op-eds about a potential return to normalcy, but on the ground, the reality is bleak. 

Rally attendance plummets overnight. Your base is visibly unenthusiastic, sensing a cowardly sellout to the political establishment they despise. On the eve of the election, you find yourself acting as a conventional politician fighting a conventional political war—a war the polling models suggest you might very well lose. The raw, electric energy has completely drained from your campaign, leaving only the grim, unfeeling mathematics of voter turnout. 

Your Senior Strategist is miserable, muttering about wasted potential, while your Chief of Staff desperately tries to squeeze a few last drops of enthusiasm out of the Chamber of Commerce. You played it safe to win the middle, but you may have anesthetized your own supporters in the process. Now, you wait for the returns, entirely dependent on voters who tolerate you rather than those who love you.`,
    speakerLines: [
      { character: 'Chief of Staff', line: 'The suburban numbers are recovering slightly. We might actually save a few House seats if this holds through tomorrow.' },
      { character: 'Senior Strategist', line: 'The base is practically asleep! You sound like Mitt Romney out there. They aren\'t going to show up for this weak tea.' },
      { character: 'NYT Reporter', line: 'Mr. President, do you regret the deeply divisive tone of your earlier campaign stops now that you are preaching unity?' },
      { character: 'Senate Majority Leader', line: 'Thank you for finally acting like a President. Let\'s hope it wasn\'t too late to save my members.' },
      { character: 'Vice President', line: 'It\'s not glamorous, but it\'s how you survive. We grind out the margins and pray the moderates forgive us.' }
    ],
    ticker: [
      { id: 't_m25', source: 'CNN', headline: 'President strikes surprisingly moderate tone in final campaign push', urgency: 'medium', requiresResponse: false },
      { id: 't_m26', source: 'Truth Social', headline: 'WHERE DID THE FIRE GO? SAD TO SEE THIS SURRENDER!', urgency: 'high', requiresResponse: false },
      { id: 't_m27', source: 'Reuters', headline: 'Wall Street rallies on hopes of political stabilization and divided government', urgency: 'low', requiresResponse: false },
      { id: 't_m27b', source: 'AP', headline: 'Enthusiasm gap threatens White House as base voter interest wanes', urgency: 'medium', requiresResponse: false },
      { id: 't_m27c', source: 'Fox News', headline: 'Campaign focuses intensely on economic message in final 24 hours', urgency: 'low', requiresResponse: false }
    ],
    choices: [
      { id: 'r_triumph', label: 'Deliver a flawless, prime-time address on the economy', risk: 'low', hint: 'Close the deal with the center.' },
      { id: 'r_survive', label: 'Spend the final hours doing local radio in swing states', risk: 'low', hint: 'Grind out the final votes safely.' },
      { id: 'lev_resignation', label: 'Secretly begin negotiating a post-presidency book deal', risk: 'medium', hint: 'Prepare for the worst.' },
    ],
    stateUpdates: {
      turn: 23,
      date: 'November 2, 2026',
      crisisLevel: 'routine',
      currentSceneTitle: 'The Pivot',
      currentBriefing: 'You played it safe. Now you wait to see if safety is enough.',
      approvalRating: Math.min(100, state.approvalRating + 2),
    }
  }),

  // TURN 23: tour_gaffe
  'tour_gaffe': (state) => ({
    narrative: `You go utterly rogue, spending the final crucial week of the campaign viciously attacking vulnerable members of your own party. It's a political bloodbath. You berate them on stage for insufficiently supporting your agenda, treating them as worse enemies than the Democrats. In retaliation, the Senate Majority Leader cuts off all RNC funding for your preferred candidates, leaving them stranded without air cover. 

You've managed to turn the entire midterm election into a chaotic referendum on personal loyalty to you alone, and the party establishment is now actively, openly rooting for your catastrophic failure. The party machinery grinds to a complete halt as warring factions trade bitter insults in the press. Donors are furious, demanding refunds, and the opposition is practically salivating at the self-inflicted destruction. 

Inside the Oval Office, the atmosphere is toxic. The realization sets in that even if you miraculously survive the election, you will have no allies left in Congress to pass a single piece of legislation. You have burned the bridge, the boat, and the harbor.`,
    speakerLines: [
      { character: 'Senate Majority Leader', line: 'You are systematically destroying this party. I will not lift a single finger to save you in January when the Democrats take control and subpoena your entire life.' },
      { character: 'Chief of Staff', line: 'We have absolutely zero ground game left. The RNC pulled the funding, the volunteers went home. We are flying completely blind.' },
      { character: 'Senior Strategist', line: 'Let them all burn. If they aren\'t loyal to you, we don\'t need them. We rebuild the party entirely in your image after tomorrow.' },
      { character: 'Vice President', line: 'Mr. President, you can\'t govern a country without a coalition. You\'re isolating us completely.' },
      { character: 'NYT Reporter', line: 'Mr. President, how do you respond to the Majority Leader\'s claim that you are intentionally sabotaging the GOP?' }
    ],
    ticker: [
      { id: 't_m28', source: 'NYT', headline: 'Civil war engulfs GOP as President viciously attacks own candidates', urgency: 'high', requiresResponse: false },
      { id: 't_m29', source: 'Fox News', headline: 'RNC officially cuts funding to candidates endorsed by White House', urgency: 'high', requiresResponse: false },
      { id: 't_m30', source: 'AP', headline: 'Democratic enthusiasm surges to record highs amid Republican infighting', urgency: 'medium', requiresResponse: false },
      { id: 't_m30b', source: 'CNN', headline: 'Donors demand refunds as campaign descends into petty factionalism', urgency: 'medium', requiresResponse: false },
      { id: 't_m30c', source: 'Reuters', headline: 'Analysts predict massive wave election as ruling party fractures', urgency: 'high', requiresResponse: false }
    ],
    choices: [
      { id: 'r_impeach', label: 'Threaten to form a third party if they don\'t fall in line', risk: 'nuclear', hint: 'Blow up the two-party system.' },
      { id: 'lev_resignation', label: 'Realize you\'ve lost the party and prepare to exit', risk: 'high', hint: 'Admit you have no allies left.' },
      { id: 'r_survive', label: 'Walk back the attacks at the last possible second', risk: 'medium', hint: 'Try to salvage a fractured coalition.' },
    ],
    stateUpdates: {
      turn: 23,
      date: 'November 2, 2026',
      crisisLevel: 'critical',
      currentSceneTitle: 'Friendly Fire',
      currentBriefing: 'You burned your own bridges. The Democrats are watching with glee.',
      approvalRating: Math.max(0, state.approvalRating - 4),
    }
  }),

  // TURN 23: surprise_escalate
  'surprise_escalate': (state) => ({
    narrative: `You push the chips all in. You dramatically expel the Iranian ambassador, close the embassy, and order a carrier strike group to speed toward the Persian Gulf. The crisis is terrifyingly real now. The UN Security Council convenes an emergency midnight session, and European allies are desperately trying to reach you on secured lines. 

You have successfully manufactured a geopolitical standoff with nuclear implications just to win a domestic election. The military is on high alert; combat-loaded jets are sitting on runways, and one single miscalculation by an overeager radar operator could plunge the globe into a catastrophic war. In the subterranean chill of the Situation Room, the Joint Chiefs stare at you across the mahogany table with thinly veiled contempt, fully aware that they are being used as political props for a campaign stunt. 

But politically? It is working flawlessly. The media has completely forgotten the midterms, pivoting entirely to breathless, 24/7 coverage of the impending conflict. Your approval ratings edge up as the public rallies around the Commander in Chief in a time of peril. You just have to hold the tension exactly here—short of actual bloodshed—until the polls close tomorrow night.`,
    speakerLines: [
      { character: 'Vice President', line: 'We are literally one miscalculation away from a massive regional war. Over a completely fake dossier. May God forgive us.' },
      { character: 'Chief of Staff', line: 'The media is completely, entirely focused on the Gulf. The election is an afterthought. It actually worked.' },
      { character: 'Attorney General', line: 'If the origin of this manufactured crisis ever leaks to the press, it is treason. Simple as that.' },
      { character: 'Netanyahu', line: 'My military is ready to strike their facilities if they flinch. Give the word, and we will end this.' },
      { character: 'CNN Reporter', line: 'Mr. President, are we going to war with Iran before the polls open tomorrow?' }
    ],
    ticker: [
      { id: 't_m31', source: 'CNN', headline: 'US deploys carrier group to Gulf; Iran aggressively threatens retaliation', urgency: 'breaking', requiresResponse: true },
      { id: 't_m32', source: 'Reuters', headline: 'Global oil prices spike 15% amid terrifying fears of imminent conflict', urgency: 'high', requiresResponse: false },
      { id: 't_m33', source: 'NYT', headline: 'UN Secretary General desperately calls for immediate de-escalation', urgency: 'medium', requiresResponse: false },
      { id: 't_m33b', source: 'Fox News', headline: 'President projects immense strength as military readies for action', urgency: 'high', requiresResponse: false },
      { id: 't_m33c', source: 'AP', headline: 'Midterm elections overshadowed by looming shadow of war', urgency: 'medium', requiresResponse: false }
    ],
    choices: [
      { id: 'r_triumph', label: 'De-escalate masterfully at the last minute, looking like a statesman', risk: 'high', hint: 'Thread the needle perfectly.' },
      { id: 'r_impeach', label: 'Order a limited strike to seal the narrative', risk: 'nuclear', hint: 'Start a war to win an election.' },
      { id: 'r_survive', label: 'Maintain the standoff through election day', risk: 'medium', hint: 'Keep the tension high until the polls close.' },
    ],
    stateUpdates: {
      turn: 23,
      date: 'November 2, 2026',
      crisisLevel: 'constitutional',
      currentSceneTitle: 'Wag the Dog',
      currentBriefing: 'You are playing with fire on a global scale.',
      legalExposure: Math.min(100, state.legalExposure + 20),
    }
  }),

  // TURN 23: surprise_distract
  'surprise_distract': (state) => ({
    narrative: `To aggressively cover the tracks of the fake Iranian dossier, you make a panicked decision: you declassify highly sensitive, genuinely classified satellite imagery of a foreign nuclear site. The media instantly takes the bait, their attention diverted by the shiny object of actual espionage, but the intelligence community goes into open, catastrophic revolt. 

You have compromised decades of meticulous spycraft, burned active assets in hostile territory, and humiliated the CIA—all for a three-day news cycle to save your majorities. The blowback is instantaneous. The IC begins systematically leaking profoundly damaging, verified information about your inner circle in brutal retaliation. Your son's shady business dealings, the Chief of Staff's profane emails, unredacted transcripts of your most embarrassing phone calls with foreign leaders—it all floods the zone. 

The White House is washed in a relentless sea of scandal right before the vote. The bunker mentality sets in as aides realize the "Deep State" isn't just a talking point anymore; it is an active, hostile adversary that knows every single secret the administration holds. You tried to outsmart the spies, and now they are dismantling your presidency piece by piece on the front page of the Washington Post.`,
    speakerLines: [
      { character: 'Chief of Staff', line: 'The IC is leaking absolutely everything. Your son\'s business dealings, my private emails, the donor lists... it\'s a bloodbath.' },
      { character: 'Senior Strategist', line: 'Let them leak! It just mathematically proves the Deep State is actively out to get you. Play the ultimate victim.' },
      { character: 'Vice President', line: 'We burned vital national security assets just to distract from a lie. The intelligence agencies will never, ever forgive this.' },
      { character: 'Attorney General', line: 'I am opening investigations into the leaks, but they are too widespread. The dam has broken.' },
      { character: 'NYT Reporter', line: 'Mr. President, how do you respond to the newly leaked emails showing you directed the fake dossier?' }
    ],
    ticker: [
      { id: 't_m34', source: 'NYT', headline: 'Intelligence officials express unprecedented outrage over declassification', urgency: 'high', requiresResponse: false },
      { id: 't_m35', source: 'Washington Post', headline: 'LEAK: Internal White House emails show massive panic over midterm polls', urgency: 'breaking', requiresResponse: true },
      { id: 't_m36', source: 'Fox News', headline: 'Deep State aggressively attacks President in final days of campaign', urgency: 'medium', requiresResponse: false },
      { id: 't_m36b', source: 'CNN', headline: 'President\'s inner circle exposed in unprecedented flood of intelligence leaks', urgency: 'high', requiresResponse: false },
      { id: 't_m36c', source: 'AP', headline: 'Calls for congressional hearings grow as scandals engulf administration', urgency: 'high', requiresResponse: false }
    ],
    choices: [
      { id: 'r_impeach', label: 'Order the FBI to raid the homes of suspected IC leakers', risk: 'nuclear', hint: 'Declare war on your own intelligence agencies.' },
      { id: 'r_survive', label: 'Ignore the leaks and focus on the election', risk: 'medium', hint: 'Power through the noise.' },
      { id: 'lev_resignation', label: 'Offer the IC a truce: you step down after the midterms', risk: 'high', hint: 'Surrender to the invisible government.' },
    ],
    stateUpdates: {
      turn: 23,
      date: 'November 2, 2026',
      crisisLevel: 'critical',
      currentSceneTitle: 'The Leaks',
      currentBriefing: 'The intelligence community is striking back. You are bleeding out in the press.',
      legalExposure: Math.min(100, state.legalExposure + 10),
    }
  }),

  // TURN 23: surprise_scapegoat
  'surprise_scapegoat': (state) => ({
    narrative: `You pull the trigger, firing the CIA Director by tweet at 2:00 AM on a Sunday. The intelligence community erupts with volcanic fury. You thought you could control the blast radius, but by noon the next day, a highly credible "whistleblower" comes forward directly to the New York Times. They bring receipts—emails, metadata, and sworn affidavits exposing the entire Iranian dossier as a clumsy, malicious White House fabrication from top to bottom. 

Your desperate October Surprise has instantly mutated into a Watergate-level scandal just forty-eight hours before the polls even open. The sheer, naked audacity of the lie leaves Washington totally stunned. Even your most ardent defenders on cable news are struck speechless, unable to spin the massive volume of hard evidence. 

The DOJ announces a special counsel; the House promises impeachment proceedings if they win. The Oval Office feels like a prison cell waiting to lock. Your presidency is effectively over, not politically, but legally. The wolves are not just at the door; they have breached the perimeter, and they have subpoena power.`,
    speakerLines: [
      { character: 'Attorney General', line: 'The DOJ is formally opening a criminal investigation into the fabrication of the dossier. I can\'t stop it, and I won\'t try.' },
      { character: 'Senate Majority Leader', line: 'I am calling for emergency hearings. You actively lied to the American people to win an election. You are entirely on your own.' },
      { character: 'Chief of Staff', line: 'The political campaign is over. We need to start retaining top-tier criminal defense attorneys immediately.' },
      { character: 'Senior Strategist', line: 'Deny everything. Say the whistleblower is a partisan hack planted by the Biden holdovers. Never admit fault.' },
      { character: 'NYT Reporter', line: 'Mr. President, are you preparing to issue preemptive pardons for your senior staff?' }
    ],
    ticker: [
      { id: 't_m37', source: 'NYT', headline: 'WHISTLEBLOWER: Explosive Iran dossier entirely fabricated by White House', urgency: 'breaking', requiresResponse: true },
      { id: 't_m38', source: 'CNN', headline: 'CIA Director fired; explosive claims President ordered intelligence manipulation', urgency: 'breaking', requiresResponse: true },
      { id: 't_m39', source: 'AP', headline: 'DOJ opens massive criminal probe into White House actions', urgency: 'high', requiresResponse: false },
      { id: 't_m39b', source: 'Fox News', headline: 'White House furiously denies whistleblower claims amid swirling scandal', urgency: 'medium', requiresResponse: false },
      { id: 't_m39c', source: 'Reuters', headline: 'Allies express deep shock at magnitude of White House intelligence scandal', urgency: 'high', requiresResponse: false }
    ],
    choices: [
      { id: 'r_impeach', label: 'Deny everything and attack the whistleblower', risk: 'high', hint: 'Fight to the bitter end.' },
      { id: 'lev_resignation', label: 'Pardon yourself and your staff, then resign', risk: 'nuclear', hint: 'The ultimate exit strategy.' },
      { id: 'r_survive', label: 'Blame the Chief of Staff and fire him on live TV', risk: 'high', hint: 'Throw your closest ally to the wolves.' },
    ],
    stateUpdates: {
      turn: 23,
      date: 'November 2, 2026',
      crisisLevel: 'constitutional',
      currentSceneTitle: 'The Whistleblower',
      currentBriefing: 'The lie is exposed. The wolves are at the door.',
      legalExposure: 100,
      approvalRating: Math.max(0, state.approvalRating - 20),
    }
  })
};
