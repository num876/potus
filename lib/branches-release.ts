import { GameState } from '@/types/game';
import { NarrativeResponse } from './narrative-engine';

export const releaseBranches: Record<string, (state: GameState) => NarrativeResponse> = {
  c1_a_1: (state: GameState): NarrativeResponse => ({
    narrative:
      `The morning light finds the West Wing eerily quiet, the kind of hollow stillness that usually follows a devastating electoral defeat. Last night's national address played out exactly as the cautious draft demanded—solemn, ostensibly presidential, and aggressively forgettable. The Teleprompter never flickered. You never deviated. And the nation’s pulse never quickened. By 6:00 AM, the cable networks have entirely abandoned the text of your speech and moved to panel formats: four talking heads on every channel debating whether the President of the United States actually said anything at all. "Historic documents, historic boredom," runs the Post's above-the-fold headline, a cruel but accurate post-mortem. \n\nBut the documents themselves are doing the brutal, visceral work you refused to do. Names are circulating on social media, stripped of context, weaponized by both extremes of the political spectrum. A digital wildfire is raging while the White House communications office issues standard talking points. Three sitting members of Congress have been tagged in flight manifests, their offices besieged by local press. A deceased billionaire's foundation is scrambling to scrub its website, deleting photographs faster than the Wayback Machine can archive them. The Chief of Staff drops the morning briefing folder on the Resolute Desk with a definitive thud that communicates everything her carefully composed face won't. \n\nThe problem with playing it safe is that the danger doesn't disappear; it just changes vectors. The question now is whether you manage the immediate fallout name by name—triaging the wounded, protecting the innocent, and sacrificing the guilty—or whether you pivot to systemic reform and let the individual stories burn themselves out in the press. The Attorney General is warning of compromised investigations, while your political team is terrified of primary challengers weaponizing your inaction. Either way, the window for true presidential leadership is violently narrowing. The story is moving without you, and in Washington, if you aren't driving the narrative, you are inevitably being crushed by it.`,
    speakerLines: [
      {
        character: 'Chief of Staff',
        line: `The address bought us twelve hours of looking presidential. Those twelve hours are definitively up. Three congressmen are in the documents, and absolutely none of them are returning our calls. We are bleeding out while pretending it's a paper cut.`
      },
      {
        character: 'Senior Strategist',
        line: `We played it safe and the story swallowed us anyway. The base wanted blood, we gave them a bedtime story. We need to get ahead of this immediately or the Hill writes the narrative for us, and they will throw us under the bus to save themselves.`
      },
      {
        character: 'Attorney General',
        line: `There are legal equities in at least forty of these names. If we start picking winners and losers publicly, we become the story and compromise active federal investigations. I strongly recommend a task force—structured, deliberate, and entirely insulated from the West Wing.`
      },
      {
        character: 'Vice President',
        line: `Insulation is a luxury we don't have. The polling from the swing states just came in, and they view your speech as a cover-up. We need an action item before the Sunday shows, or we lose the narrative for the rest of the quarter.`
      }
    ],
    ticker: [
      {
        source: 'AP',
        text: `Three sitting members of Congress identified in newly released Epstein flight manifests; offices refuse to comment`
      },
      {
        source: 'CNN',
        text: `Presidential address draws muted response; critics call it "aggressively adequate" and "evasive"`
      },
      {
        source: 'Fox News',
        text: `White House accused of burying names behind "boring speech" — social media does the investigative work instead`
      },
      {
        source: 'NYT',
        text: `Analysis: The documents reveal a system, not just a scandal — but the President chose not to say so`
      },
      {
        source: 'Reuters',
        text: `Markets steady after muted presidential address; investors had priced in worse disruption`
      },
      {
        source: 'Truth Social',
        text: `Why is the White House protecting them? The names are out! No more cover-ups! #ReleaseTheRest`
      }
    ],
    choices: [
      {
        id: 'r_gen_manage_fallout',
        text: `Manage it name by name — direct the AG to open individual reviews and brief Congress privately`,
        risk: 'medium',
        tooltip: `Controlled triage. You pick who gets protected and who gets exposed. High control, high complicity.`,
      },
      {
        id: 'r_gen_reform_pivot',
        text: `Pivot to systemic reform — announce legislation targeting trafficking networks and institutional accountability`,
        risk: 'low',
        tooltip: `Big picture play. Looks presidential but ignores the names everyone is talking about.`,
      },
      {
        id: 'r_crisis',
        text: `Declassify everything — release the unredacted files with names, photos, and testimony summaries`,
        risk: 'nuclear',
        tooltip: `Full transparency. The fallout will be ungovernable. Some of those names are allies.`,
      },
    ],
    stateUpdates: {
      turn: 3,
      currentDate: '2025-02-18',
      approvalRating: Math.max(state.approvalRating - 2, 20),
      legalExposure: Math.min(state.legalExposure + 5, 100),
      crisisLevel: 'elevated' as const,
      currentSceneTitle: 'The Morning After',
      currentBriefing:
        `The address landed flat. The documents are doing the talking now. ` +
        `Three congressmen are implicated. The window for leadership is closing.`,
    },
  }),

  c1_a_2: (state: GameState): NarrativeResponse => ({
    narrative:
      `The Teleprompter clearly read: "institutions must be held accountable." But you didn't say that. You looked directly into the camera and said Richard Caldwell, Margaret Forsythe, and Ambassador James Whitfield. Three names. Live. Forty million viewers staring at their screens in stunned disbelief. In the control room, the silence was absolute. The Chief of Staff's phone literally hit the floor, the screen cracking—a fitting metaphor for the political reality you just shattered. \n\nBy the time you finished the sentence, the machinery of Washington had violently shifted gears. Caldwell's attorneys had already drafted a defamation complaint before the broadcast concluded. Forsythe's office released a blistering statement calling it "a presidential assassination of character" and demanding an immediate retraction. Whitfield's embassy recalled its chargé d'affaires within the hour, sparking a midnight diplomatic crisis. \n\nBut outside the suffocating confines of the Beltway, something entirely different is happening. The clip has been viewed over 200 million times across every platform. "HE SAID THE NAMES" is trending in fourteen languages. The populist base is rapturous—town halls are overflowing with supporters, small-dollar donations have tripled overnight, and three opportunistic governors have issued public statements of unwavering support. You are, simultaneously, the most beloved populist hero and the most legally exposed president since Richard Nixon. \n\nThe Attorney General is pacing in the Oval Office, requesting an urgent, off-the-books meeting. She has a legal pad completely filled with jurisdictional nightmares and precisely zero solutions. The press room is a war zone. You have torn up the unwritten rules of presidential decorum, and the establishment is coming for its pound of flesh. The question is brutally simple: do you keep swinging the hammer and dare them to stop you, or do you let the lawyers start building the wall before the lawsuits bury you?`,
    speakerLines: [
      {
        character: 'Attorney General',
        line: `Mr. President, you named three people on live television without due process, without a formal indictment, without so much as a grand jury subpoena. Caldwell's team is filing in the Eastern District by noon. This is not political courage, sir. This is catastrophic legal exposure.`
      },
      {
        character: 'Senior Strategist',
        line: `Exposure? We have a 62 percent approval rating among independents for the first time in two years! The people desperately wanted someone to say what everyone already knew. You said it. Now we ride this wave all the way to the midterms.`
      },
      {
        character: 'Chief of Staff',
        line: `Riding it is a great metaphor right until the horse throws you and breaks your neck. We have exactly forty-eight hours before the legal machinery of this city catches up to the populism. Pick a lane, because standing in the middle gets you run over.`
      },
      {
        character: 'NYT Reporter',
        line: `Mr. President, did you consult with White House Counsel before naming those individuals? Are you prepared to waive executive privilege if called to testify in the impending civil suits?`
      }
    ],
    ticker: [
      {
        source: 'AP',
        text: `President names three individuals in Epstein address; Caldwell attorneys file massive defamation suit`
      },
      {
        source: 'CNN',
        text: `"HE SAID THE NAMES" — presidential address goes viral, surpassing 200M views worldwide`
      },
      {
        source: 'Fox News',
        text: `Base explodes with unprecedented support after President goes off-script; small-dollar donations triple`
      },
      {
        source: 'NYT',
        text: `Legal experts warn presidential remarks may have irreversibly compromised ongoing DOJ investigations`
      },
      {
        source: 'Reuters',
        text: `UK recalls chargé d'affaires after Ambassador Whitfield named in unprecedented presidential address`
      },
      {
        source: 'Politico',
        text: `West Wing in chaos: Aides reportedly blindsided by President's decision to name names`
      }
    ],
    choices: [
      {
        id: 'r_triumph',
        text: `Double down — hold a press conference with evidence binders and dare them to sue a sitting president`,
        risk: 'nuclear',
        tooltip: `Maximum escalation. If the evidence holds, you're untouchable. If it doesn't, you're impeached.`,
      },
      {
        id: 'r_survive',
        text: `Walk it back carefully — have the press secretary clarify that you were citing documents, not making accusations`,
        risk: 'medium',
        tooltip: `Legal insulation at the cost of looking weak. The base will feel betrayed.`,
      },
      {
        id: 'r_gen_lawyers_handle',
        text: `Let the lawyers handle it — refuse further public comment and direct all inquiries to the AG's office`,
        risk: 'low',
        tooltip: `Institutional cover. Buys time but surrenders the narrative to the courts.`,
      },
    ],
    stateUpdates: {
      turn: 3,
      currentDate: '2025-02-18',
      approvalRating: Math.min(state.approvalRating + 8, 75),
      legalExposure: Math.min(state.legalExposure + 25, 100),
      crisisLevel: 'critical' as const,
      currentSceneTitle: 'The Names Heard Round the World',
      currentBriefing:
        `You named names on live TV. The base loves it. The lawyers do not. ` +
        `Defamation suits are incoming. A diplomatic incident is unfolding. ` +
        `Forty-eight hours to pick a lane.`,
    },
  }),

  c1_a_3: (state: GameState): NarrativeResponse => ({
    narrative:
      `Special Prosecutor Helen Calder took the oath on a rainy Tuesday morning. By Thursday afternoon, she had officially subpoenaed the White House visitor logs spanning the last decade. The initial announcement had played beautifully—bipartisan praise in the Senate, editorial boards lauding your "presidential statesmanship," a brief, shining moment of institutional trust that felt almost nostalgic. \n\nThat moment lasted exactly forty-one hours. Calder, a former SDNY chief with a fearsome reputation for following the money wherever it leads, has aggressively expanded her mandate. Her new scope includes "any government official with material connection to the Epstein network." The phrase "government official" was conspicuously not limited to Congress. Your 2019 fundraiser at the Breakers—the one where Epstein's former associate quietly hosted a VIP reception in the adjacent ballroom—is now, technically and disastrously, within scope. \n\nThe connection is gossamer-thin, an accidental proximity of geography and wealthy donors. But gossamer is all a skilled special prosecutor needs to pull a thread that unravels a presidency. The Vice President calls from the Naval Observatory, her voice tight with controlled, calculating alarm. The Senate Majority Leader is demanding assurances you won't politically interfere. The Attorney General, who staked her reputation on recommending Calder in the first place, looks like she's aged ten years in two days. \n\nYou created a weapon of ultimate accountability, ostensibly to clean house and look unassailable. You handed a loaded gun to a prosecutor who doesn't care about the political fallout. And now, the barrel is pointed directly at the Oval Office. The media has caught wind of the visitor log subpoenas, and the narrative is violently shifting from "President Cleans Up Washington" to "What is the President Hiding?" The trap has snapped shut, and you are the one who built it.`,
    speakerLines: [
      {
        character: 'Vice President',
        line: `Mr. President, I fully supported the special prosecutor because I believed the investigation would be strictly outward-facing. If Calder is looking at the Breakers fundraiser, we need to discuss what cooperation looks like—and what it will cost us.`
      },
      {
        character: 'Attorney General',
        line: `I cannot limit her scope without it looking like blatant obstruction of justice. The statute gives her broad independence. That's the whole point. That was, if you recall, the primary selling point when I recommended her.`
      },
      {
        character: 'Senate Majority Leader',
        line: `I've got fourteen senators privately asking me if they need to retain personal attorneys. I need to tell them something definitive, and "trust the process" stopped working as a pacifier right after Watergate.`
      },
      {
        character: 'Chief of Staff',
        line: `Calder isn't just looking at the visitor logs. She's pulled the donor lists from the 2019 PAC. She's mapping the network, and we are dangerously close to the center of the web. We need a firewall, now.`
      }
    ],
    ticker: [
      {
        source: 'AP',
        text: `Special Prosecutor Calder subpoenas White House visitor logs; scope explicitly expands beyond Congress`
      },
      {
        source: 'NYT',
        text: `Calder's mandate includes "any government official" — legal experts say that unquestionably includes the President`
      },
      {
        source: 'CNN',
        text: `2019 Breakers fundraiser enters special prosecutor's scope; White House desperately downplays connection`
      },
      {
        source: 'Fox News',
        text: `"The hunter becomes the hunted" — special prosecutor turns aggressive investigation toward the White House`
      },
      {
        source: 'Reuters',
        text: `Fourteen senators privately seeking personal legal counsel amid rapidly expanding Epstein probe`
      },
      {
        source: 'Politico',
        text: `West Wing paralyzed as Special Prosecutor flexes muscle; staff advised to preserve all communications`
      }
    ],
    choices: [
      {
        id: 'r_triumph',
        text: `Cooperate fully — open the books, release the fundraiser records, and let the truth be your shield`,
        risk: 'medium',
        tooltip: `If you're clean, this ends you as a hero. If there's anything — anything — it ends you.`,
      },
      {
        id: 'r_gen_limit_scope',
        text: `Work with the AG to narrow the scope — argue the mandate was for Epstein associates, not tangential events`,
        risk: 'high',
        tooltip: `Legal hairsplitting. Defensible on paper, devastating in the press.`,
      },
      {
        id: 'r_crisis',
        text: `Fire Calder before she digs deeper — invoke executive privilege and shut it down`,
        risk: 'nuclear',
        tooltip: `Saturday Night Massacre. The comparison will be instant, unavoidable, and possibly fatal.`,
      },
    ],
    stateUpdates: {
      turn: 3,
      currentDate: '2025-02-20',
      approvalRating: Math.max(state.approvalRating - 5, 20),
      legalExposure: Math.min(state.legalExposure + 20, 100),
      crisisLevel: 'elevated' as const,
      currentSceneTitle: 'The Prosecutor Turns',
      currentBriefing:
        `Special Prosecutor Calder has expanded her investigation to include ` +
        `the White House. A 2019 fundraiser is now in scope. The weapon you ` +
        `created is aimed at you.`,
    },
  }),

  c1_b_1: (state: GameState): NarrativeResponse => ({
    narrative:
      `Senator Hank Mitchell called the residence at 11:47 PM. His voice was cracked, raw, and desperate. He'd been drinking—you could clearly hear the ice clinking against the glass through the secure line. "I was on that plane once," he slurred. "Once. A quick fundraiser hop from Teterboro to Palm Beach. Absolutely nothing happened. But once is enough in this political climate, isn't it, Mr. President?" \n\nYou listened. You told him you'd heard him. You were careful not to promise anything explicit. But the call lasted exactly fourteen minutes, and in Washington, fourteen minutes of presidential time at midnight is a promise in itself. By morning, someone in Mitchell's office—possibly Mitchell himself, in a bourbon-fueled moment of misplaced gratitude and sheer panic—told a prominent reporter that "the President personally assured Senator Mitchell of his unwavering support." \n\nThe story detonated before dawn. MSNBC ran it as their lead: "President Shields Epstein-Linked Senator." The progressive caucus immediately demanded a televised explanation. The hashtag #ProtectorInChief trended globally for nine uninterrupted hours. Your carefully crafted "silence strategy"—the deliberate, calculated refusal to comment to maintain executive distance—has been violently reframed as active complicity in a cover-up. \n\nMitchell, to his credit, released a panicked correction later in the day, clarifying the nature of the call. Nobody read it. Retractions never catch up to the initial outrage. The Chief of Staff now stands in your doorway with the grim, exhausted look of someone who warned you about exactly this outcome. Mitchell chairs the Appropriations Committee; cutting him loose means losing the infrastructure bill. Defending him means tying your presidency to a man whose name is in the black book. The silence is broken, and the noise is deafening.`,
    speakerLines: [
      {
        character: 'Chief of Staff',
        line: `Fourteen minutes. That's exactly what the call log shows. You gave a man accused of flying with a known pedophile fourteen minutes of your evening, and someone immediately leaked it. I told you—no calls, no mercy, no fingerprints!`
      },
      {
        character: 'Senior Strategist',
        line: `The mercy play is dead on arrival. We need distance right now—visible, uncomfortable, brutal distance. Mitchell needs to feel cold air between himself and this White House, and he needs to feel it publicly before the Sunday shows.`
      },
      {
        character: 'Vice President',
        line: `Before we casually throw Hank to the wolves, remember that he chairs Appropriations. We lose him, we lose the entire infrastructure bill. There has to be a middle path that doesn't require us to pretend he doesn't exist.`
      },
      {
        character: 'Senate Majority Leader',
        line: `Hank is a liability, but he's our liability. If the White House abandons him over one leaked phone call, the rest of the caucus will realize you won't cover them either. Loyalty goes both ways, Mr. President.`
      }
    ],
    ticker: [
      {
        source: 'CNN',
        text: `Report: President spoke with Epstein-linked Senator Mitchell for 14 minutes late Tuesday night`
      },
      {
        source: 'AP',
        text: `Mitchell's office walks back claim of "presidential support"; White House desperately declines comment`
      },
      {
        source: 'NYT',
        text: `#ProtectorInChief trends as progressives demand immediate explanation for Mitchell phone call`
      },
      {
        source: 'Fox News',
        text: `White House "no comment" strategy completely crumbles after leaked Mitchell phone call`
      },
      {
        source: 'Reuters',
        text: `Senate Appropriations Chair Mitchell's future deeply uncertain amid Epstein document fallout`
      },
      {
        source: 'Truth Social',
        text: `Why is the President having secret midnight calls with the swamp? Release the transcripts!`
      }
    ],
    choices: [
      {
        id: 'r_survive',
        text: `Create distance — have the press secretary state that the President takes no position on individual cases`,
        risk: 'low',
        tooltip: `Safe but cold. Mitchell will remember. The base will accept it. The story fades in 72 hours.`,
      },
      {
        id: 'r_gen_mitchell_testify',
        text: `Ask Mitchell to testify voluntarily before the Senate Ethics Committee to clear his name`,
        risk: 'medium',
        tooltip: `Turns mercy into accountability. Mitchell cooperates or Mitchell burns. Either way, you're clean.`,
      },
      {
        id: 'r_impeach',
        text: `Double down on the relationship — defend Mitchell publicly and dare the press to prove wrongdoing`,
        risk: 'nuclear',
        tooltip: `Loyalty play. If Mitchell is clean, you look principled. If he's not, you go down with him.`,
      },
    ],
    stateUpdates: {
      turn: 3,
      currentDate: '2025-02-18',
      approvalRating: Math.max(state.approvalRating - 6, 20),
      legalExposure: Math.min(state.legalExposure + 10, 100),
      crisisLevel: 'elevated' as const,
      currentSceneTitle: 'The Mercy Call',
      currentBriefing:
        `A late-night call to Senator Mitchell leaked. The press is framing ` +
        `it as protection. The silence strategy is compromised. Mitchell ` +
        `chairs Appropriations — cutting him loose has costs.`,
    },
  }),

  c1_b_2: (state: GameState): NarrativeResponse => ({
    narrative:
      `"The documents speak for themselves." \n\nSeven words. The absolute shortest presidential statement on a major national scandal since Dwight Eisenhower. The brevity was painstakingly focus-grouped to convey untouchable authority—a president so far above the sordid fray that he could let the truth simply do its own work. Instead, your silence created a massive vacuum, and the internet immediately filled that vacuum with pure, unadulterated noise. \n\nThree more names emerged overnight, completely unchecked by executive guidance: a Silicon Valley tech mogul whose platform crucially hosts half the federal government's secure cloud infrastructure, a retired four-star general who quietly advises the NSC, and—the one that is currently burning through diplomatic channels like hydrofluoric acid—Ambassador François Delacroix, the fiercely proud French envoy to the United Nations. \n\nParis is incandescent with rage. The Élysée Palace issued an unprecedented statement before breakfast, calling the uncurated document release "a unilateral act of informational aggression against a sovereign ally." The French ambassador to Washington has formally requested an emergency, face-to-face meeting. The damage is cascading rapidly: NATO allies are quietly panicking, asking backdoor channels whether their nationals appear in the unreleased tranches. The State Department is frantically fielding calls from fourteen separate embassies, promising reassurances they have no authority to give. \n\nWhat started as a domestic political scandal has mutated into a full-blown international diplomatic wildfire. Your seven words are currently the only barrier between the White House and a global crisis that no amount of stoic presidential silence can contain. The Attorney General insists the release was legally mandated, but the Secretary of State is threatening to resign if you don't pick up the phone and talk to Paris. You tried to stay out of the mud, but the mud is now flooding the West Wing.`,
    speakerLines: [
      {
        character: 'Chief of Staff',
        line: `The French are outright threatening to withdraw from the Joint Intelligence Sharing Agreement if we don't address Delacroix directly. Fourteen embassies are calling State. "The documents speak for themselves" isn't going to cut it in six different languages.`
      },
      {
        character: 'Attorney General',
        line: `We have a genuine, unprecedented legal question here: do diplomatic immunities strictly apply to conduct predating ambassadorial appointment? The legal answer is no, but the diplomatic consequences of saying so publicly are way above my pay grade.`
      },
      {
        character: 'Senior Strategist',
        line: `This is an absolute gift. A French ambassador in the Epstein files? That's not our problem—that's maximum leverage. Every NATO country that has a name in those documents just became significantly more cooperative on our trade agenda.`
      },
      {
        character: 'Secretary of State',
        line: `Leverage? We are alienating our oldest ally over an unvetted document dump! If you don't call the Élysée Palace in the next ten minutes and offer a joint investigative framework, you will permanently fracture the alliance.`
      }
    ],
    ticker: [
      {
        source: 'Reuters',
        text: `French Ambassador Delacroix identified in Epstein documents; Paris furiously calls release "informational aggression"`
      },
      {
        source: 'AP',
        text: `State Department fielding emergency calls from 14 embassies as foreign names emerge in Epstein files`
      },
      {
        source: 'NYT',
        text: `Retired four-star general advising NSC identified in flight logs; Pentagon hastily launches internal review`
      },
      {
        source: 'CNN',
        text: `NATO allies privately ask whether their nationals appear in unreleased document tranches; panic spreads`
      },
      {
        source: 'Fox News',
        text: `"Seven words and a diplomatic crisis" — White House silence strategy completely backfires internationally`
      },
      {
        source: 'BBC',
        text: `Diplomatic rift widens as US President maintains silence on allied officials named in scandal`
      }
    ],
    choices: [
      {
        id: 'r_survive',
        text: `Engage diplomatically — call the French president directly and offer a joint review framework`,
        risk: 'medium',
        tooltip: `Statecraft. Acknowledges the diplomatic dimension without apologizing. Buys time with allies.`,
      },
      {
        id: 'r_gen_leverage',
        text: `Use the leverage — quietly signal to NATO allies that cooperation on trade yields discretion on names`,
        risk: 'high',
        tooltip: `Realpolitik at its darkest. Effective but morally indefensible if it leaks.`,
      },
      {
        id: 'r_crisis',
        text: `Release all remaining tranches immediately, including foreign nationals, and let every country deal with its own`,
        risk: 'nuclear',
        tooltip: `Scorched earth transparency. Destroys alliances but makes you the global anti-corruption president.`,
      },
    ],
    stateUpdates: {
      turn: 3,
      currentDate: '2025-02-19',
      approvalRating: Math.max(state.approvalRating - 3, 20),
      legalExposure: Math.min(state.legalExposure + 8, 100),
      crisisLevel: 'critical' as const,
      currentSceneTitle: 'The Diplomatic Wildfire',
      currentBriefing:
        `Your silence let the documents do the talking — and they named a ` +
        `French ambassador. Paris is furious. NATO is rattled. Fourteen ` +
        `embassies are calling. This is now an international crisis.`,
    },
  }),

  c1_b_3: (state: GameState): NarrativeResponse => ({
    narrative:
      `The tweet went out at precisely 6:12 AM, long before the communications team had poured their coffee, before the Chief of Staff had finished her morning run, and before anyone with the operational authority to stop it was fully conscious. \n\n"The SWAMP protected these PREDATORS for decades. Names are coming. Every last one. The American people deserve TRUTH, not cover-ups by corrupt politicians!" \n\nEighty-three characters that detonated the Republican Party like a shaped charge. By 8:00 AM, the populist Freedom Caucus had issued a fiery statement of "full-throated, unyielding support." By 9:00 AM, the Senate leadership had panic-called an emergency caucus meeting behind closed doors. By noon, the party had violently fractured along a brutal fault line no one had explicitly mapped: those who believed the President was righteously cleaning house, and those who believed he was intentionally burning it down with them locked inside. \n\nSenator Caldwell went on Morning Joe and explicitly called it "presidential arson." Congressman Rivera took to a massive rally stage and called it "the single most courageous tweet in American history." Three powerful committee chairs have privately threatened to resign their gavels if the White House doesn't walk it back. The establishment wing is actively drafting a letter of condemnation. The populist wing is organizing retaliatory primary rallies. \n\nYou are standing in the smoking wreckage of your own political party. The phones in the West Wing are ringing endlessly, a chorus of angry donors and terrified incumbents. The question isn't whether you can painstakingly put the coalition back together. The question is whether you actually want to, or if the rubble makes a better foundation for a movement that is loyal only to you.`,
    speakerLines: [
      {
        character: 'Chief of Staff',
        line: `You tweeted before I even finished my morning run. I came back to fourteen missed calls and a party split straight down the middle. The Senate caucus is meeting without us. That hasn't happened since the Nixon impeachment.`
      },
      {
        character: 'Senate Majority Leader',
        line: `Mr. President, I've spent twenty grueling years building this caucus. You just blew it apart with a single tweet. I need you to call Caldwell, call Peterson, call Harriman—or I absolutely cannot hold the floor on anything. Not the budget. Not judges. Nothing.`
      },
      {
        character: 'Senior Strategist',
        line: `The old caucus was completely dead weight. Rivera's people are the future—young, digital, utterly fearless. Let the establishment write their pathetic little letter. We'll write the next election without them.`
      },
      {
        character: 'Vice President',
        line: `We need those establishment votes to pass the defense bill next month. If you burn the bridge now, you'll be ruling by executive order for the rest of your term, and the courts will strike half of them down.`
      }
    ],
    ticker: [
      {
        source: 'Truth Social',
        text: `President: "The SWAMP protected these PREDATORS for decades. Names are coming. Every last one."`
      },
      {
        source: 'AP',
        text: `Republican Party brutally fractures after presidential tweet; Freedom Caucus backs President, establishment revolts`
      },
      {
        source: 'CNN',
        text: `Three GOP committee chairs threaten to resign gavels in fierce protest of President's "reckless rhetoric"`
      },
      {
        source: 'NYT',
        text: `Analysis: The tweet that broke the Republican Party — populists vs. institutionalists, leaving no middle ground`
      },
      {
        source: 'Fox News',
        text: `Massive rallies planned in 30 states supporting President's aggressive promise to release "every last name"`
      },
      {
        source: 'Politico',
        text: `GOP Civil War: Donors threaten to pull funding from candidates who don't denounce the President's tweet`
      }
    ],
    choices: [
      {
        id: 'r_survive',
        text: `Broker unity — invite both wings to the White House and negotiate a joint framework for handling the releases`,
        risk: 'medium',
        tooltip: `The peacemaker play. Requires giving something to both sides. The center may hold, barely.`,
      },
      {
        id: 'r_gen_purge_party',
        text: `Purge the establishment — back primary challengers against every Republican who signed the letter`,
        risk: 'nuclear',
        tooltip: `Burn the village to save it. You'll have a smaller, more loyal party — or no party at all.`,
      },
      {
        id: 'r_gen_pivot_bipartisan',
        text: `Pivot to bipartisanship — reach across the aisle and build a coalition with reform-minded Democrats`,
        risk: 'high',
        tooltip: `The Nixon-goes-to-China play. Enrages the base but builds a governing majority. If the Democrats play ball.`,
      },
    ],
    stateUpdates: {
      turn: 3,
      currentDate: '2025-02-18',
      approvalRating: Math.min(state.approvalRating + 4, 75),
      legalExposure: Math.min(state.legalExposure + 5, 100),
      crisisLevel: 'critical' as const,
      currentSceneTitle: 'The Tweet That Broke the Party',
      currentBriefing:
        `Your 6 AM tweet fractured the Republican caucus. Freedom Caucus is ` +
        `with you. Establishment is revolting. Three committee chairs are ` +
        `threatening to walk. The Senate is meeting without you.`,
    },
  }),

  c1_c_1: (state: GameState): NarrativeResponse => ({
    narrative:
      `You aggressively worked the phones, methodically finishing the list at 2:14 AM. Eleven calls. Four resignations successfully secured—Representatives Harmon and Bledsoe, Senator Kirkwood, and Deputy Secretary Ostrowski. Each one folded in entirely different, pathetic ways. Harmon sobbed uncontrollably. Bledsoe aggressively bargained for a preemptive pardon you couldn't legally promise. Kirkwood cynically demanded ironclad assurances about her federal pension. Ostrowski simply whispered, "I understand," and hung up. \n\nThe other seven outright refused, threatened legal retaliation, or completely ignored the secure channel. \n\nBy 6:00 AM, the Washington Post had run the story massive and above the fold: "PRESIDENT CALLED IMPLICATED LAWMAKERS, DEMANDED RESIGNATIONS — SOURCES." The journalistic sourcing is absolutely immaculate—direct, verbatim quotes from two of the most sensitive calls, perfectly timestamped and attributed to "senior officials with direct knowledge." Someone on the other end was wearing a wire, or taping the line. \n\nThe Watergate comparisons sweeping the morning shows aren't just lazy punditry—they are dangerously structural. A sitting president, late at night, personally calling the accused and brutally demanding their departure before the evidence is even publicly processed. The scathing editorial boards will practically write themselves. The four forced resignations are real, tangible wins, quietly devastating to the entrenched Epstein network. But the leaked story of how you obtained them may cost vastly more political capital than the resignations are objectively worth. The Chief of Staff hasn't spoken a single word to you since she threw the Post onto your desk. The silence in the Oval Office is venomous.`,
    speakerLines: [
      {
        character: 'Chief of Staff',
        line: `Four resignations. Good. Direct quotes from your midnight phone calls splashed across the front page of the Post. Disastrous. Someone in that list was wearing a wire, figuratively or literally, and now we are officially the Watergate White House.`
      },
      {
        character: 'Attorney General',
        line: `Demanding resignations from implicated officials is not, strictly speaking, illegal. But it's dangerously close enough that a motivated prosecutor could easily frame it as witness tampering or outright obstruction. I need to know exactly what you said on each call.`
      },
      {
        character: 'Vice President',
        line: `The four resignations are a hard fact. The secret phone calls are a toxic narrative. We urgently need to make sure the fact is bigger than the narrative. I suggest you address this head-on before the Sunday shows cement it for us.`
      },
      {
        character: 'Senate Majority Leader',
        line: `You bypassed the ethics committees, Mr. President. You played judge and executioner in the middle of the night. The caucus is terrified, because if you can do it to Kirkwood, you can do it to any of them.`
      }
    ],
    ticker: [
      {
        source: 'NYT',
        text: `Washington Post bombshell: President personally called implicated lawmakers, aggressively demanded resignations overnight`
      },
      {
        source: 'AP',
        text: `Four officials abruptly resign amid Epstein document fallout; Rep. Harmon, Rep. Bledsoe, Sen. Kirkwood, Dep. Sec. Ostrowski out`
      },
      {
        source: 'CNN',
        text: `Watergate comparisons dangerously intensify as leaked call transcripts reveal unprecedented presidential pressure campaign`
      },
      {
        source: 'Fox News',
        text: `President successfully "cleaned house" — four Epstein-linked officials gone, but did the midnight calls go too far?`
      },
      {
        source: 'Reuters',
        text: `Legal experts fiercely debate whether presidential resignation demands cross the line into obstruction of justice`
      },
      {
        source: 'Politico',
        text: `Paranoia grips Capitol Hill as lawmakers wonder: 'Who else did the President call?'`
      }
    ],
    choices: [
      {
        id: 'r_survive',
        text: `Get ahead of it — release your own account of the calls, framing them as a president doing his duty`,
        risk: 'medium',
        tooltip: `Transparency about the calls. Risky if your account differs from the recordings.`,
      },
      {
        id: 'r_impeach',
        text: `Stonewall — invoke executive privilege over all presidential communications and refuse to discuss the calls`,
        risk: 'high',
        tooltip: `The cover-up is always worse than the crime. But privilege might hold in court. Might.`,
      },
      {
        id: 'r_crisis',
        text: `Escalate — go on national television and announce you'd do it again, then release the remaining names yourself`,
        risk: 'nuclear',
        tooltip: `All-in. If the public backs you, the Post story becomes a footnote. If they don't, it becomes an article of impeachment.`,
      },
    ],
    stateUpdates: {
      turn: 3,
      currentDate: '2025-02-18',
      approvalRating: Math.max(state.approvalRating - 4, 20),
      legalExposure: Math.min(state.legalExposure + 30, 100),
      crisisLevel: 'critical' as const,
      currentSceneTitle: 'The Midnight Calls',
      currentBriefing:
        `Four resignations secured but the calls leaked. The Post has ` +
        `direct quotes. Watergate comparisons are structural, not ` +
        `rhetorical. The AG is worried about obstruction charges.`,
    },
  }),

  c1_c_2: (state: GameState): NarrativeResponse => ({
    narrative:
      `You abruptly stopped after four calls. Something in Representative Bledsoe's trembling voice—the quiet, desperate terror of a man who explicitly knows he is being recorded—made you put the phone down hard. The strategic pivot was incredibly fast: by midnight, you had officially directed the Attorney General to release the next massive tranche of documents, entirely unredacted, directly to the National Archives. \n\nBy morning, the story had violently shifted. Partially. The new documents contain a shocking donor network map, three previously sealed and highly explosive depositions, and a high-resolution photograph of a beloved former secretary of state at an intimate dinner that absolutely no one remembered attending. The media immediately bifurcated: the front pages lead with the salacious new revelations, while page A4 carries the quietly growing story about your midnight calls to politicians. \n\nTwo parallel tracks running simultaneously—the righteous transparency crusade and the shadowy, back-room phone calls. The fatal problem is that both tracks lead directly back to the Oval Office. An investigative reporter from the Times has meticulously connected the timeline: you made private calls to implicated officials and then, mere hours later, released documents that implicated entirely different officials. \n\nThe question she's asking—the central question that will define the next brutal news cycle—is whether you released the documents out of a genuine desire to inform the public, or as a cynical smokescreen to aggressively bury the story of your own ethically dubious calls. The terrifying answer, you realize as you stare at the morning briefing, might be both. You've created a labyrinth of your own making.`,
    speakerLines: [
      {
        character: 'Chief of Staff',
        line: `The pivot bought us exactly half a news cycle. The new docs are leading everywhere except the Times, which is running both stories side by side. Their framing is utterly devastating: "President released documents hours after threatening implicated officials." We need a third story to kill the second one.`
      },
      {
        character: 'Senior Strategist',
        line: `We don't need a third story. We desperately need to own the first one. The documents are real, the names are real, the accountability is real. Let the calls be a historical footnote. History remembers bold results, not messy process.`
      },
      {
        character: 'Attorney General',
        line: `I formally authorized the release at your direct request, which means my fingerprints are all over this too. If the Times convincingly frames the release as a calculated cover-up maneuver, I'm compromised as the chief law enforcement officer. We need our stories completely aligned—immediately.`
      },
      {
        character: 'NYT Reporter',
        line: `Mr. President, can you explain the timing? Why did the document release happen exactly three hours after you hung up with Representative Bledsoe? Was it a distraction tactic?`
      }
    ],
    ticker: [
      {
        source: 'AP',
        text: `New massive tranche of Epstein documents released overnight; complex donor network map and sealed depositions included`
      },
      {
        source: 'NYT',
        text: `Timeline analysis: President made intense calls to implicated officials mere hours before releasing documents implicating others`
      },
      {
        source: 'CNN',
        text: `Damning photograph of former Secretary of State at Epstein-linked dinner surfaces in new document release`
      },
      {
        source: 'Fox News',
        text: `"Two stories, one President" — media split between shocking new revelations and midnight phone call controversy`
      },
      {
        source: 'Reuters',
        text: `AG faces intense scrutiny for authorizing "strategically timed" document release at direct presidential direction`
      },
      {
        source: 'Politico',
        text: `West Wing struggles to control dual narratives as critics allege calculated distraction tactics`
      }
    ],
    choices: [
      {
        id: 'r_survive',
        text: `Align the stories — hold a joint press conference with the AG presenting a unified timeline of transparency`,
        risk: 'medium',
        tooltip: `Coordinated narrative. Works if the AG's testimony matches yours exactly. One discrepancy and it unravels.`,
      },
      {
        id: 'r_gen_third_story',
        text: `Create a third track — announce a victims' compensation fund and pivot the entire narrative to justice`,
        risk: 'low',
        tooltip: `Humanitarian pivot. Changes the emotional register of the story. The calls become background noise.`,
      },
      {
        id: 'r_impeach',
        text: `Go dark — stop all releases, invoke ongoing investigation privilege, and let the two stories exhaust themselves`,
        risk: 'nuclear',
        tooltip: `Silence after a cover-up attempt looks like guilt. But talking might be worse.`,
      },
    ],
    stateUpdates: {
      turn: 3,
      currentDate: '2025-02-18',
      approvalRating: Math.max(state.approvalRating - 3, 20),
      legalExposure: Math.min(state.legalExposure + 20, 100),
      crisisLevel: 'critical' as const,
      currentSceneTitle: 'Two Tracks Running',
      currentBriefing:
        `The document dump partially buried the call story, but the Times ` +
        `connected the timeline. You're running two narratives simultaneously ` +
        `and both lead back to you. The AG is exposed too.`,
    },
  }),

  c1_c_3: (state: GameState): NarrativeResponse => ({
    narrative:
      `The Attorney General of the United States learned she was officially fired from a CNN chyron. Not from you, not from the fiercely loyal Chief of Staff, not from the frantic White House Counsel—from breaking news television. The formal dismissal letter, signed in sharpie but not yet couriered, ruthlessly leaked to Jake Tapper's senior producer at precisely 4:47 PM. \n\nBy 5:00 PM, every network had broken in with special coverage. By 5:15 PM, the phrase "Saturday Night Massacre" was trending globally, dwarfing all other news. By 6:00 PM, the solemn Speaker of the House held an impromptu, hastily lit press conference on the Capitol steps, conspicuously flanked by visibly disturbed members of both parties, and used the word "impeachment" for the very first time in this escalating crisis. \n\nThe comparison to Richard Nixon is no longer rhetorical or metaphorical—it is dangerously procedural. You abruptly fired the chief law enforcement officer of the United States during a massively active, globally watched investigation into high-net-worth individuals with undeniable connections to your own administration. \n\nThe Deputy AG, automatically elevated to Acting AG, has already publicly signaled through backchannels she will not curtail any ongoing federal investigations. The Senate Judiciary Committee has hastily scheduled emergency, televised hearings for Monday morning. Your own party's leadership is currently drafting a carefully worded statement that uses the phrase "deeply concerned"—Washington's traditional, bloodless obituary notice for terminal presidential authority. \n\nThe Oval Office is suffocatingly quiet tonight. It's the specific, terrifying kind of quiet that reliably precedes either a humiliating resignation or a brutal, unsparing constitutional war. The choices are gone; only consequences remain.`,
    speakerLines: [
      {
        character: 'Vice President',
        line: `Mr. President, I've loyally stood by this administration through every single controversy. But abruptly firing the AG during an active, high-profile investigation—I cannot logically defend that on the Sunday shows. And I won't be asked to. We need to discuss what comes next, honestly.`
      },
      {
        character: 'Chief of Staff',
        line: `The Speaker just used the I-word on live television. Six senior members of our own caucus stood right behind her. The Deputy AG isn't our ally—she's a career prosecutor who just got the biggest promotion of her life by default. She has absolute zero incentive to protect us.`
      },
      {
        character: 'Senate Majority Leader',
        line: `I'm losing the caucus rapidly. Twelve senators have gone completely silent—not opposing, not supporting. Just silent. In my experience, silence is the distinct sound of people calculating whether you are going to survive the week.`
      },
      {
        character: 'Senior Strategist',
        line: `The media is calling it a massacre. The base is confused. We need a massive distraction or we need to replace her with an absolute loyalist by midnight. If we look weak now, the sharks will smell the blood in the water.`
      }
    ],
    ticker: [
      {
        source: 'AP',
        text: `Attorney General abruptly fired amid Epstein investigation; Speaker formally invokes impeachment for first time`
      },
      {
        source: 'CNN',
        text: `"Saturday Night Massacre" trends globally as AG learns of stunning firing from television chyron`
      },
      {
        source: 'NYT',
        text: `Acting Deputy AG boldly signals she will not curtail investigations; Senate Judiciary quickly schedules emergency hearings`
      },
      {
        source: 'Fox News',
        text: `White House in complete crisis mode: six GOP members stand with Speaker during shocking impeachment remarks`
      },
      {
        source: 'Reuters',
        text: `Constitutional scholars draw immediate, direct parallels to Nixon's 1973 firing of special prosecutor Archibald Cox`
      },
      {
        source: 'Politico',
        text: `West Wing paralyzed: Staff frantically consulting private attorneys as impeachment talk dominates Capitol`
      }
    ],
    choices: [
      {
        id: 'r_crisis',
        text: `Hold the line — appoint a loyalist AG through recess appointment and dare the Senate to stop you`,
        risk: 'nuclear',
        tooltip: `Constitutional hardball. The courts may block it. The Senate will try. Your base might save you. Might.`,
      },
      {
        id: 'r_survive',
        text: `Compromise — reinstate the AG with a public apology and frame it as "listening to the American people"`,
        risk: 'high',
        tooltip: `Humiliation as strategy. You look weak but you survive. The AG returns with more power than before.`,
      },
      {
        id: 'r_impeach',
        text: `Accept the reality — begin quiet negotiations with Senate leadership about censure in exchange for dropping impeachment`,
        risk: 'medium',
        tooltip: `The soft landing. You take the hit, keep the office, but govern as a lame duck. The alternative is worse.`,
      },
    ],
    stateUpdates: {
      turn: 3,
      currentDate: '2025-02-18',
      approvalRating: Math.max(state.approvalRating - 15, 15),
      legalExposure: Math.min(state.legalExposure + 35, 100),
      crisisLevel: 'constitutional' as const,
      currentSceneTitle: 'Saturday Night',
      currentBriefing:
        `You fired the AG. The Speaker said "impeachment." Your own ` +
        `party is going silent. The Deputy AG won't protect you. ` +
        `This is now a constitutional crisis.`,
    },
  }),

  r_triumph: (state: GameState): NarrativeResponse => ({
    narrative:
      `Six grueling weeks later, you stand alone at the bulletproof window of the Oval Office, silently watching a vivid January sunset paint the dormant South Lawn in hues of deep amber. The monumental Epstein Commission—your commission, born in fire and sustained by ruthless political will—delivered its final, devastating report this morning. \n\nForty-seven sweeping federal indictments. Twelve immediate, high-profile convictions. A completely rewritten, draconian trafficking statute that proudly bears your name. The same skeptical editorial boards that called your actions reckless now publish fawning op-eds calling you courageous. Your approval numbers hit an astronomical 58—higher than your inauguration day. \n\nIt wasn't clean. Real reform never is. Senator Mitchell humiliatingly resigned in the dead of night. Ambassador Delacroix was unceremoniously recalled to Paris in handcuffs, sparking a diplomatic freeze that will take years to thaw. Three of your own most generous mega-donors are currently under federal indictment, their assets frozen. Your party forcefully lost its comfortable illusions and, in the painful process, found something vastly harder and infinitely more durable: an ironclad reputation for accountability that no opposition researcher can ever touch. \n\nThe Chief of Staff quietly enters and sets a heavy crystal tumbler of bourbon on the Resolute Desk—Blanton's, the good stuff, strictly reserved for the rare victories that actually cost blood to achieve. "You know they'll forget," she says, leaning against the doorframe, visibly aged but fiercely proud. "They always forget. By midterms, it'll just be a trivia question." \n\nYou slowly pick up the glass. "They'll forget the salacious details. They won't ever forget that someone finally tried." The ice clinks sharply in the silent room. Outside, the American flag snaps violently in a harsh winter wind that's finally, after weeks of suffocating dead air, moving forward.`,
    speakerLines: [
      {
        character: 'Chief of Staff',
        line: `Fifty-eight percent approval. Forty-seven indictments. And you only made exactly three decisions I completely disagreed with. That's an unprecedented presidential record, by the way—the low number of disagreements, not the approval rating.`
      },
      {
        character: 'Vice President',
        line: `Mr. President, I want you to know—when the special prosecutor subpoenaed the visitor logs, I thought we were completely finished. The fact that we're standing here with a historic transparency legacy instead of a scandal... it's not luck. I see that now.`
      },
      {
        character: 'Senior Strategist',
        line: `We broke the wheel. We actually did it. The donor class is terrified, the base is fiercely loyal, and the opposition has nothing left to attack us with. We own the narrative for the next four years.`
      },
      {
        character: 'Attorney General',
        line: `The DOJ is stronger today than it has been in forty years. The indictments are solid, the convictions will hold on appeal. You gave us the runway to do our jobs, Mr. President. History will judge you kindly.`
      }
    ],
    ticker: [
      {
        source: 'AP',
        text: `Historic Epstein Commission final report released: 47 federal indictments, 12 convictions, sweeping trafficking reform signed into law`
      },
      {
        source: 'NYT',
        text: `Editorial: "A presidency undeniably defined by an unlikely act of courage — the painful decision to let the truth out"`
      },
      {
        source: 'CNN',
        text: `Presidential approval hits stunning 58% — highest since inauguration — following triumphant Epstein Commission report`
      },
      {
        source: 'Reuters',
        text: `Sweeping new anti-trafficking statute signed; bipartisan co-sponsors uniformly credit fierce presidential leadership`
      },
      {
        source: 'Fox News',
        text: `"He did exactly what no one else would" — base wildly celebrates as Epstein accountability arc conclusively ends`
      },
      {
        source: 'Politico',
        text: `Washington remade: How one scandal and a ruthless President dismantled the bipartisan power establishment`
      }
    ],
    choices: [
      {
        id: 'r_gen_end',
        text: `Finish the bourbon. Tomorrow, there will be new crises. Tonight, this is enough.`,
        risk: 'low',
        tooltip: `The story ends here. You chose transparency and it held.`,
      },
      {
        id: 'r_gen_end',
        text: `Call the families of the victims. They deserve to hear it from you directly.`,
        risk: 'low',
        tooltip: `One last act of decency. The cameras won't see it. That's the point.`,
      },
      {
        id: 'r_gen_end',
        text: `Start planning the next fight. The trafficking networks are global. This was just the beginning.`,
        risk: 'low',
        tooltip: `The work continues. Legacy isn't a moment — it's a direction.`,
      },
    ],
    stateUpdates: {
      turn: state.turn + 1,
      currentDate: '2025-04-01',
      approvalRating: 58,
      legalExposure: 10,
      crisisLevel: 'routine' as const,
      currentSceneTitle: 'The Sunset Brief',
      currentBriefing:
        `The Epstein Commission delivered its final report. Forty-seven ` +
        `indictments. Twelve convictions. A new trafficking statute. ` +
        `Approval at 58%. The crisis is over. You won.`,
    },
  }),

  r_impeach: (state: GameState): NarrativeResponse => ({
    narrative:
      `The Senate chamber is fuller than you've ever seen it in modern history. Every leather seat is taken, every public gallery is densely packed, the press pool is literally spilling out into the marble hallways. The Chief Justice sits in the presiding chair with the rigid, studied neutrality of a man who has painstakingly rehearsed his historical impartiality. \n\nArticle I: Obstruction of Justice. Article II: Abuse of Power. Article III: Contempt of Congress. \n\nThe House managers methodically present their damning case with the cold, mechanical precision of seasoned prosecutors who confidently know they already have the votes. Your defense team—three exhausted attorneys who reluctantly took the case only after the first four prestigious firms declined—argues tedious process, argues ancient precedent, argues absolutely anything that isn't the undeniable substance. \n\nThe substance is absolutely devastating. Crystal-clear phone recordings. Timestamped executive orders. An undeniable, irrefutable paper trail that leads directly from the Resolute Desk to the shredder and straight back again. Forty-one Republican senators have already quietly signaled to leadership they will vote to convict. You desperately needed thirty-four to survive the trial. You have, at best, twenty-seven. \n\nThe Vice President silently watches the feed from the Naval Observatory, already hosting hushed meetings with transition staff. The Chief of Staff resigned this morning—no formal letter, no press statement, just a perfectly empty desk and a deactivated key card sitting on the blotter. You sit utterly alone in the residence, watching your own trial on a television screen that feels very far from the majestic chamber where your presidency is definitively, brutally ending. The legacy is written in articles of impeachment.`,
    speakerLines: [
      {
        character: 'Attorney General',
        line: `I told you—I told you in the Oval Office, in plain English—that the midnight calls were fatal exposure, that the firings were catastrophic exposure, that every shortcut had a cost. The final cost is sixty-seven votes in a chamber where you needed thirty-four friends. You only have twenty-seven.`
      },
      {
        character: 'Vice President',
        line: `Mr. President, I've formally asked the transition team to begin preliminary operational work. I want you to know this isn't personal disloyalty. This is vital continuity of government. The country desperately needs to see that the institutions hold. Even now. Especially now.`
      },
      {
        character: 'Senate Majority Leader',
        line: `I held the party line as long as I humanly could. But when those recordings came out—your unmistakable voice, your direct words, your explicit instructions—there was simply nothing left to hold. I'm profoundly sorry, Mr. President. I truly am.`
      },
      {
        character: 'Senior Strategist',
        line: `We fought them to a standstill, but the math just isn't there anymore. The donors have abandoned us, the base is demoralized, and the center is gone. It's over. You need to think about your exit strategy before they forcibly drag you out.`
      }
    ],
    ticker: [
      {
        source: 'AP',
        text: `Historic Senate impeachment trial underway; 41 Republican senators signal intent to definitively convict on all three articles`
      },
      {
        source: 'CNN',
        text: `Chief of Staff resigns without statement; perfectly empty desk discovered by shocked morning staff`
      },
      {
        source: 'NYT',
        text: `Vice President begins "preliminary transition work" as presidential conviction appears mathematically certain`
      },
      {
        source: 'Fox News',
        text: `"The secret recordings ended it" — phone calls to implicated officials form undeniable centerpiece of House managers' case`
      },
      {
        source: 'Reuters',
        text: `Constitutional crisis concludes: Senate expected to convict with 67+ votes within the next 48 hours`
      },
      {
        source: 'Politico',
        text: `The Final Days: Inside the isolating, paranoid collapse of a beleaguered presidency`
      }
    ],
    choices: [
      {
        id: 'r_gen_end',
        text: `Resign before the vote. Preserve what dignity remains. Leave on your own terms.`,
        risk: 'low',
        tooltip: `Nixon's exit. You choose the door instead of being pushed through it.`,
      },
      {
        id: 'r_gen_end',
        text: `Fight to the last vote. Make them do it. Make them own it. History is watching.`,
        risk: 'medium',
        tooltip: `Andrew Johnson's play. You lose, but you make them put their names on it.`,
      },
      {
        id: 'r_gen_end',
        text: `Address the nation one last time. Not to defend yourself — to warn them about what comes next.`,
        risk: 'low',
        tooltip: `The final speech. Not about you. About the system that let this happen and will let it happen again.`,
      },
    ],
    stateUpdates: {
      turn: state.turn + 1,
      currentDate: '2025-04-15',
      approvalRating: 23,
      legalExposure: 95,
      crisisLevel: 'constitutional' as const,
      currentSceneTitle: 'The Trial',
      currentBriefing:
        `The Senate is voting to convict. Forty-one Republicans have ` +
        `turned. The recordings were the end. The Vice President is ` +
        `preparing for transition. Your presidency is over.`,
      advisors: state.advisors,
    },
  }),

  r_survive: (state: GameState): NarrativeResponse => ({
    narrative:
      `Spring comes to Washington like a quiet apology—tentative, inadequate, but beautiful anyway. The blooming cherry blossoms along the Tidal Basin are absurdly, almost offensively gorgeous on the morning you formally sign the deeply compromised trafficking reform bill. \n\nIt's a mere quarter of what you originally proposed. The much-touted independent commission was aggressively downgraded to an advisory task force. The special prosecutor's office was quietly and ruthlessly defunded in the omnibus continuing resolution. Twenty-three people were ultimately indicted. Everyone privately agrees it should have been significantly more. \n\nThe approval rating stubbornly settled at 41—survivable, but decidedly not comfortable. It’s the specific kind of number that vividly dictates you can govern but not truly lead, propose but not boldly demand, exist but not define an era. The political party tolerates you the exact way a dysfunctional family tolerates an uncle who told the brutal truth at Thanksgiving: reluctantly grateful, deeply resentful, and quietly hoping you'll be much quieter next time. \n\nThe Chief of Staff is still here. Her loyalty is now expressed through dark-circled exhaustion rather than fiery enthusiasm. She drops the morning folder on your desk. It's noticeably thinner than it used to be. Far fewer people bring you their major problems now, which fundamentally means fewer people genuinely think you possess the political capital to solve them. \n\nYou open the folder. A mundane trade dispute with South Korea. A deeply contested circuit court judicial nomination. The ordinary, grinding machinery of a presidency that narrowly survived but did not remotely triumph. You didn't break the system, but the system didn't break you either. It's enough. In this brutal city, it has to be enough.`,
    speakerLines: [
      {
        character: 'Chief of Staff',
        line: `The bill signing is at ten sharp. The press pool will be small—they're obsessively covering the South Korea tariffs downstairs. Six months ago, you'd have had every single camera in the building. But you're still sitting here. That counts for something. I think.`
      },
      {
        character: 'Vice President',
        line: `The party is already fiercely looking at the midterms. Your name won't be on the ballot, but your long shadow will be. I'll do what I can to publicly frame the Epstein response as a structural win. It was a win. It just doesn't feel like one.`
      },
      {
        character: 'Senior Strategist',
        line: `Forty-one percent. In this intensely polarized climate, after what we just went through, that's not a failure—it's a statistical miracle. We survived a Category 5 constitutional earthquake and the building is still standing. The visible cracks are someone else's problem now.`
      },
      {
        character: 'Attorney General',
        line: `Twenty-three indictments is twenty-three more than anyone else ever got. The system fought us, they neutered the task force, but we put people behind bars. It's a victory, Mr. President. A bloodied one, but a victory.`
      }
    ],
    ticker: [
      {
        source: 'AP',
        text: `President signs highly compromised trafficking reform bill; fierce critics say it falls drastically short of original proposals`
      },
      {
        source: 'NYT',
        text: `Analysis: A diminished presidency quietly endures — Epstein crisis leaves lasting scars on White House authority`
      },
      {
        source: 'CNN',
        text: `Presidential approval frozen at 41% — stable but severely weakened as administration desperately pivots to trade agenda`
      },
      {
        source: 'Fox News',
        text: `"He survived but at what cost?" — Republican base deeply divided on whether Epstein response went nearly far enough`
      },
      {
        source: 'Reuters',
        text: `Special prosecutor's office quietly defunded in continuing resolution; 23 indictments stand as the final, underwhelming tally`
      },
      {
        source: 'Politico',
        text: `The Limping Duck: White House struggles to regain momentum as Congress largely ignores agenda`
      }
    ],
    choices: [
      {
        id: 'r_gen_end',
        text: `Open the folder. South Korea, judicial nominations. The presidency continues. So do you.`,
        risk: 'low',
        tooltip: `The work goes on. Diminished is not defeated. There are still things worth doing.`,
      },
      {
        id: 'r_gen_end',
        text: `Close the folder. Walk to the window. Take one moment before the next crisis arrives.`,
        risk: 'low',
        tooltip: `A breath. You earned it. The cherry blossoms don't care about approval ratings.`,
      },
      {
        id: 'r_gen_end',
        text: `Call the families of the twenty-three indicted victims' survivors. Start the day with purpose.`,
        risk: 'low',
        tooltip: `The human cost. Twenty-three isn't enough, but it's twenty-three more than before you started.`,
      },
    ],
    stateUpdates: {
      turn: state.turn + 1,
      currentDate: '2025-04-10',
      approvalRating: 41,
      legalExposure: 30,
      crisisLevel: 'routine' as const,
      currentSceneTitle: 'Cherry Blossoms',
      currentBriefing:
        `The crisis is over. The compromise bill is signed. Twenty-three ` +
        `indictments. Approval at 41%. You survived, diminished but ` +
        `standing. The ordinary work of the presidency continues.`,
    },
  }),

  r_crisis: (state: GameState): NarrativeResponse => ({
    narrative:
      `The government of the United States has been locked in an unprecedented constitutional standoff for eleven agonizing days. The Supreme Court aggressively issued a 5-4 ruling ordering immediate compliance with congressional subpoenas. The White House Counsel brazenly responded with a twelve-page legal manifesto arguing the ruling is "advisory, not mandatory"—a highly fringe legal theory that hasn't been seriously tested since Andrew Jackson famously told John Marshall to enforce his own decisions. \n\nThe House quickly voted to hold the President of the United States in contempt. The Senate, functionally paralyzed by a bitterly divided caucus that can't even agree on lunch orders, has done absolutely nothing. Federal employees across the bureaucracy are receiving completely conflicting, legally perilous orders: the DOJ vehemently says comply with the Court, the White House forcefully says comply with the President. Two highly decorated federal marshals resigned in protest rather than choose which branch to obey. \n\nThe global markets have plummeted nine percent in eight days, erasing trillions. The European Central Bank issued a severe "stability concern" notice—careful diplomatic language that effectively translates to "we think your country might be failing." \n\nThe reckless investigation, the midnight firings, the overt obstructions—each one perhaps politically defensible in tight isolation—have fatally compounded into something no single political concession can ever resolve. The American system was intricately designed with pressure valves to release tension. You arrogantly welded them all shut. The Joint Chiefs of Staff have not issued a public statement supporting civilian leadership, which is itself a terrifying statement. \n\nThe exhausted Chief of Staff is sitting outside the Oval drafting two distinct documents: a comprehensive plan for complete capitulation, and a formal letter of resignation. She hasn't decided which one to finish first. The clock is ticking down to systemic collapse.`,
    speakerLines: [
      {
        character: 'Chief of Staff',
        line: `Eleven days. The markets are down nine percent. Two federal marshals have resigned. The Joint Chiefs are conspicuously silent—do you truly understand what it means when the military stops talking? It means they're listening to someone else. We have to give something. Anything.`
      },
      {
        character: 'Attorney General',
        line: `The White House Counsel's fringe theory—that a Supreme Court ruling is merely advisory—has zero basis in two hundred years of constitutional law. I will absolutely not instruct the Department of Justice to disregard a binding order. If that's what you're asking, you'll need a new Attorney General. Again.`
      },
      {
        character: 'Vice President',
        line: `Mr. President, the Twenty-Fifth Amendment explicitly exists for dire situations where the presidency is no longer functioning. I am not invoking it today. But I desperately need you to understand that the conversation is happening—not in this room, not yet, but in rooms very close to this one.`
      },
      {
        character: 'Senate Majority Leader',
        line: `You've broken the machine, Mr. President. The gears are grinding to a halt. If you don't comply with the Court by Friday, I will personally walk across the rotunda and ask the Speaker to begin drafting the articles of impeachment.`
      }
    ],
    ticker: [
      {
        source: 'AP',
        text: `Constitutional standoff enters perilous Day 11; White House brazenly defies Supreme Court order on congressional subpoenas`
      },
      {
        source: 'NYT',
        text: `White House Counsel argues SCOTUS ruling is "advisory" — legal scholars universally call theory "unprecedented and deeply dangerous"`
      },
      {
        source: 'CNN',
        text: `Global markets down 9% in 8 days; European Central Bank issues unprecedented "stability concern" notice on U.S. governance`
      },
      {
        source: 'Fox News',
        text: `Joint Chiefs' silence is "deafening" as constitutional crisis deepens; two federal marshals abruptly resign`
      },
      {
        source: 'Reuters',
        text: `25th Amendment discussions actively reported among Cabinet members; Vice President denies invoking but confirms "awareness"`
      },
      {
        source: 'Politico',
        text: `Democracy on the Brink: Inside the West Wing's desperate battle against the other two branches of government`
      }
    ],
    choices: [
      {
        id: 'r_gen_end',
        text: `Comply with the Court. End the standoff. Accept whatever consequences follow.`,
        risk: 'medium',
        tooltip: `Surrender. The republic survives. Your presidency may not. But the alternative is worse.`,
      },
      {
        id: 'r_gen_end',
        text: `Address the nation. Explain your reasoning. Ask the American people to judge between you and the Court.`,
        risk: 'high',
        tooltip: `Populism vs. constitutionalism. You're asking 330 million people to pick a side. They might not pick yours.`,
      },
      {
        id: 'r_gen_end',
        text: `Resign. Not because you were wrong, but because the standoff itself is destroying the country you swore to protect.`,
        risk: 'low',
        tooltip: `The ultimate sacrifice. You leave, but you leave with the argument that you chose the country over yourself.`,
      },
    ],
    stateUpdates: {
      turn: state.turn + 1,
      currentDate: '2025-03-28',
      approvalRating: 29,
      legalExposure: 85,
      crisisLevel: 'constitutional' as const,
      currentSceneTitle: 'The Standoff',
      currentBriefing:
        `Eleven days of constitutional crisis. The Supreme Court has been ` +
        `defied. Markets are crashing. The Joint Chiefs are silent. The ` +
        `Twenty-Fifth Amendment is being discussed. The pressure valves ` +
        `are welded shut.`,
      advisors: state.advisors,
    },
  })
};
