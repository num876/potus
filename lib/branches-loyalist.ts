import { GameState, Choice, NewsItem } from '@/types/game';
import { NarrativeResponse } from './narrative-engine';

export const loyalistBranches: Record<string, (state: GameState) => NarrativeResponse> = {
  
  // ─── ACT IV: THE LOYALIST TEST (Turn 9) ──────────────────────────────
  'loyalist_start': (state) => ({
    narrative: `The Oval Office feels less like the center of the free world and more like a heavily fortified bunker deep behind enemy lines. The walls are thick, the historical portraits imposing, but the paranoia hanging in the air is thicker than bulletproof glass. The Chief of Staff hasn't made direct eye contact in three days, constantly shifting his gaze to the secure phone as if expecting an evacuation order. The Attorney General, historically a staunch ally, keeps awkwardly interjecting phrases like "constitutional guardrails" and "institutional norms" into every briefing—Washington-speak for meticulously plotting a legal exit strategy. You can smell the fear mixed with ambition. Just this morning, the New York Times published a devastating blind quote from a "senior administration official" characterizing your recent decisions as "erratic, dangerous, and increasingly detached from geopolitical reality." You know for a fact it was someone currently sitting in this very room. The loyalty test you always knew was coming isn't just on the horizon anymore—it has breached the perimeter. In a crisis of this magnitude, the only currency that matters is brutal, unyielding leverage. You stare past the Resolute Desk at the portraits of your predecessors—Lincoln, Roosevelt, Kennedy. None of them survived their darkest hours by being polite or asking for permission. You need to decisively assert absolute control over your own administration before the Cabinet quietly gathers in a windowless room across the street to invoke the 25th Amendment. The vultures are circling, and it is time to show them exactly what happens when they fly too close. Every decision from this point forward requires you to navigate the razor-thin margin between commanding authority and tyrannical overreach.`,
    speakerLines: [
      { character: 'Senior Strategist', line: 'They are bleeding us out. You have enemies in the house. We need to purge them before they move on us. Every hour we wait is an hour they use to organize.' },
      { character: 'Vice President', line: 'Mr. President, the rhetoric is getting dangerous. The markets are reacting to the instability. We need to project unity, not tear ourselves apart from the inside.' },
      { character: 'Chief of Staff', line: 'I have to tell you, sir... I\'m fielding calls from the Senate Majority Leader. They want reassurances that everything is stable here. They are openly discussing contingency plans.' },
      { character: 'Attorney General', line: 'I strongly advise we adhere strictly to established protocols. Any deviation right now will be heavily scrutinized by the inspector general and special committees.' },
      { character: 'NYT Reporter', line: 'Mr. President, we have sources confirming a major rift between you and the Cabinet. Are you confident in your team\'s loyalty?' }
    ],
    ticker: [
      { id: 'loy_t1', source: 'NYT', headline: 'Rumors of Cabinet mutiny swirl in West Wing amid leaked memos', urgency: 'high', requiresResponse: true },
      { id: 'loy_t2', source: 'CNN', headline: 'Is the 25th Amendment on the table? Insiders say maybe, as President isolates', urgency: 'breaking', requiresResponse: false },
      { id: 'loy_t3', source: 'Fox News', headline: 'President\'s allies demand immediate firing of disloyal staffers sabotaging agenda', urgency: 'medium', requiresResponse: false },
      { id: 'loy_t4', source: 'Reuters', headline: 'Global markets dip as political instability in Washington reaches boiling point', urgency: 'high', requiresResponse: false },
      { id: 'loy_t5', source: 'Truth Social', headline: 'THE DEEP STATE IS PANICKING. STAND WITH THE PRESIDENT!', urgency: 'medium', requiresResponse: false }
    ],
    choices: [
      { id: 'loyalist_surveillance', label: 'Authorize quiet surveillance on the Cabinet', risk: 'high', hint: 'Information is power. But secretly spying on your own is highly illegal and could trigger an instant constitutional crisis.' },
      { id: 'loyalist_confront', label: 'Confront them directly in the Oval Office', risk: 'medium', hint: 'Force their hand. Lock the doors and demand absolute loyalty to their face before they can coordinate a defense.' },
      { id: 'loyalist_outside_counsel', label: 'Bring in outside counsel to bypass DOJ', risk: 'nuclear', hint: 'Establish a shadow government. Will cause immediate constitutional shockwaves but grants you unchained attack dogs.' }
    ],
    stateUpdates: {
      turn: state.turn + 1,
      date: 'March 14, 2025',
      crisisLevel: 'critical',
      approvalRating: Math.max(0, state.approvalRating - 2),
      legalExposure: Math.min(100, state.legalExposure + 10),
      currentSceneTitle: 'The Loyalist Test',
      currentBriefing: 'Paranoia grips the West Wing. You must decide how to handle a potential mutiny.',
    }
  }),

  // ─── TURN 10 BRANCHES ──────────────────────────────────────────────────

  'loyalist_surveillance': (state) => ({
    narrative: `You bypass the DOJ entirely, authorizing a private, fiercely discreet intelligence firm to tap the personal phones and secure channels of your own Cabinet. The daily briefings no longer come from the sanitized analysts at the CIA; instead, they arrive via a heavily encrypted thumb drive handed to you by the Senior Strategist in the dead of night. You listen to the Vice President, her voice dripping with condescension, joking about your slipping poll numbers with a prominent Wall Street donor. You read late-night text messages from the Attorney General actively coordinating with Senate leadership to slow-walk your executive orders. The betrayal is total, absolute, and rendered in chillingly mundane exchanges. It’s a stunning realization that the people smiling at you during morning briefings are the same ones sharpening knives in the evening. You hold the raw, indisputable data of their treason in the palm of your hand. This information is highly illegal, radioactive, and dangerously powerful. The agonizing question isn't whether they have betrayed you—it's how to weaponize this staggering breach of trust without the blowback destroying your entire presidency. Every choice you make now will redefine the limits of executive power. Do you burn the evidence, or do you use it to forge chains for your enemies? The silence in the Oval Office is deafening as you review the transcripts. The surveillance state you have turned inward is now feeding you the most intoxicating drug in politics: absolute clarity. But utilizing these intercepts could spark a constitutional crisis that makes Watergate look like a minor misunderstanding. The Rubicon is rushing beneath your feet, and you must decide whether to step back or cross it forever.`,
    speakerLines: [
      { character: 'Senior Strategist', line: 'We have them dead to rights. The AG is coordinating with Schumer. The VP is talking to donors about 2028. It\'s a den of vipers and we finally have the proof.' },
      { character: 'Chief of Staff', line: 'Sir, I noticed private contractors in the server room last night. If you are doing what I think you are doing, you are crossing a constitutional line we can never uncross.' },
      { character: 'NYT Reporter', line: 'Mr. President, can you comment on allegations that the White House is utilizing unaccountable private firms for internal security and counter-intelligence?' },
      { character: 'Vice President', line: 'I’ve noticed some static on my secure lines. Has the Secret Service flagged any comms infrastructure issues lately?' },
      { character: 'Attorney General', line: 'I must remind you that any domestic surveillance not expressly authorized by a FISA court is a direct violation of federal law. We must tread carefully.' }
    ],
    ticker: [
      { id: 'loy_s1', source: 'Reuters', headline: 'Unusual security protocols reported at White House, confusing Secret Service', urgency: 'low', requiresResponse: false },
      { id: 'loy_s2', source: 'Truth Social', headline: 'THE DEEP STATE IS BEING EXPOSED. PATRIOTS IN CONTROL. WATCH THIS SPACE!', urgency: 'medium', requiresResponse: false },
      { id: 'loy_s3', source: 'AP', headline: 'Several Cabinet members report sudden technical issues with personal devices', urgency: 'high', requiresResponse: false },
      { id: 'loy_s4', source: 'CNN', headline: 'Cybersecurity experts note strange anomalies in Capitol Hill network traffic', urgency: 'medium', requiresResponse: false },
      { id: 'loy_s5', source: 'Fox News', headline: 'Is there a mole in the West Wing? Speculation grows as leaks inexplicably dry up', urgency: 'high', requiresResponse: false }
    ],
    choices: [
      { id: 'loyalist_surv_leak', label: 'Leak the intercepts to friendly media', risk: 'medium', hint: 'Let the press do your dirty work. Destroys their credibility without explicitly tying the wiretap back to the Oval Office.' },
      { id: 'loyalist_surv_blackmail', label: 'Use intercepts to blackmail the VP', risk: 'high', hint: 'Turn your biggest rival into a puppet. If she refuses, the administration implodes immediately.' },
      { id: 'loyalist_surv_arrest', label: 'Order DOJ to prepare arrests for treason', risk: 'nuclear', hint: 'Using the illegal surveillance to justify a tyrannical purge. Will shatter the Republic\'s foundations.' }
    ],
    stateUpdates: {
      turn: state.turn + 1,
      date: 'March 18, 2025',
      crisisLevel: 'elevated',
      legalExposure: Math.min(100, state.legalExposure + 15),
      currentSceneTitle: 'Eyes in the Walls',
      currentBriefing: 'You have evidence of disloyalty. Now you must decide how to use it.',
    }
  }),

  'loyalist_confront': (state) => ({
    narrative: `You lock the heavy oak doors to the Oval Office. It is just you, the Vice President, the Attorney General, and the Chief of Staff. No phones are allowed, no recording devices, just the suffocating weight of ultimate power and unspoken accusations. You pace deliberately in front of the Resolute Desk, demanding absolute fidelity. "Who is leaking?" you ask, your voice barely above a razor-thin whisper, yet it cuts through the room like a gunshot. The silence that follows is deafening and pregnant with terror. The Attorney General rigidly refuses to meet your eyes, staring intensely at a spot on the carpet. The Vice President offers a string of empty, focus-group-tested platitudes about duty, the Constitution, and shared goals. They are smiling at you, nodding in feigned agreement, while clutching daggers securely behind their backs. The air in the room is thick with unspoken threats and the terrifying realization that the executive branch is eating itself alive. You have to break their resolve before they manage to break you. This isn't just a political disagreement; it is a battle for the absolute soul of your presidency. If you let them leave this room without submitting, they will interpret your restraint as weakness and accelerate their plotting. The Senior Strategist's voice echoes in your mind, demanding a ruthless purge. You can see the perspiration forming on the Chief of Staff's brow. The tension is a coiled spring, ready to snap and take down the entire administration with it. You must make them understand that defying you carries a cost so steep they cannot afford to pay it. The presidency is not a coalition; it is a monarchy of one.`,
    speakerLines: [
      { character: 'Attorney General', line: 'My loyalty is to the Constitution, Mr. President. I serve at your pleasure, but my oath is unconditionally to the law, not a person.' },
      { character: 'Vice President', line: 'We are all on the same team here, sir. Let\'s not let paranoia dictate our strategy and damage the agenda we fought for.' },
      { character: 'Senior Strategist', line: '(Whispering to you) They are lying through their teeth. Look at them. They are plotting your funeral right now.' },
      { character: 'Chief of Staff', line: 'Sir, locking the doors is... it\'s bad optics if word gets out. Let\'s all just take a breath and reset.' },
      { character: 'Senate Majority Leader', line: '(Via Intercom) Mr. President, I need to speak with you immediately. My members are hearing disturbing rumors about a hostage situation in the Oval.' }
    ],
    ticker: [
      { id: 'loy_c1', source: 'CNN', headline: 'Tense standoff reported in Oval Office as doors locked from the inside', urgency: 'high', requiresResponse: true },
      { id: 'loy_c2', source: 'AP', headline: 'White House press briefing delayed indefinitely amid internal chaos', urgency: 'medium', requiresResponse: false },
      { id: 'loy_c3', source: 'Fox News', headline: 'President demands accountability from sluggish, disloyal Cabinet members', urgency: 'medium', requiresResponse: false },
      { id: 'loy_c4', source: 'NYT', headline: 'Secret Service reportedly on standby as West Wing tensions escalate', urgency: 'breaking', requiresResponse: false },
      { id: 'loy_c5', source: 'Reuters', headline: 'International allies express concern over reported paralysis in US executive branch', urgency: 'low', requiresResponse: false }
    ],
    choices: [
      { id: 'loyalist_conf_fire', label: 'Fire them on the spot', risk: 'high', hint: 'A swift, brutal purge. Creates immediate bureaucratic chaos but fundamentally removes the threat.' },
      { id: 'loyalist_conf_pardon', label: 'Offer preemptive pardons for loyalty', risk: 'medium', hint: 'A transactional, mafia-style approach to secure their absolute silence and complicity.' },
      { id: 'loyalist_conf_loyalty', label: 'Demand signed loyalty oaths', risk: 'nuclear', hint: 'Authoritarian optics on full display, but it draws a definitive, inescapable line in the sand.' }
    ],
    stateUpdates: {
      turn: state.turn + 1,
      date: 'March 18, 2025',
      crisisLevel: 'critical',
      approvalRating: Math.max(0, state.approvalRating - 3),
      legalExposure: Math.min(100, state.legalExposure + 5),
      currentSceneTitle: 'The Showdown',
      currentBriefing: 'The confrontation yielded no confessions. You must escalate.',
    }
  }),

  'loyalist_outside_counsel': (state) => ({
    narrative: `You bring in a notorious, bloodthirsty pit-bull of an attorney, completely bypassing the Department of Justice. You install him in a lavish office in the Eisenhower Executive Office Building, granting him a terrifyingly broad mandate to "investigate the investigators." The Attorney General is utterly furious, storming into the West Wing and threatening immediate resignation over what he terms a "grotesque violation of institutional norms." The Chief of Staff warns of a rapidly escalating constitutional crisis, pleading with you to reconsider. But for the first time in months, you feel a genuine, intoxicating sense of control. Your new fixer doesn't care about Washington norms, polite optics, or the delicate feelings of the Senate Judiciary Committee; he only cares about utterly destroying your political enemies. He hands you a heavily redacted memo outlining three incredibly aggressive, borderline illegal strategies to combat the incoming flurry of congressional subpoenas. The establishment is terrified, and the press corps is in an absolute frenzy, desperately trying to uncover the extent of your shadow counsel's authority. This is raw, unfiltered executive action. You are bypassing the sluggish, disloyal bureaucracy and relying on mercenaries who answer only to you. It is a massive gamble, risking the outright collapse of the federal government's operational structure, but it forces the opposition to fight on a battlefield of your choosing. Your adversaries expected you to play by the rules of a polite democracy, but you have just flipped the board. The fixer sits across from you, waiting for the green light to unleash hell on the legislative branch. The only question now is just how far you are willing to let him go.`,
    speakerLines: [
      { character: 'Attorney General', line: 'This is a shadow DOJ. It is illegal, it is deeply unethical, and I will not stand by while you shred the institutional integrity of the department.' },
      { character: 'Chief of Staff', line: 'The optics of this are utterly catastrophic. We are paying private lawyers to do opposition research from inside the federal government on the taxpayer dime.' },
      { character: 'Senate Majority Leader', line: 'Mr. President, my committee will absolutely not recognize any subpoenas or privilege claims issued by your private counsel. You are pushing us to the brink.' },
      { character: 'Senior Strategist', line: 'Ignore them all. We finally have a wartime consigliere. Unleash him and let the bodies hit the floor.' },
      { character: 'CNN Anchor', line: 'Legal experts are calling the appointment of a private fixer within the EEOB unprecedented and possibly criminal.' }
    ],
    ticker: [
      { id: 'loy_o1', source: 'NYT', headline: 'President installs private loyalist counsel in EEOB, outraging DOJ', urgency: 'breaking', requiresResponse: true },
      { id: 'loy_o2', source: 'CNN', headline: 'Legal experts: Shadow DOJ violates federal law and separation of powers', urgency: 'high', requiresResponse: false },
      { id: 'loy_o3', source: 'Fox News', headline: 'Finally, the President brings in someone willing to fight the Deep State bureaucracy', urgency: 'medium', requiresResponse: false },
      { id: 'loy_o4', source: 'Politico', headline: 'Who is the President\'s new fixer? A look at the ruthless attorney tearing up the playbook', urgency: 'low', requiresResponse: false },
      { id: 'loy_o5', source: 'AP', headline: 'Senate Democrats draft legislation to defund President\'s private legal team', urgency: 'high', requiresResponse: false }
    ],
    choices: [
      { id: 'loyalist_out_ignore', label: 'Tell counsel to stonewall Congress completely', risk: 'high', hint: 'Total obstruction. The subpoenas pile up, daring Congress to enforce them.' },
      { id: 'loyalist_out_sue', label: 'File preemptive lawsuits against investigators', risk: 'medium', hint: 'Tie them up in court for years, bleeding their resources dry with endless litigation.' },
      { id: 'loyalist_out_defy', label: 'Defy subpoenas publicly on national TV', risk: 'nuclear', hint: 'A televised, brazen challenge to congressional authority. High risk of immediate impeachment.' }
    ],
    stateUpdates: {
      turn: state.turn + 1,
      date: 'March 18, 2025',
      crisisLevel: 'constitutional',
      legalExposure: Math.min(100, state.legalExposure + 20),
      currentSceneTitle: 'Shadow Counsel',
      currentBriefing: 'Your private fixer is ready to wage war. Choose your battlefield.',
    }
  }),

  // ─── TURN 11 BRANCHES (Resolutions) ────────────────────────────────────

  'loyalist_surv_leak': (state) => ({
    narrative: `The intercepts are surgically leaked to friendly media outlets under the cover of darkness. By dawn, the political landscape is unrecognizable. The Vice President is caught on tape viciously mocking rural voters—your core base. The Attorney General is exposed in humiliating text messages, begging a powerful senator for a lucrative post-administration lobbying job. The narrative flips instantly and violently. They aren't principled patriots standing up to an erratic executive; they are cynical, self-serving careerists who would sell out the country for a corner office. Your political base is energized to a fever pitch, demanding immediate resignations and criminal investigations. You sit back in the Oval Office, sipping coffee and watching the cable news chyrons systematically destroy the careers and reputations of the people who plotted your downfall. It is a flawless political decapitation. But the victory is incredibly fragile. The FBI Director, completely blindsided, has officially launched a massive, sprawling probe into the origins of the leaked communications. The Bureau is actively investigating the source, and they are circling dangerously close to the West Wing. The very tool that saved you might now become the instrument of your own imprisonment. The media is in a frenzy, oscillating between covering the explosive content of the leaks and the terrifying illegality of the surveillance that produced them. You have bought yourself a massive surge of populist support, but you are now strapped to a ticking time bomb. The investigators are knocking on the door, and the loyalists are urging you to double down before the trap snaps shut.`,
    speakerLines: [
      { character: 'Vice President', line: 'You destroyed me. But you destroyed the office and yourself in the process. Good luck governing the ashes.' },
      { character: 'Senior Strategist', line: 'A perfect, beautiful strike. The base loves you. Let them howl about norms while we count the wins.' },
      { character: 'Chief of Staff', line: 'Sir, the FBI director is on line one. He wants to discuss a potential breach of federal wiretap laws. I don\'t think we can ignore him.' },
      { character: 'Senate Majority Leader', line: 'The audio is devastating, but the surveillance is worse. I\'m getting immense pressure to launch a select committee.' },
      { character: 'Attorney General', line: 'My resignation is on your desk. But you should know, I am retaining counsel. I will not go down for your crimes.' }
    ],
    ticker: [
      { id: 'loy_sl1', source: 'Fox News', headline: 'LEAKED AUDIO: VP mocks rural voters, AG begs for corporate jobs in stunning betrayal', urgency: 'breaking', requiresResponse: false },
      { id: 'loy_sl2', source: 'CNN', headline: 'Outrage as alleged illegal surveillance targets Cabinet; Who ordered the wiretaps?', urgency: 'high', requiresResponse: true },
      { id: 'loy_sl3', source: 'AP', headline: 'FBI launches massive criminal probe into origins of leaked White House communications', urgency: 'breaking', requiresResponse: false },
      { id: 'loy_sl4', source: 'NYT', headline: 'The Watergate of the 21st Century? Legal experts warn President faces severe peril', urgency: 'high', requiresResponse: false },
      { id: 'loy_sl5', source: 'Truth Social', headline: 'FINALLY EXPOSING THE SWAMP! THE TRAITORS ARE GOING DOWN!', urgency: 'medium', requiresResponse: false }
    ],
    choices: [
      { id: 'r_triumph', label: 'Declare absolute victory and purge the remaining disloyal', risk: 'nuclear', hint: 'Push your executive power to the absolute limit. Fire the FBI Director.' },
      { id: 'r_survive', label: 'Use the distraction to negotiate a quiet survival', risk: 'low', hint: 'The pragmatic path to survival. Throw lower-level staffers under the bus to appease the FBI.' },
      { id: 'r_impeach', label: 'Dare the FBI to investigate you directly', risk: 'high', hint: 'A massive public fight to the bitter end, rallying your base against law enforcement.' }
    ],
    stateUpdates: { turn: state.turn + 1, date: 'March 25, 2025', crisisLevel: 'critical', approvalRating: Math.min(100, state.approvalRating + 5), legalExposure: Math.min(100, state.legalExposure + 15), currentSceneTitle: 'The Fallout', currentBriefing: 'The trap has sprung, but you are caught in the blast radius.' }
  }),

  'loyalist_surv_blackmail': (state) => ({
    narrative: `You invite the Vice President into the Oval Office, offering her a seat with a predatory smile. Without a word, you slide the transcript across the polished surface of the Resolute Desk. Her face drains of color, transitioning from polite confidence to sheer, unadulterated terror. The recording—capturing her explicitly promising mega-donors she would lead the charge to invoke the 25th Amendment—is absolutely damning. "You work for me now," you tell her softly, the implicit threat echoing loudly in the quiet room. She nods slowly, swallowing hard, her political ambitions instantly reduced to ash. You have successfully neutralized your biggest, most dangerous rival, transforming her into an obedient, terrified puppet. But ruling by raw fear exacts a heavy, unseen toll. The atmosphere in the White House becomes suffocatingly toxic. Every interaction is coldly calculated, every smile forced, every conversation meticulously measured for treason. The Cabinet now obeys you, not out of respect or shared vision, but out of a desperate desire for self-preservation. You have secured your power, consolidating the executive branch with an iron grip, but you are now entirely, terrifyingly alone. There is no one left to trust, no one to offer honest counsel, only sycophants and hostages. The media senses the unnatural shift in the Vice President's demeanor, running speculative pieces about internal power struggles, while foreign adversaries watch the administration's bizarre dynamic with predatory interest. You have won the battle for the West Wing, but the throne you sit upon has never felt more isolated or perilous.`,
    speakerLines: [
      { character: 'Vice President', line: 'I... I understand, Mr. President. I will support your agenda fully. You have my absolute, unwavering loyalty.' },
      { character: 'Chief of Staff', line: 'She looks completely terrified. What did you say to her? On second thought, please don\'t tell me. Ignorance is survival.' },
      { character: 'Netanyahu', line: 'Your house seems... tense, my friend. We need absolute stability for the upcoming talks in the region. Ensure your coalition holds.' },
      { character: 'Senior Strategist', line: 'You broke her. Good. Now make her go on Sunday morning shows and defend our most controversial policies.' },
      { character: 'NYT Reporter', line: 'Mr. President, the Vice President has canceled her upcoming independent events. Is she being sidelined by the West Wing?' }
    ],
    ticker: [
      { id: 'loy_sb1', source: 'NYT', headline: 'VP abruptly cancels scheduled donor retreat, reaffirms total loyalty to President', urgency: 'medium', requiresResponse: false },
      { id: 'loy_sb2', source: 'AP', headline: 'Speculation swirls over sudden, dramatic shift in VP\'s public tone', urgency: 'low', requiresResponse: false },
      { id: 'loy_sb3', source: 'Truth Social', headline: 'THE VP FINALLY BENDS THE KNEE! UNITY IN THE WHITE HOUSE!', urgency: 'medium', requiresResponse: false },
      { id: 'loy_sb4', source: 'CNN', headline: 'Insiders report a "chilling" new atmosphere of enforced compliance in the West Wing', urgency: 'high', requiresResponse: false },
      { id: 'loy_sb5', source: 'Politico', headline: 'Is the Vice President being held political hostage? Donors express profound confusion', urgency: 'medium', requiresResponse: false }
    ],
    choices: [
      { id: 'r_triumph', label: 'Leverage the VP to ram through your extreme agenda', risk: 'nuclear', hint: 'Maximal power, maximal risk. Force her to be the public face of your most unpopular executive orders.' },
      { id: 'r_survive', label: 'Keep her quiet and finish the term peacefully', risk: 'low', hint: 'Stability at last. You own her, but using her too publicly might draw unwanted scrutiny.' },
      { id: 'lev_resignation', label: 'Force her to resign in disgrace', risk: 'high', hint: 'Show absolutely no mercy. Eliminate her from the board entirely, but risk alienating her loyalists.' }
    ],
    stateUpdates: { turn: state.turn + 1, date: 'March 25, 2025', crisisLevel: 'elevated', approvalRating: state.approvalRating, legalExposure: Math.min(100, state.legalExposure + 10), currentSceneTitle: 'The Puppet', currentBriefing: 'You have secured the VP\'s loyalty through fear.' }
  }),

  'loyalist_surv_arrest': (state) => ({
    narrative: `You cross the Rubicon, shattering the last remaining norms of the American democratic experiment. You order the fiercely loyal factions you cultivated within the DOJ to prepare immediate arrest warrants for treason, based entirely on the illegal surveillance intercepts. The Attorney General, realizing the sheer madness of the directive, resigns in protest on live television, his voice trembling as he warns the nation of a descending tyranny. Minutes later, heavily armed federal marshals arrive at the Vice President's residence. The chaotic, surreal images broadcast around the world are utterly unprecedented: an American president arresting his own administration in a sweeping, authoritarian purge. The military brass convene an emergency meeting at the Pentagon, issuing carefully worded statements about their sworn oath to the Constitution, conspicuously omitting any pledge of loyalty to you. Global markets crash violently, losing trillions in value in a matter of hours as investors panic over the collapse of the US political system. You have asserted absolute, unquestioned authority, forcibly removing the traitors from your house, but you may have just fundamentally destroyed the republic in the process. The streets are erupting in spontaneous protests; the Senate is convening an emergency session to draft immediate articles of impeachment. You stand at the window of the Oval Office, watching the chaos unfold. You are now a dictator in all but name, trapped in a besieged fortress. The next move will determine whether you consolidate this unprecedented power or are dragged out of the White House in handcuffs.`,
    speakerLines: [
      { character: 'Attorney General', line: 'I am resigning immediately. What you are doing is a literal coup. May God have mercy on the United States of America.' },
      { character: 'Senior Strategist', line: 'It\'s done. The weak are gone. There is no going back now. We hold the line against the deep state.' },
      { character: 'Senate Majority Leader', line: 'Mr. President, the Senate is convening an emergency session right now. We are drawing up articles of impeachment tonight. You have lost your mind.' },
      { character: 'Chief of Staff', line: 'Sir, the Chairman of the Joint Chiefs is on the line. He says the military will not intervene in domestic political disputes. We are entirely alone.' },
      { character: 'CNN Anchor', line: 'We are witnessing history, and perhaps the end of the American democratic experiment, as the President arrests his own Cabinet.' }
    ],
    ticker: [
      { id: 'loy_sa1', source: 'CNN', headline: 'CONSTITUTIONAL CRISIS: Warrants issued for Cabinet members; VP detained', urgency: 'breaking', requiresResponse: true },
      { id: 'loy_sa2', source: 'Reuters', headline: 'Global markets plummet amid unprecedented US political chaos and fears of civil war', urgency: 'breaking', requiresResponse: false },
      { id: 'loy_sa3', source: 'Fox News', headline: 'President roots out deep state coup in dramatic fashion; Supporters rally', urgency: 'high', requiresResponse: false },
      { id: 'loy_sa4', source: 'AP', headline: 'Military leadership remains silent as political purge engulfs Washington', urgency: 'breaking', requiresResponse: false },
      { id: 'loy_sa5', source: 'NYT', headline: 'Democracy falls: The darkest day in modern American history unfolds', urgency: 'breaking', requiresResponse: false }
    ],
    choices: [
      { id: 'r_triumph', label: 'Declare martial law to restore order', risk: 'nuclear', hint: 'The final step into absolute autocracy. Use the military to suppress the massive protests.' },
      { id: 'r_impeach', label: 'Dare the Senate to impeach you while you hold the evidence', risk: 'high', hint: 'A brutal constitutional showdown. Release the wiretaps to justify the arrests.' },
      { id: 'lev_resignation', label: 'Offer to resign in exchange for immunity', risk: 'low', hint: 'The walls are closing in rapidly. Secure your freedom before the military steps in.' }
    ],
    stateUpdates: { turn: state.turn + 1, date: 'March 25, 2025', crisisLevel: 'constitutional', approvalRating: Math.max(0, state.approvalRating - 15), legalExposure: 100, currentSceneTitle: 'The Rubicon', currentBriefing: 'You have shattered the norms of the presidency.' }
  }),

  'loyalist_conf_fire': (state) => ({
    narrative: `You ruthlessly fire the Attorney General, the Secretary of Defense, and the FBI Director in one brutal, terrifyingly efficient afternoon. The breathless comparisons to the "Saturday Night Massacre" are immediate and overwhelming across all networks. The White House is rapidly hollowed out, its massive bureaucratic machinery now staffed only by fiercely loyal, dangerously inexperienced junior aides suddenly thrust into positions of immense, unchecked power. The Senate is in absolute uproar, with leadership from both parties threatening to block any and all replacements. You are now effectively governing by sheer decree, isolated and insulated in the Oval Office. It is incredibly lonely, the hallways echoing with the absence of dissenting voices, but for the first time in your presidency, you feel completely, thrillingly unconstrained. The guardrails are gone. The establishment is screaming into the void, completely powerless to stop your pen. You draft sweeping executive orders without any legal review, pushing the limits of your authority past the breaking point. The press corps is in a perpetual state of hyperventilation, struggling to keep up with the sheer volume of departures and unilateral directives. Your inner circle is now an echo chamber of ideological extremists urging you to dismantle the administrative state entirely. But the massive vacancies are causing critical government functions to stall, and foreign adversaries are probing the confusion. You have cleared the board of all obstacles, but now you must actually run a superpower with a skeletal crew of zealots.`,
    speakerLines: [
      { character: 'Chief of Staff', line: 'I\'m the last one left. And frankly, sir, I\'m updating my resume as we speak. This is entirely unsustainable.' },
      { character: 'Senior Strategist', line: 'The dead wood is cleared. Now we can finally do what we came here to do without the bureaucrats slowing us down.' },
      { character: 'NYT Reporter', line: 'Is it true the President is drafting executive orders without any legal review from the White House Counsel?' },
      { character: 'Senate Majority Leader', line: 'We will not confirm any of your radical appointments. The Senate is closed for business until you restore sanity.' },
      { character: 'Vice President', line: 'You are flying blind, Mr. President. You\'ve surrounded yourself with yes-men who are too terrified to tell you you\'re crashing.' }
    ],
    ticker: [
      { id: 'loy_cf1', source: 'AP', headline: 'President orchestrates massive purge of top officials in "Sunday Night Massacre"', urgency: 'breaking', requiresResponse: true },
      { id: 'loy_cf2', source: 'CNN', headline: 'Who is actually running the government? Critical vacancies pile up rapidly', urgency: 'high', requiresResponse: false },
      { id: 'loy_cf3', source: 'Truth Social', headline: 'THE SWAMP IS FINALLY DRAINED. WE ARE SO BACK. TRUST THE PLAN!', urgency: 'medium', requiresResponse: false },
      { id: 'loy_cf4', source: 'Reuters', headline: 'Foreign diplomats express alarm over sudden instability in US leadership', urgency: 'high', requiresResponse: false },
      { id: 'loy_cf5', source: 'Politico', headline: 'Junior aides elevated to senior roles as experienced staff flee the West Wing', urgency: 'medium', requiresResponse: false }
    ],
    choices: [
      { id: 'r_triumph', label: 'Appoint extreme loyalists via recess appointments', risk: 'nuclear', hint: 'Bypass the furious Senate entirely. A massive provocation that invites Supreme Court intervention.' },
      { id: 'r_survive', label: 'Nominate moderate replacements to calm the markets', risk: 'low', hint: 'A tactical retreat to survive and restore basic functional confidence in the government.' },
      { id: 'r_impeach', label: 'Refuse to appoint replacements, centralize all power', risk: 'high', hint: 'Govern entirely from the Oval Office by decree, permanently crippling the executive agencies.' }
    ],
    stateUpdates: { turn: state.turn + 1, date: 'March 25, 2025', crisisLevel: 'critical', approvalRating: Math.max(0, state.approvalRating - 5), legalExposure: Math.min(100, state.legalExposure + 10), currentSceneTitle: 'The Purge', currentBriefing: 'You have cleared out the disloyal, but left yourself isolated.' }
  }),

  'loyalist_conf_pardon': (state) => ({
    narrative: `You offer a devil's bargain that makes Machiavelli look like a rank amateur: absolute, unquestioning loyalty in exchange for preemptive, blanket pardons for any and all actions taken during the administration. The Attorney General hesitates, his legal mind warring with his survival instinct, then slowly, deliberately nods. The immense relief in the room is palpable, but it's the sinister, corrosive relief of cornered criminals successfully agreeing on a foolproof cover story. You have bound them to you not with inspiring vision, but through shared, inescapable culpability. The press immediately senses a dramatic, inexplicable shift; the daily torrent of leaks dries up instantly, replaced by a terrifyingly unified, impenetrable wall of silence. But the cost of this unity is your historical legacy—you have officially and irrevocably transformed the American presidency into a legally insulated crime syndicate. The Cabinet members, now fully protected from future prosecution, begin acting with terrifying impunity, aggressively expanding their departmental authorities. Congress is deeply suspicious, launching investigations into the sudden, eerie compliance of your formerly combative staff. The morality of the office has been entirely pawned for temporary political survival. You sit at the head of the table, a king surrounded by accomplices. They will follow your orders, no matter how dark or legally dubious, because their freedom is now inextricably linked to your continued power. The system is broken, but it works entirely for you, turning the machinery of state into a heavily shielded cartel.`,
    speakerLines: [
      { character: 'Attorney General', line: 'If we are doing this, we need to make absolutely sure the paperwork is airtight. No loopholes for the next administration to exploit.' },
      { character: 'Chief of Staff', line: 'We just crossed a line we can never uncross. May God forgive us for what we\'re about to do.' },
      { character: 'Vice President', line: 'We survive together, Mr. President. That\'s the deal. But understand, you own all of our actions now.' },
      { character: 'Senior Strategist', line: 'They are locked in. Now we can finally wield power without the constant fear of grand juries.' },
      { character: 'CNN Anchor', line: 'The sudden, absolute silence from the White House is frankly more terrifying than the leaks were.' }
    ],
    ticker: [
      { id: 'loy_cp1', source: 'NYT', headline: 'Sudden, eerie silence from White House leakers puzzles veteran press corps', urgency: 'medium', requiresResponse: false },
      { id: 'loy_cp2', source: 'CNN', headline: 'Speculation grows over secret "pardon agreements" within the Cabinet', urgency: 'medium', requiresResponse: false },
      { id: 'loy_cp3', source: 'Fox News', headline: 'President finally achieves true unity in the West Wing; Leakers defeated', urgency: 'low', requiresResponse: false },
      { id: 'loy_cp4', source: 'AP', headline: 'Legal scholars debate the constitutionality of preemptive blanket pardons', urgency: 'high', requiresResponse: false },
      { id: 'loy_cp5', source: 'Politico', headline: 'The Syndicate: How the President turned the Cabinet into untouchable loyalists', urgency: 'medium', requiresResponse: false }
    ],
    choices: [
      { id: 'r_survive', label: 'Use the unified front to quietly finish your term', risk: 'low', hint: 'Lay low, avoid major scandals, and survive the remainder of your term in peace.' },
      { id: 'r_triumph', label: 'Launch bold, legally dubious executive actions', risk: 'nuclear', hint: 'Now that they are protected from prosecution, use them as willing accomplices to force extreme policies.' },
      { id: 'r_impeach', label: 'Pardon yourself on live television', risk: 'high', hint: 'The ultimate, unprecedented test of presidential power. Will ignite massive legal and political fury.' }
    ],
    stateUpdates: { turn: state.turn + 1, date: 'March 25, 2025', crisisLevel: 'elevated', approvalRating: Math.max(0, state.approvalRating - 2), legalExposure: Math.max(0, state.legalExposure - 10), currentSceneTitle: 'The Syndicate', currentBriefing: 'You have bound your Cabinet through shared guilt.' }
  }),

  'loyalist_conf_loyalty': (state) => ({
    narrative: `You hand out freshly printed, explicitly worded loyalty oaths, demanding immediate signatures from the highest-ranking officials in the land. It is a scene ripped straight out of a collapsing banana republic. The tension is unbearable. Two Cabinet secretaries refuse, throwing the documents on your desk and resigning on the spot, storming out of the Oval Office in a righteous fury. The rest, however, sign the oaths. Their hands are shaking with a potent mix of profound fear and deep humiliation, selling their honor to keep their power. Almost inevitably, a leaked, high-resolution image of a signed oath hits social media within the hour. The public and political backlash is apocalyptic in scale. Constitutional scholars debate frantically on cable news whether you are simply an erratic narcissist or a calculating authoritarian actively, intentionally destroying the democratic foundations of the Republic. The military quietly distances itself, and international allies express "deep concern" through diplomatic channels. You have drawn a hard, visible line in the sand, but you have alienated the moderate center entirely. The loyalists who signed are now completely dependent on you, having destroyed their own reputations in the process. You hold the signed papers in your hand—tangible proof of their submission. But ruling a democracy with tools designed for autocrats is a dangerously unstable proposition. You have forced the government to bend the knee, but the resulting outrage threatens to consume your administration entirely.`,
    speakerLines: [
      { character: 'Chief of Staff', line: 'I\'ll sign it, sir. But I won\'t pretend this is normal. History will judge us extremely harshly for this moment.' },
      { character: 'Senior Strategist', line: 'Let the weak leave. We only want warriors in this room who are willing to bleed for the agenda.' },
      { character: 'Senate Majority Leader', line: 'Mr. President, a loyalty oath to you personally? Over the Constitution? Have you completely lost your mind?' },
      { character: 'Attorney General', line: 'I cannot sign this. It violates everything I stand for. Consider my resignation immediate and irrevocable.' },
      { character: 'Vice President', line: 'You are burning down the institution to save yourself. But fine, hand me the pen.' }
    ],
    ticker: [
      { id: 'loy_cl1', source: 'AP', headline: 'LEAKED: White House demands written, personal loyalty oaths from Cabinet', urgency: 'breaking', requiresResponse: true },
      { id: 'loy_cl2', source: 'CNN', headline: 'Two Cabinet members resign immediately over "authoritarian" loyalty tests', urgency: 'breaking', requiresResponse: false },
      { id: 'loy_cl3', source: 'NYT', headline: 'Democracy in crisis: Scholars sound the alarm over President\'s autocratic demands', urgency: 'high', requiresResponse: false },
      { id: 'loy_cl4', source: 'Reuters', headline: 'International community expresses shock as US President mirrors dictatorial tactics', urgency: 'medium', requiresResponse: false },
      { id: 'loy_cl5', source: 'Fox News', headline: 'President ensures a unified team ready to tackle the nation\'s biggest problems', urgency: 'low', requiresResponse: false }
    ],
    choices: [
      { id: 'r_impeach', label: 'Double down and demand oaths from military leadership', risk: 'nuclear', hint: 'Push the military directly into the political sphere. A historically disastrous move that courts a mutiny.' },
      { id: 'r_triumph', label: 'Replace the resignations with hardcore loyalists', risk: 'high', hint: 'Solidify your absolute grip on the executive branch by promoting sycophants who will never question you.' },
      { id: 'lev_resignation', label: 'Apologize and rescind the oaths to avoid impeachment', risk: 'low', hint: 'A profoundly humiliating public retreat to save your presidency from immediate collapse.' }
    ],
    stateUpdates: { turn: state.turn + 1, date: 'March 25, 2025', crisisLevel: 'constitutional', approvalRating: Math.max(0, state.approvalRating - 10), legalExposure: Math.min(100, state.legalExposure + 15), currentSceneTitle: 'The Oath', currentBriefing: 'You demanded absolute loyalty, but sparked a firestorm.' }
  }),

  'loyalist_out_ignore': (state) => ({
    narrative: `Under your explicit orders, your private, shadow counsel stonewalls absolutely everything. Congressional subpoenas are flagrantly ignored; massive document requests are literally shredded; committee hearings are met with empty chairs. The Department of Justice, usually the arbiter of these disputes, is completely sidelined and neutered. Enraged and desperate, Congress takes the unprecedented step of holding your counsel in inherent contempt, dispatching the Sergeant at Arms to physically arrest him. It's a terrifying constitutional standoff not seen in over a century. The White House gates are heavily padlocked; Secret Service agents stand at the perimeter, eyeing the approaching Capitol Police with grim, wavering resolve. You are successfully protecting your darkest secrets, but you have effectively paralyzed the entire federal government in the process. The standoff is broadcast live on every network, a slow-motion car crash of American democracy. The legislative branch and the executive branch are essentially at war, with the judiciary completely unable to intervene in the physical standoff. Advisors are screaming at you to de-escalate, warning that an armed confrontation between federal agencies is imminent. But your hardline base is absolutely euphoric, praising your refusal to bow to the "deep state." You have chosen to burn the house down rather than let them inspect the basement. The next move will either break the siege or spark a modern civil war right on Pennsylvania Avenue.`,
    speakerLines: [
      { character: 'Attorney General', line: 'You are forcing a direct physical confrontation between armed branches of government. Stop this madness right now.' },
      { character: 'Senior Strategist', line: 'Hold the line. Do not flinch. If Congress backs down here, the presidency is imperial forever.' },
      { character: 'Senate Majority Leader', line: 'I can\'t protect you anymore. We are voting on contempt charges, and the Sergeant at Arms is en route.' },
      { character: 'Chief of Staff', line: 'Sir, Secret Service is asking for rules of engagement if Capitol Police attempt to breach the EEOB. What do I tell them?' },
      { character: 'CNN Anchor', line: 'We have live footage of Capitol Police approaching the White House gates. The tension is palpable.' }
    ],
    ticker: [
      { id: 'loy_oi1', source: 'CNN', headline: 'STANDOFF: Congress moves to physically arrest White House counsel', urgency: 'breaking', requiresResponse: true },
      { id: 'loy_oi2', source: 'Fox News', headline: 'President holds firm against unconstitutional, partisan witch hunt', urgency: 'medium', requiresResponse: false },
      { id: 'loy_oi3', source: 'Reuters', headline: 'Government grinds to an absolute halt amid unprecedented constitutional crisis', urgency: 'high', requiresResponse: false },
      { id: 'loy_oi4', source: 'AP', headline: 'Secret Service and Capitol Police face off at White House gates', urgency: 'breaking', requiresResponse: false },
      { id: 'loy_oi5', source: 'NYT', headline: 'The brink of civil conflict: How the shadow counsel paralyzed Washington', urgency: 'high', requiresResponse: false }
    ],
    choices: [
      { id: 'r_impeach', label: 'Order the Secret Service to deny entry to the Sergeant at Arms', risk: 'nuclear', hint: 'A violent, physical confrontation between branches of government. The ultimate red line.' },
      { id: 'r_triumph', label: 'Use the standoff to declare a national emergency', risk: 'high', hint: 'Seize emergency powers to bypass Congress entirely and rule by executive decree.' },
      { id: 'r_survive', label: 'Allow the arrest to defuse the immediate crisis', risk: 'low', hint: 'Sacrifice your private counsel to buy time and cool the rapidly boiling political temperature.' }
    ],
    stateUpdates: { turn: state.turn + 1, date: 'March 25, 2025', crisisLevel: 'constitutional', approvalRating: Math.max(0, state.approvalRating - 8), legalExposure: Math.min(100, state.legalExposure + 20), currentSceneTitle: 'The Siege', currentBriefing: 'A constitutional standoff has escalated into a physical confrontation.' }
  }),

  'loyalist_out_sue': (state) => ({
    narrative: `Your outside counsel unleashes a staggering, relentless barrage of lawsuits against the investigating committees, tying up every single subpoena, document request, and witness summons in the federal courts for years. It is a brilliant, entirely cynical, and breathtakingly expensive abuse of the American legal system. The DOJ is completely bypassed, Congress is helplessly bogged down in endless appellate hearings and procedural motions, and you are left completely free to govern unbothered by oversight. It’s dirty, it relies on exploiting every loophole in the judiciary, but it works flawlessly. The clock is your greatest ally now, and you are bleeding it dry. You have effectively run out the timer on accountability, ensuring that any final Supreme Court ruling will happen long after your term ends. The opposition is exhausted, outspent, and legally paralyzed. Your strategist celebrates the victory, pushing you to aggressively exploit this newfound freedom. The press decries the tactic as "lawfare" and a subversion of justice, but the public quickly grows bored with the dense, incomprehensible legal maneuvering. You have successfully built an impenetrable legal fortress around the Oval Office. However, the precedents you are setting will forever cripple congressional oversight, permanently altering the balance of power. You have won the battle of survival, but the question remains: what will you do with the unchecked power you have so ruthlessly secured?`,
    speakerLines: [
      { character: 'Chief of Staff', line: 'It\'s actually working. The media is totally bored with the process stories. We are finally changing the narrative.' },
      { character: 'Attorney General', line: 'You\'ve weaponized the courts to entirely avoid oversight. It\'s effective for now, but it sets a terrible, dangerous precedent.' },
      { character: 'Vice President', line: 'Can we finally focus on the infrastructure bill now that the legal vultures are trapped in court?' },
      { character: 'Senior Strategist', line: 'We broke their will to fight. They are drowning in paperwork. Let\'s push the new executive orders today.' },
      { character: 'NYT Reporter', line: 'Legal analysts argue the White House is abusing the judicial system to run out the clock on accountability.' }
    ],
    ticker: [
      { id: 'loy_os1', source: 'NYT', headline: 'White House massive legal blitz successfully stalls congressional probes', urgency: 'medium', requiresResponse: false },
      { id: 'loy_os2', source: 'AP', headline: 'Federal judge expresses extreme frustration over continuous White House appeals', urgency: 'low', requiresResponse: false },
      { id: 'loy_os3', source: 'Fox News', headline: 'President successfully navigates legal labyrinth; Congress left fuming', urgency: 'low', requiresResponse: false },
      { id: 'loy_os4', source: 'CNN', headline: 'Is "Lawfare" the new normal? How the President paralyzed investigations', urgency: 'medium', requiresResponse: false },
      { id: 'loy_os5', source: 'Politico', headline: 'Exhausted committee chairs admit probes likely delayed until next administration', urgency: 'medium', requiresResponse: false }
    ],
    choices: [
      { id: 'r_survive', label: 'Quietly run out the clock and finish the term', risk: 'low', hint: 'You survived the worst of it. Now quietly govern and secure your legacy without making waves.' },
      { id: 'r_triumph', label: 'Use the legal victory to push extreme policy', risk: 'high', hint: 'Capitalize on the immense momentum to enact radical changes while Congress is paralyzed.' },
      { id: 'r_impeach', label: 'Defy the Supreme Court when they finally rule against you', risk: 'nuclear', hint: 'The ultimate constitutional defiance. Jacksonian arrogance that invites immediate catastrophe.' }
    ],
    stateUpdates: { turn: state.turn + 1, date: 'March 25, 2025', crisisLevel: 'elevated', approvalRating: Math.min(100, state.approvalRating + 2), legalExposure: Math.max(0, state.legalExposure - 5), currentSceneTitle: 'Lawfare', currentBriefing: 'You have weaponized the courts to protect your presidency.' }
  }),

  'loyalist_out_defy': (state) => ({
    narrative: `You take to the prime-time airwaves for an unscheduled, terrifying national address. Your outside counsel stands ominously behind you as you stare directly into the camera. With deliberate, theatrical precision, you tear up a congressional subpoena on live television, loudly declaring the entire investigation a treasonous, illegal coup orchestrated by the deep state. The imagery is explosive, instantly iconic, and deeply dangerous. Half the country erupts in euphoric cheers, celebrating your ultimate defiance of a corrupt system; the other half demands your immediate, forcible removal from office. You have intentionally polarized the nation to the absolute breaking point. The Attorney General, watching from home, officially faxes in his resignation. You have deliberately chosen the path of maximum, unmitigated conflict, betting your entire legacy that your sheer force of will and the rage of your political base can overcome the constitutional mechanisms of American democracy. The Capitol is placed on high alert. Governors are deploying the National Guard to protect federal buildings in major cities. You have lit a match in a powder keg, relying on chaos as a ladder. The Senate Majority Leader explicitly states that articles of impeachment are not just being drafted—they are being rushed to the floor. You have forced the ultimate showdown. There are no more legal maneuvers, no more political spin. It is a raw, terrifying test of strength between the President and the Republic itself.`,
    speakerLines: [
      { character: 'Senior Strategist', line: 'Historic. Absolutely historic. You just showed them what real power looks like. The base will follow you into the fire.' },
      { character: 'Chief of Staff', line: 'I... I don\'t know how to spin this. You just declared open war on the legislative branch on national television.' },
      { character: 'Senate Majority Leader', line: 'I am drawing up articles of impeachment right now. You gave me absolutely no choice. May God help us.' },
      { character: 'Vice President', line: 'I cannot defend this. I won\'t. You have pushed the country to the brink of civil war.' },
      { character: 'CNN Anchor', line: 'The President has just torn up a legal subpoena on live television. The implications for the rule of law are staggering.' }
    ],
    ticker: [
      { id: 'loy_od1', source: 'CNN', headline: 'PRESIDENT TEARS UP SUBPOENA ON LIVE TV IN DEFIANT ADDRESS', urgency: 'breaking', requiresResponse: true },
      { id: 'loy_od2', source: 'Fox News', headline: 'A historic, brave stand against the corrupt Deep State machinery', urgency: 'breaking', requiresResponse: false },
      { id: 'loy_od3', source: 'NYT', headline: 'Articles of impeachment rapidly drafted as constitutional crisis peaks', urgency: 'breaking', requiresResponse: true },
      { id: 'loy_od4', source: 'AP', headline: 'National Guard deployed in several major cities amid escalating protests', urgency: 'high', requiresResponse: false },
      { id: 'loy_od5', source: 'Reuters', headline: 'Allies watch in horror as American democratic norms are shredded publicly', urgency: 'high', requiresResponse: false }
    ],
    choices: [
      { id: 'r_triumph', label: 'Rally your supporters to march on the Capitol', risk: 'nuclear', hint: 'Unleash the furious mob to physically protect your presidency. A point of absolutely no return.' },
      { id: 'r_impeach', label: 'Fight the impeachment aggressively in the Senate', risk: 'high', hint: 'A brutal, drawn-out political trial that will drag the entire country through the mud.' },
      { id: 'lev_resignation', label: 'Resign dramatically to avoid the humiliation of removal', risk: 'low', hint: 'A strategic retreat. Claim you are stepping down to save the country from partisan division.' }
    ],
    stateUpdates: { turn: state.turn + 1, date: 'March 25, 2025', crisisLevel: 'constitutional', approvalRating: Math.max(0, state.approvalRating - 5), legalExposure: 100, currentSceneTitle: 'Open Defiance', currentBriefing: 'You have chosen open war with Congress.' }
  })
};
