import { GameState, Choice, NewsItem } from '@/types/game';
import { NarrativeResponse } from './narrative-engine';

export const scotusBranches: Record<string, (state: GameState) => NarrativeResponse> = {
  scotus_start: (state) => ({
    narrative: `The Chief Justice of the United States passed away in his sleep at 3:14 AM. By 4:00 AM, the vultures were circling the West Wing. Rain is lashing against the bulletproof glass of the Oval Office, framing a bleak and chaotic dawn. The West Wing is a ghost town of empty coffee cups, frantic staffers staring at flashing TV screens, and the distinct, coppery scent of raw political panic. The ideological balance of the Court has hung by a thread for a decade, and now, merely months before an election, you hold the constitutional power to tip it irreversibly. The stakes could not be more astronomical; this isn't just a judicial appointment, it's a generational shift in American jurisprudence. 

The Senate Majority Leader has already signaled, via a furious 4:15 AM phone call to your Chief of Staff, that he will block anyone who isn't a certified Federalist Society originalist, threatening to shut down the government if you try to force a vote. Meanwhile, your own base is screaming for a progressive firebrand to avenge years of conservative judicial dominance. The Attorney General sits in the corner of the room, scrolling through rapid-fire memos from white-shoe law firms and staring at her tablet with exhausted, sunken eyes. 

"We have a painfully short window before the narrative sets in stone," she says, not bothering to look up from the screen. "You can nominate the partisan warrior they want and prepare for a bloodbath, a moderate to call their bluff and pray they flinch, or we can use the emergency recess clause—which would circumvent the Senate entirely but spark a constitutional crisis by lunch." 

The Vice President is pacing the perimeter of the room, already doing the electoral math in crucial swing states and muttering about fundraising numbers. Every single path forward means going to war. The only question left is who you want to fight, and how much collateral damage you are willing to accept before the sun even comes up.`,
    speakerLines: [
      { character: 'Chief of Staff', line: "The Senate is going to stonewall us if we don't give them a name by nightfall. The base is organizing protests as we speak." },
      { character: 'Attorney General', line: "There's a procedural loophole for a recess appointment, but I won't defend it if it goes to the appellate level. It's too dirty." },
      { character: 'Senior Strategist', line: "Burn the boats. Pick the most radical progressive on the bench and dare the Senate to vote them down on live television." },
      { character: 'Vice President', line: "If we lose the moderates over this, the election is over before November. We need a steady hand." },
      { character: 'Senate Majority Leader', line: "Send me a radical, and I'll make sure the hearings humiliate your administration. Don't test me." }
    ],
    ticker: [
      { source: 'AP', headline: 'CHIEF JUSTICE DEAD AT 82; VACANCY UPENDS ELECTION CYCLE AND SHOCKS NATION' },
      { source: 'Fox News', headline: 'RADICAL LEFT PREPARES TO HIJACK THE SUPREME COURT; CONSERVATIVES MOBILIZE' },
      { source: 'NYT', headline: 'A Presidency-Defining Choice Awaits in the Wake of an Unexpected Court Vacancy' },
      { source: 'Reuters', headline: 'Markets open significantly lower amid fears of a protracted constitutional battle' },
      { source: 'CNN', headline: 'PROTESTERS GATHER OUTSIDE SCOTUS DEMANDING IMMEDIATE REPLACEMENT VOTE' }
    ],
    choices: [
      { id: 'scotus_radical_nominee', text: 'Nominate a loyalist progressive firebrand to rally the base.', risk: 'high' },
      { id: 'scotus_moderate_nominee', text: 'Nominate a consensus moderate to corner the Senate.', risk: 'low' },
      { id: 'scotus_recess_appointment', text: 'Ram through a recess appointment using executive powers.', risk: 'nuclear' }
    ],
    stateUpdates: {
      turn: 15,
      date: 'September 12, 2028',
      approvalRating: state.approvalRating ? state.approvalRating - 1 : 45,
      crisisLevel: 'elevated'
    }
  }),

  // TURN 16 BRANCHES
  scotus_radical_nominee: (state) => ({
    narrative: `You named Judge Elena Rostova, a progressive icon who wrote the dissenting opinion on the controversial tech-antitrust ruling. The Rose Garden announcement felt more like a raucous campaign rally than a solemn constitutional duty, complete with roaring applause and tears from activist leaders who finally felt seen by your administration. But the backlash was instantaneous and brutally effective. The Senate Majority Leader went on morning television, his face tight with controlled fury, and declared the nomination "dead on arrival," refusing to even hold hearings in the Judiciary Committee, effectively declaring a total legislative blockade.

Your Senior Strategist is ecstatic, aggressively tapping the glass of his tablet to show you overnight polling that has your base more fired up than they've been in years. The grassroots fundraising numbers are astronomical, crashing the donation servers twice in the past hour. But the Chief of Staff drops a massive, heavily redacted folder on the Resolute Desk with a thud that echoes in the quiet office. Opposition research. It turns out Rostova has a history of deeply questionable academic publications from her college days—radical essays on dismantling corporate structures and aggressive wealth redistribution that the right-wing ecosystem is currently blowing out of proportion and blasting across every cable network. The narrative is violently shifting from "historic, trailblazing nominee" to "dangerous, unvetted radical."

The Vice President is fielding panicked calls from purple-state governors and vulnerable swing-district representatives who are absolutely terrified of being tied to Rostova's collegiate marxist theories. You have to decide how hard you're willing to fight for her, or if she was always meant to be a sacrificial lamb to appease the progressive base before pivoting to a safer, more palatable choice. The window to salvage the narrative is rapidly closing, and the opposition is spending millions of dollars an hour to permanently destroy her reputation and your credibility.`,
    speakerLines: [
      { character: 'Senate Majority Leader', line: "I told you to send me a judge, not an activist. We will not hold a vote. Period. I don't care what the polls say." },
      { character: 'Vice President', line: "She's polling well with under-30s, but independent suburban voters are getting cold feet after seeing those college essays. We need a pivot." },
      { character: 'Senior Strategist', line: "Do not blink. The second you back down, the base stays home. We destroy the opposition's credibility right now." },
      { character: 'Chief of Staff', line: "The oppo-research is getting worse. Fox is running a segment on her tax returns from a decade ago." },
      { character: 'NYT Reporter', line: "Mr. President, did the White House vet Judge Rostova's controversial university publications before the nomination?" }
    ],
    ticker: [
      { source: 'CNN', headline: 'ROSTOVA NOMINATION SPARKS FIERCE PARTISAN BRAWL IN DEADLOCKED SENATE' },
      { source: 'Truth Social', headline: 'MARXIST JUDGE ROSTOVA MUST BE STOPPED! TOTAL DISASTER FOR AMERICA!' },
      { source: 'Reuters', headline: 'White House allies prepare massive $50M ad buy to support embattled SCOTUS pick' },
      { source: 'AP', headline: 'Protests erupt outside Capitol demanding immediate confirmation hearings' },
      { source: 'Fox News', headline: 'UNEARTHED ESSAYS REVEAL ROSTOVA’S EXTREME RADICAL AGENDA' }
    ],
    choices: [
      { id: 'scotus_radical_double_down', text: 'Double down and launch an aggressive pressure campaign on vulnerable Senators.', risk: 'high' },
      { id: 'scotus_radical_pivot', text: 'Withdraw her nomination citing the toxic environment, pick a safer choice.', risk: 'medium' },
      { id: 'scotus_radical_smear_opponents', text: 'Leak classified intel on the Majority Leader to force his compliance.', risk: 'nuclear' }
    ],
    stateUpdates: {
      turn: 16,
      date: 'September 19, 2028',
      approvalRating: state.approvalRating ? state.approvalRating + 2 : 47,
      crisisLevel: 'elevated'
    }
  }),

  scotus_moderate_nominee: (state) => ({
    narrative: `Judge Thomas Sterling is the very picture of boring, institutional consensus. He’s ruled in favor of corporations and unions alike, offending everyone just enough to be considered perfectly impartial by the legal establishment. By picking him, you sought to corner the Senate, exposing their naked partisanship if they refused to confirm a man they themselves praised extensively during his appellate confirmation three years ago. You played 3D chess, trying to trap the opposition, but the strategy has spectacularly backfired on two entirely separate fronts.

First, the Senate is dragging out the hearings with endless, agonizing procedural delays, requesting fifty years of tax returns, medical records, and college transcripts under the guise of "thorough constitutional vetting." They are filibustering by committee, bleeding the clock. Second, and vastly more dangerously, your progressive base is in open, fiery revolt. "Sterling is a surrender," reads a scathing, 2000-word op-ed in the Times penned by a prominent allied senator who previously endorsed you. Activists have chained themselves to the White House gates in the freezing rain, chanting that you sold out the soul of the party for a hollow procedural victory that you haven't even secured yet.

The Vice President looks absolutely exhausted, slumped on the sofa in the Oval Office and rubbing her temples. The compromise pick has somehow managed to alienate your strongest, most loyal grassroots supporters without winning over a single opposition vote. You’re bleeding political capital by the hour, fundraising has evaporated, and the media smells blood in the water. The perception of weakness is setting in, and in Washington, weakness is terminal. You have backed yourself into a political corner with a nominee nobody actually wants. Your Attorney General warns that if this drags out until the midterms, the ensuing bloodbath will cost you the Senate, the House, and ultimately the Presidency itself. You must find a way to break the gridlock before your administration flatlines.`,
    speakerLines: [
      { character: 'Chief of Staff', line: "The base is furious. Fundraising has completely dried up since we announced Sterling. It's a desert out there." },
      { character: 'Attorney General', line: "Sterling is squeaky clean, but the Senate Judiciary Committee is stalling by requesting his medical records from the 90s." },
      { character: 'NYT Reporter', line: "Mr. President, is the Sterling nomination an admission that your party cannot govern without capitulating to the right?" },
      { character: 'Senior Strategist', line: "We outsmarted ourselves. Nobody wants this guy. We need to throw red meat to the base before they primary us." },
      { character: 'Vice President', line: "We're stuck in the middle of the highway and we're about to get run over by both lanes of traffic." }
    ],
    ticker: [
      { source: 'NYT', headline: 'A Compromise Pick Leaves the Left Feeling Betrayed and the Right Unmoved' },
      { source: 'Fox News', headline: 'GOP SENATORS HOLD THE LINE AGAINST STERLING NOMINATION CHARADE' },
      { source: 'AP', headline: 'Progressive groups threaten to aggressively withhold endorsements over SCOTUS pick' },
      { source: 'Reuters', headline: 'Confirmation hearings stalled as committee requests unprecedented volume of documents' },
      { source: 'CNN', headline: 'POLLS SHOW PLUMMETING ENTHUSIASM AMONG KEY DEMOGRAPHIC VOTERS' }
    ],
    choices: [
      { id: 'scotus_moderate_court_packing_threat', text: 'Threaten to pack the court if they do not confirm Sterling immediately.', risk: 'high' },
      { id: 'scotus_moderate_concession', text: 'Offer policy concessions to the opposition to buy their votes.', risk: 'low' },
      { id: 'scotus_moderate_bribe_base', text: 'Issue sweeping executive orders on progressive priorities to appease the base.', risk: 'nuclear' }
    ],
    stateUpdates: {
      turn: 16,
      date: 'September 19, 2028',
      approvalRating: state.approvalRating ? state.approvalRating - 3 : 42,
      crisisLevel: 'routine'
    }
  }),

  scotus_recess_appointment: (state) => ({
    narrative: `You didn’t wait. The ink on the Chief Justice’s obituary was barely dry before you declared the Senate essentially in recess, utilizing a heavily contested, archaic procedural gimmick to unilaterally install Judge Marcus Vance to the highest bench in the land. The reaction was nothing short of volcanic. Legal scholars across the political spectrum are hyperventilating on cable news, universally calling it an unprecedented executive overreach and the undeniable, horrifying beginning of a constitutional coup. You have bypassed the legislative branch entirely.

The Attorney General submitted her formal resignation at 6:00 AM this morning, refusing to defend the maneuver in federal court and issuing a blistering public statement about the erosion of the rule of law under your watch. Worse, an emergency injunction has just been filed in the 5th Circuit Court of Appeals by the Senate Majority Leader to physically bar Vance from entering the Supreme Court building. The judiciary is now directly at war with the executive.

The Chief of Staff is practically vibrating with stress, fielding furious calls from panicked foreign leaders and terrified domestic allies alike who wonder if the American democratic experiment is fracturing. You’ve bypassed the legislative gridlock entirely, acting with the swiftness of an autocrat, but you may have just broken the republic in the process. Protesters from both sides are violently clashing on the marble steps of the Capitol, throwing bricks and tearing down barricades, and the military has been quietly placed on high alert by the Pentagon. You demonstrated absolute, unvarnished power, but the structural foundations of the government are now cracking under the immense strain of your ambition. If the 5th Circuit grants the injunction, you will face an impossible choice: submit to the courts and look incredibly weak, or defy a federal judge and plunge the nation into an abyss from which it may never return.`,
    speakerLines: [
      { character: 'Attorney General', line: "I cannot defend this. It’s a flagrant violation of the Appointments Clause. My resignation is on your desk. May God help us." },
      { character: 'Senior Strategist', line: "Let her resign! We showed absolute strength. The opposition is terrified because we actually used our power for once." },
      { character: 'Vice President', line: "We are in uncharted waters. If the military is asked to escort Vance into the building, we officially cross the Rubicon." },
      { character: 'Senate Majority Leader', line: "You are a dictator. We are drafting articles of impeachment right now. This will not stand." },
      { character: 'Chief of Staff', line: "The 5th Circuit is going to rule on the injunction in an hour. We need to decide if we're going to obey a federal judge or not." }
    ],
    ticker: [
      { source: 'CNN', headline: 'CONSTITUTIONAL CRISIS: PRESIDENT BYPASSES SENATE FOR UNPRECEDENTED SCOTUS PICK' },
      { source: 'NYT', headline: 'Attorney General Resigns in Bitter Protest over White House Court Maneuver' },
      { source: 'Fox News', headline: 'DICTATOR IN CHIEF? EXECUTIVE OVERREACH SPARKS NATIONAL OUTRAGE' },
      { source: 'Reuters', headline: 'Federal judge signals clear intent to block Vance appointment with injunction' },
      { source: 'AP', headline: 'MARKETS TUMBLE ON FEARS OF INSTITUTIONAL COLLAPSE IN WASHINGTON' }
    ],
    choices: [
      { id: 'scotus_recess_ignore_injunction', text: 'Order the Secret Service to escort Vance into the building, defying the courts.', risk: 'nuclear' },
      { id: 'scotus_recess_appeal', text: 'Stand down temporarily and fight the injunction in the appellate courts.', risk: 'high' },
      { id: 'scotus_recess_pardon', text: 'Offer sweeping pardons to political enemies to buy legislative support for the move.', risk: 'medium' }
    ],
    stateUpdates: {
      turn: 16,
      date: 'September 19, 2028',
      approvalRating: state.approvalRating ? state.approvalRating - 5 : 40,
      crisisLevel: 'constitutional'
    }
  }),

  // TURN 17 BRANCHES (RADICAL)
  scotus_radical_double_down: (state) => ({
    narrative: `You brought the hammer down with everything the executive branch could muster. Surrogates blanketed the airwaves, dark-money groups bought out primetime ad slots in key swing states, and you personally held aggressive, fiery rallies in the home districts of vulnerable opposition senators. The pressure cooker environment is tearing the Capitol apart. Senatorial switchboards crashed under the unprecedented volume of angry calls; staffers are resigning due to the sheer toxicity of the environment. 

The Majority Leader is looking pale and exhausted as two of his most crucial moderates defect, publicly announcing they will vote to confirm Rostova simply to avoid an electoral wipeout in their home states. They surrender, but the victory is drenched in political blood. The aggressive tactics have polarized the electorate permanently. 

You’ve secured a brutal, bruising confirmation that leaves deep scars on every political relationship you have left in Washington. The Supreme Court will be fundamentally altered, reshaped by a progressive champion, but so will the nature of your presidency. You are no longer seen as a unifier; you are a conqueror. And in a divided, fractured nation, conquerors must constantly watch their backs. Every single piece of legislation you want to pass from now until the end of your term will be met with absolute, unyielding resistance. You won the battle for the court, but the war for the country has only just begun.`,
    speakerLines: [
      { character: 'Chief of Staff', line: "We got the votes. Two defections. But no one is speaking to us on the Hill anymore. We are radioactive." },
      { character: 'Senior Strategist', line: "Who cares if they like us? We won. Rostova is getting the robe. Fear is better than love." },
      { character: 'Vice President', line: "We've traded our entire legislative agenda for a single judicial seat. Let's hope it pays off in November." },
      { character: 'Senate Majority Leader', line: "You won today. But I will make it my life's mission to destroy your administration in the midterms." },
      { character: 'NYT Reporter', line: "Was the intimidation of moderate senators authorized directly by the Oval Office?" }
    ],
    ticker: [
      { source: 'AP', headline: 'SENATE CRACKS: TWO MODERATES DEFECT, ENSURING ROSTOVA CONFIRMATION' },
      { source: 'NYT', headline: 'A Bruising Victory: How the White House Bullied the Senate into Total Submission' },
      { source: 'CNN', headline: 'Rostova confirmed in tense late-night vote as protests rage outside the Capitol' },
      { source: 'Fox News', headline: 'TRAITORS! MODERATE SENATORS CAVE TO RADICAL LEFT MOB VIOLENCE' },
      { source: 'Reuters', headline: 'Bipartisanship declared dead as confirmation leaves deep partisan scars' }
    ],
    choices: [
      { id: 'gen_18_1', text: 'Deliver a unifying prime-time address to calm the nation.', risk: 'low' },
      { id: 'gen_18_2', text: 'Capitalize on the momentum with an aggressive campaign blitz.', risk: 'medium' },
      { id: 'gen_18_3', text: 'Purge disloyal Democrats who hesitated during the fight.', risk: 'nuclear' }
    ],
    stateUpdates: {
      turn: 17,
      date: 'September 26, 2028',
      approvalRating: state.approvalRating ? state.approvalRating + 1 : 48,
      crisisLevel: 'elevated'
    }
  }),

  scotus_radical_pivot: (state) => ({
    narrative: `Under immense pressure, you folded. You withdrew Judge Rostova’s nomination just hours before the Judiciary Committee was set to convene. The moment the press release hit the wires, the progressive wing of the party erupted in absolute, unmitigated betrayal. Protestors who had been picketing the opposition shifted their signs, turned around, and marched straight to the White House gates, chanting your name with venom. 

Your Senior Strategist resigned via a furious, expletive-laden email that was immediately leaked to Politico. Desperate to stop the bleeding, you nominated a safer, far less controversial appellate judge, and the Senate confirmed them within days, eager to take the political win and humiliate your administration. 

You avoided a protracted, bloody war and managed to fill the seat, but the enthusiasm gap is glaring and dangerous. The moderate wing is relieved, praising your pragmatism, but the base views you as fundamentally weak—a leader who capitulated to a right-wing media smear campaign rather than fighting for the ideological soul of the court. You saved the battle, but you may have just lost the war for the upcoming election. The momentum you had built over the last year evaporated in a single afternoon of perceived cowardice.`,
    speakerLines: [
      { character: 'Chief of Staff', line: "It's done. The new nominee is confirmed. It wasn't pretty, it wasn't brave, but we filled the seat." },
      { character: 'Vice President', line: "The base is absolutely devastated. They think we caved at the first sign of friction. They're staying home in November." },
      { character: 'NYT Reporter', line: "Is this administration fundamentally incapable of standing by its principles when the polling gets tough?" },
      { character: 'Senior Strategist', line: "You're a coward. I'm going to work for the primary challenger. Good luck with the moderates." },
      { character: 'Senate Majority Leader', line: "I appreciate the President's newfound respect for the reality of a divided government." }
    ],
    ticker: [
      { source: 'Reuters', headline: 'WHITE HOUSE WITHDRAWS ROSTOVA, OPTS FOR SAFE BACKUP IN MAJOR DEFEAT' },
      { source: 'NYT', headline: 'A Capitulation that Alienates the Base and Empowers the Opposition' },
      { source: 'CNN', headline: 'Furious progressives protest outside White House following nomination withdrawal' },
      { source: 'Fox News', headline: 'RADICAL LEFT DEFEATED: WEAK ADMINISTRATION BACKS DOWN AGAIN' },
      { source: 'Politico', headline: 'Senior Strategist resigns in disgust as White House caves on SCOTUS' }
    ],
    choices: [
      { id: 'gen_18_1', text: 'Focus on pocketbook economic issues to win back alienated voters.', risk: 'low' },
      { id: 'gen_18_2', text: 'Launch a highly publicized progressive policy initiative to apologize to the base.', risk: 'medium' },
      { id: 'gen_18_3', text: 'Attack the progressive wing for their purity politics and demand unity.', risk: 'nuclear' }
    ],
    stateUpdates: {
      turn: 17,
      date: 'September 26, 2028',
      approvalRating: state.approvalRating ? state.approvalRating - 4 : 43,
      crisisLevel: 'routine'
    }
  }),

  scotus_radical_smear_opponents: (state) => ({
    narrative: `You authorized the leak. It was the darkest, most dangerous card you could play. The next morning, a highly classified intelligence intercept tying the Senate Majority Leader to a deeply illicit foreign dark-money operation was mysteriously printed in full on the front page of the Washington Post. The political detonation was absolute and devastating. 

The Majority Leader, suddenly facing immediate, bipartisan calls for his resignation and a looming federal indictment, abruptly caved on the judicial standoff. It was a silent, brutal transaction: he delivered the votes in exchange for a quiet promise of a pardon down the line. Rostova was confirmed in a shocked, terrified Senate chamber where nobody dared look you in the eye. 

But the intelligence community is absolutely furious at the blatant weaponization of classified material for domestic political warfare. The Director of National Intelligence has demanded an urgent, off-the-books meeting, and whispers of impeachment over abuse of power are circulating among even your own closest allies. You won the court, cementing a progressive majority, but the throne you sit upon is shaking violently. The rot has set in. You have crossed a moral event horizon, and the secrets you used to secure your power may very well be the exact same secrets that destroy your presidency.`,
    speakerLines: [
      { character: 'Chief of Staff', line: "They're confirming her. But the DNI is threatening to blow the whistle on the leak. They know it came from this room." },
      { character: 'Attorney General', line: "Using classified intercepts to blackmail the Senate? We are deep in criminal territory now. I need a lawyer." },
      { character: 'Senior Strategist', line: "It worked. That's what matters. Let them scream about norms while we swear in our Justice." },
      { character: 'Senate Majority Leader', line: "You win this round. But if that pardon doesn't materialize, I am taking you down with me." },
      { character: 'Vice President', line: "This is Nixonian. If this gets out, we are all going to prison." }
    ],
    ticker: [
      { source: 'Washington Post', headline: 'BOMBSHELL: MAJORITY LEADER TIED TO ILLICIT FOREIGN FUNDS IN CLASSIFIED INTERCEPT' },
      { source: 'AP', headline: 'In shocking, inexplicable reversal, Senate confirms Rostova amidst massive scandal' },
      { source: 'CNN', headline: 'Intelligence officials suspect White House in unprecedented leak of classified material' },
      { source: 'Fox News', headline: 'BLACKMAIL? DEEP STATE TARGETS GOP LEADER TO FORCE SCOTUS CONFIRMATION' },
      { source: 'Reuters', headline: 'Calls for independent counsel mount as source of leak remains unknown' }
    ],
    choices: [
      { id: 'gen_18_1', text: 'Deny all involvement in the leak and order a DOJ investigation.', risk: 'medium' },
      { id: 'gen_18_2', text: 'Fire the DNI before they can testify to Congress.', risk: 'high' },
      { id: 'gen_18_3', text: 'Declassify everything to expose systemic corruption on the Hill.', risk: 'nuclear' }
    ],
    stateUpdates: {
      turn: 17,
      date: 'September 26, 2028',
      approvalRating: state.approvalRating ? state.approvalRating - 2 : 45,
      crisisLevel: 'critical'
    }
  }),

  // TURN 17 BRANCHES (MODERATE)
  scotus_moderate_court_packing_threat: (state) => ({
    narrative: `You called the press into the Briefing Room, stared straight into the cameras, and dropped the nuclear threat: if the Senate refuses to confirm a highly qualified, universally respected moderate like Sterling, you will back legislation to expand the Supreme Court to thirteen justices. The shockwave paralyzed Washington. 

For a terrifying, breathless moment, the bluff actually worked. Moderate senators panicked at the thought of the institutional destruction of the judiciary and forced the Majority Leader to hold an emergency vote. Sterling squeaked through, confirmed by a razor-thin margin in a midnight session. 

But the threat alone has profoundly radicalized the opposition. They are no longer treating your administration as a political rival; they are treating you as an existential threat to the republic itself. The fragile institutional norms you tried to protect by nominating a moderate in the first place have been thoroughly shattered by your own reckless rhetoric. You saved the seat, but you have guaranteed that every political fight for the remainder of your term will be a zero-sum deathmatch. The era of compromise is officially dead, buried under the weight of your own ultimatum.`,
    speakerLines: [
      { character: 'Vice President', line: "We used a bazooka to kill a fly. Sterling is in, but we've normalized the idea of court-packing. There's no putting that genie back." },
      { character: 'Senate Majority Leader', line: "You have declared war on the judiciary. There will be no more cooperation. On anything. Enjoy ruling by decree." },
      { character: 'Chief of Staff', line: "The base loves the threat, but independents are terrified we're going to tear up the Constitution." },
      { character: 'NYT Reporter', line: "Mr. President, was the threat to pack the court a bluff, or do you intend to introduce legislation?" },
      { character: 'Senior Strategist', line: "We look strong. Insane, but strong. Keep them on their back foot." }
    ],
    ticker: [
      { source: 'NYT', headline: 'President Threatens to Expand Court, Forcing Senate Hand in Midnight Vote' },
      { source: 'Fox News', headline: 'TYRANNY! PRESIDENT THREATENS TO DESTROY SUPREME COURT FOR POLITICAL GAIN' },
      { source: 'Reuters', headline: 'Sterling confirmed 51-49 after unprecedented White House ultimatum terrifies moderates' },
      { source: 'AP', headline: 'Constitutional scholars warn of dangerous precedent set by expansion threat' },
      { source: 'CNN', headline: 'VOTERS SPLIT ON COURT PACKING AS PARTISAN TENSIONS REACH BOILING POINT' }
    ],
    choices: [
      { id: 'gen_18_1', text: 'Walk back the threat now that Sterling is confirmed.', risk: 'medium' },
      { id: 'gen_18_2', text: 'Lean into the rhetoric and make court reform a campaign pillar.', risk: 'high' },
      { id: 'gen_18_3', text: 'Follow through and draft legislation to pack the court anyway.', risk: 'nuclear' }
    ],
    stateUpdates: {
      turn: 17,
      date: 'September 26, 2028',
      approvalRating: state.approvalRating ? state.approvalRating - 1 : 46,
      crisisLevel: 'elevated'
    }
  }),

  scotus_moderate_concession: (state) => ({
    narrative: `You played the ultimate game of let’s-make-a-deal. In smoke-free, closed-door sessions in the basement of the Capitol, you quietly traded away sweeping, generation-defining environmental regulations and agreed to fast-track several highly controversial, ultra-conservative lower-court judges in exchange for Sterling’s confirmation. It was backroom horse-trading at its most cynical and effective. 

When the news of the compromises inevitably leaked to the press, the environmental lobby and progressive watchdog groups went absolutely ballistic. "The President sold our children's future to secure the past," one prominent climate activist tweeted, sparking a massive, viral boycott campaign of your re-election effort. 

Sterling is confirmed, taking his seat quietly, and the immediate constitutional crisis is averted. But you look like a weak, desperate negotiator who mortgaged the party’s soul for an uninspiring, middle-of-the-road moderate. The center held, but the edges of your coalition are fraying rapidly, and the donors are closing their checkbooks in disgust. You won the confirmation vote, but you lost the moral high ground and completely alienated the youthful energy your campaign so desperately requires to survive the upcoming midterms.`,
    speakerLines: [
      { character: 'Chief of Staff', line: "It wasn't pretty, but it's done. Sterling is on the bench. The system works, unfortunately." },
      { character: 'Senior Strategist', line: "We traded away a decade of climate progress for a guy who will probably rule against us anyway. Brilliant." },
      { character: 'Vice President', line: "We survive today, but we are going to bleed out in the primaries if we don't fix this with the base." },
      { character: 'Senate Majority Leader', line: "A pleasure doing business with you, Mr. President. I'll expect those regulations gone by Friday." },
      { character: 'NYT Reporter', line: "Is it true the administration essentially bribed the Senate with judicial appointments to secure this victory?" }
    ],
    ticker: [
      { source: 'Politico', headline: 'THE BACKROOM DEAL: HOW THE WHITE HOUSE BOUGHT STERLING’S SEAT' },
      { source: 'CNN', headline: 'Environmental groups furious over reported regulatory rollbacks tied to SCOTUS deal' },
      { source: 'AP', headline: 'Sterling confirmed easily as part of sweeping, controversial bipartisan compromise' },
      { source: 'Truth Social', headline: 'We played them! Great deal for conservatives! We get everything, they get a weak judge!' },
      { source: 'Reuters', headline: 'Progressive donors freeze contributions following reports of capitulation' }
    ],
    choices: [
      { id: 'gen_18_1', text: 'Pivot to foreign policy to distract from the domestic backlash.', risk: 'low' },
      { id: 'gen_18_2', text: 'Double cross the opposition and reinstate the environmental regulations.', risk: 'high' },
      { id: 'gen_18_3', text: 'Publicly attack the climate activists as unpragmatic zealots.', risk: 'nuclear' }
    ],
    stateUpdates: {
      turn: 17,
      date: 'September 26, 2028',
      approvalRating: state.approvalRating ? state.approvalRating - 3 : 39,
      crisisLevel: 'routine'
    }
  }),

  scotus_moderate_bribe_base: (state) => ({
    narrative: `To compensate for the bitterly disappointing Sterling nomination, you unsealed the executive pen and went on an absolute rampage of unilateral power. In a single afternoon, you signed sweeping, highly controversial executive orders wiping out billions in student debt, banning fracking on all federal lands, and declaring a national health emergency to bypass stringent state-level abortion restrictions. 

The progressive base cheered deliriously, completely forgetting about the Supreme Court vacancy in the blinding euphoria of unprecedented executive action. The opposition, however, immediately filed a massive barrage of coordinated lawsuits in federal courts across the country. Ironically, they are fast-tracking these legal challenges to the very Supreme Court you just handed over to a moderate centrist. 

You bought temporary, ecstatic peace with your supporters, but you have created a massive, ticking constitutional liability. These orders will tie up your administration in brutal litigation for years, and when the hammer falls, it will be Sterling himself casting the deciding vote to dismantle your legacy. You have fundamentally destabilized the balance of power, governing purely by decree while the legislature watches in horrified paralysis.`,
    speakerLines: [
      { character: 'Attorney General', line: "Half of these orders are patently unconstitutional. You've given them exactly what they want to strike down in court." },
      { character: 'Senior Strategist', line: "The base is ecstatic. Our fundraising just broke single-day records. Let the courts sort it out next year." },
      { character: 'Chief of Staff', line: "We're robbing Peter to pay Paul. Sterling is confirmed, but he'll be the one ruling against these very orders." },
      { character: 'Senate Majority Leader', line: "You are acting like a king. We will see you in court, and you will lose everything." },
      { character: 'Vice President', line: "This is a sugar high. The crash is going to destroy us when these orders get overturned." }
    ],
    ticker: [
      { source: 'NYT', headline: 'President Signs Sweeping Executive Orders to Placate Angry Base' },
      { source: 'Fox News', headline: 'DICTATORSHIP! ILLEGAL ORDERS BYPASS CONGRESS IN BLATANT POWER GRAB' },
      { source: 'CNN', headline: 'Sterling confirmed quietly amid massive uproar over new executive actions' },
      { source: 'Reuters', headline: 'Multiple states sue federal government over sweeping fracking ban' },
      { source: 'AP', headline: 'Legal experts predict executive orders will face fierce Supreme Court battles' }
    ],
    choices: [
      { id: 'gen_18_1', text: 'Let the orders work their way slowly through the courts.', risk: 'low' },
      { id: 'gen_18_2', text: 'Campaign aggressively on the new executive actions as promises kept.', risk: 'medium' },
      { id: 'gen_18_3', text: 'Defy early court injunctions halting your executive orders.', risk: 'nuclear' }
    ],
    stateUpdates: {
      turn: 17,
      date: 'September 26, 2028',
      approvalRating: state.approvalRating ? state.approvalRating + 3 : 45,
      crisisLevel: 'elevated'
    }
  }),

  // TURN 17 BRANCHES (RECESS)
  scotus_recess_ignore_injunction: (state) => ({
    narrative: `You gave the unthinkable order. The Secret Service, flanked by heavily armed federal marshals, formed a rigid, unyielding perimeter around the Supreme Court. Live on global television, the world watched in stunned horror as federal agents physically pushed past Capitol Police and a handful of screaming, protesting senators to forcefully escort Justice Marcus Vance into the building. 

It is the most acute, terrifying constitutional crisis since the Civil War. The 5th Circuit Court of Appeals immediately held you in contempt of court, Congress drafted articles of impeachment before the sun even set, and international markets cratered by double digits in a matter of hours. 

Your Chief of Staff looks like they haven't slept in a week, nursing a scotch and staring blankly at the wall. You've demonstrated raw, unmitigated executive supremacy, but the fabric of the American republic is tearing apart at the seams. "You crossed the line," the Vice President told you privately, refusing to look you in the eye. "There's no going back to normal politics now. We are a regime, not an administration." History will remember this day as the moment the American experiment fundamentally transformed into something entirely different.`,
    speakerLines: [
      { character: 'Vice President', line: "This is a coup. I'm being advised by my own counsel to invoke the 25th Amendment." },
      { character: 'Chief of Staff', line: "Impeachment articles have been introduced. It's moving fast. The markets are in total freefall." },
      { character: 'Netanyahu', line: "A strong leader does what is necessary to survive. We are watching closely. Stay the course." },
      { character: 'Attorney General', line: "I resigned because of this exact nightmare. You are destroying the republic to save your ego." },
      { character: 'Senate Majority Leader', line: "We will remove you from office. If it takes every drop of blood in this city, we will remove you." }
    ],
    ticker: [
      { source: 'CNN', headline: 'CONSTITUTIONAL CRISIS: FEDERAL AGENTS FORCE ENTRY INTO SCOTUS BUILDING' },
      { source: 'NYT', headline: 'A President Gone Rogue: Is This The End of Separation of Powers?' },
      { source: 'Fox News', headline: 'TREASON! CONGRESS DRAFTS ARTICLES OF IMPEACHMENT RAPIDLY' },
      { source: 'AP', headline: 'Global markets plummet amid terrifying fears of US instability and civil unrest' },
      { source: 'Reuters', headline: 'Military leadership remains silent as political crisis escalates to violence' }
    ],
    choices: [
      { id: 'gen_18_1', text: 'Try to de-escalate with a prime-time address promising a return to norms.', risk: 'high' },
      { id: 'gen_18_2', text: 'Dare the Senate to convict you, launching a massive populist defense.', risk: 'nuclear' },
      { id: 'gen_18_3', text: 'Declare a national state of emergency to consolidate power.', risk: 'nuclear' }
    ],
    stateUpdates: {
      turn: 17,
      date: 'September 26, 2028',
      approvalRating: state.approvalRating ? state.approvalRating - 10 : 30,
      crisisLevel: 'constitutional'
    }
  }),

  scotus_recess_appeal: (state) => ({
    narrative: `You backed away from the physical confrontation, blinking in the face of the abyss, and opted to fight the injunction in the appellate courts. But the damage to your authority was already irrevocably done. The humiliating image of Justice Vance barred from the court building, turned away by local marshals, made you look simultaneously tyrannical and fundamentally weak. 

The legal battle consumed every single oxygen molecule in the West Wing, stalling your entire legislative agenda and draining your political capital. Weeks dragged on in agonizing suspense, and the appellate court eventually ruled the recess appointment entirely invalid. You lost the gamble completely. 

The Supreme Court seat remains glaringly empty, the Attorney General is still gone, and your approval ratings have absolutely cratered among independents who view you as reckless and incompetent. The opposition is taking a massive, gloating victory lap on every Sunday show, successfully branding you as a failed authoritarian who couldn't even execute a power grab properly. You sought to project unyielding strength but instead broadcast catastrophic incompetence to both your enemies and your allies.`,
    speakerLines: [
      { character: 'Chief of Staff', line: "The appellate court ruled against us. Vance is out. The seat is empty. We have nothing to show for this." },
      { character: 'Senior Strategist', line: "We look like fools. We took the maximalist risk and didn't even get the payoff. We should have pushed past the guards." },
      { character: 'Senate Majority Leader', line: "The system worked. The tyrant was checked. Now, we will not confirm anyone you ever nominate." },
      { character: 'Vice President', line: "We are severely damaged goods. Even our allies are keeping their distance right now." },
      { character: 'NYT Reporter', line: "Mr. President, do you regret plunging the nation into crisis for a failed appointment?" }
    ],
    ticker: [
      { source: 'AP', headline: 'APPELLATE COURT STRIKES DOWN ILLEGAL RECESS APPOINTMENT IN MAJOR BLOW' },
      { source: 'NYT', headline: 'A Failed Gamble Leaves the White House Weakened, Humiliated, and Isolated' },
      { source: 'CNN', headline: 'Vance returns to private life as Supreme Court seat remains vacant indefinitely' },
      { source: 'Fox News', headline: 'HUGE VICTORY FOR CONSTITUTION: ILLEGAL APPOINTMENT BLOCKED FOREVER' },
      { source: 'Reuters', headline: 'Presidential approval ratings hit historic lows following court defeat' }
    ],
    choices: [
      { id: 'gen_18_1', text: 'Accept the defeat and nominate a moderate through normal channels.', risk: 'low' },
      { id: 'gen_18_2', text: 'Leave the seat vacant and use it as a rallying cry for the election.', risk: 'medium' },
      { id: 'gen_18_3', text: 'Attempt to bypass the courts again using national security provisions.', risk: 'nuclear' }
    ],
    stateUpdates: {
      turn: 17,
      date: 'September 26, 2028',
      approvalRating: state.approvalRating ? state.approvalRating - 6 : 34,
      crisisLevel: 'elevated'
    }
  }),

  scotus_recess_pardon: (state) => ({
    narrative: `To secure the recess appointment and prevent a full-blown constitutional meltdown, you engaged in what historians will undoubtedly call the most corrupt political bargain of the century. You offered preemptive, blanket pardons to several high-ranking opposition figures who were currently under intense federal investigation for massive financial crimes, all in exchange for their public acceptance of Justice Vance. 

The dirty, unspeakable deal worked perfectly. The opposition leadership called off their legal hounds, the injunction was mysteriously and abruptly dropped, and Vance took his seat on the bench. But the stench of the arrangement is overpowering and permanent. 

The press quickly connected the dots, publishing scathing exposes on the timeline of the pardons. Your own party is thoroughly revolted by the cynical, naked transactionalism. You permanently secured a conservative-leaning court to your progressive whims, but you completely sacrificed whatever moral high ground you had left. You are now swimming in the same swamp you promised to drain, and the alligators are circling for the remainder of your term. Your legacy will forever be tainted by this single, despicable compromise.`,
    speakerLines: [
      { character: 'Chief of Staff', line: "Vance is seated. The injunction was dropped. But the press is asking brutal questions about the pardons." },
      { character: 'Attorney General', line: "I came back to the DOJ, but I will not defend this blatant quid pro quo in the press. You're on your own." },
      { character: 'NYT Reporter', line: "Mr. President, did you pardon the very people fighting your Supreme Court nominee to buy their compliance?" },
      { character: 'Senior Strategist', line: "It's dirty, but politics is dirty. We got our guy. Let them write their think pieces." },
      { character: 'Senate Majority Leader', line: "I got my people off the hook, you got your judge. Don't ever call me again." }
    ],
    ticker: [
      { source: 'Washington Post', headline: 'THE PARDON PIPELINE: QUESTIONS MOUNT OVER CORRUPT SCOTUS DEAL' },
      { source: 'Reuters', headline: 'Vance takes seat on Supreme Court after legal challenges abruptly and mysteriously dropped' },
      { source: 'CNN', headline: 'Progressives decry "corrupt bargain" as massive pardons are inexplicably issued' },
      { source: 'Fox News', headline: 'PRESIDENT CAVES, GRANTS CLEMENCY TO CONSERVATIVE HEROES IN SHOCK MOVE' },
      { source: 'AP', headline: 'Ethics watchdogs demand immediate congressional investigation into pardon timeline' }
    ],
    choices: [
      { id: 'gen_18_1', text: 'Refuse to answer questions and focus on Vance’s qualifications.', risk: 'low' },
      { id: 'gen_18_2', text: 'Defend the pardons as "healing the nation" and moving past partisanship.', risk: 'medium' },
      { id: 'gen_18_3', text: 'Leak damaging information about your own allies to distract the press.', risk: 'nuclear' }
    ],
    stateUpdates: {
      turn: 17,
      date: 'September 26, 2028',
      approvalRating: state.approvalRating ? state.approvalRating - 4 : 36,
      crisisLevel: 'routine'
    }
  })
};
