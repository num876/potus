import { GameState, Choice, NewsItem } from '@/types/game';
import { NarrativeResponse } from './narrative-engine';

export const israelBranches: Record<string, (state: GameState) => NarrativeResponse> = {
  israel_start: (state) => ({
    narrative: `The Oval Office feels smaller than usual, its historic curves closing in like a suffocating vice. The brutal, unforgiving winter light cuts through the bulletproof glass, illuminating the dust motes dancing over the Resolute Desk. Scattered across the pristine leather are high-resolution satellite intercepts from the National Geospatial-Intelligence Agency, laid out like a tarot reading forecasting a geopolitical apocalypse. Two heavily armored divisions of the Israel Defense Forces—tanks, mobile artillery, and tens of thousands of infantry—are massing at the border, idling in staging areas as their commanders await the final signal. Prime Minister Netanyahu just hung up on you after a blistering, forty-minute screaming match on the secure line. He invoked the trauma of October 7th no less than twelve times, his voice vibrating with a mixture of righteous fury and calculated political desperation. He made it unequivocally clear: he is sending the armor in, with or without an American blessing.

Your Chief of Staff is pacing a shallow trench into the historic navy-blue carpet, his encrypted phone vibrating ceaselessly in his clenched fist. The political math here in Washington is as brutal as the tactical reality on the ground. Abandon a historic, heavily armed ally in their darkest hour, and you will face a catastrophic revolt not only from the hawkish right, but from your own centrist flank, alienating the donor class precisely when you need them for your reelection war chest. Conversely, if you unequivocally back a ground war, your own intelligence agencies—the CIA and DIA both concurring in an urgent morning brief—assess it will result in apocalyptic civilian casualties, collapse the remnants of the regional order, and ignite a multi-front conflagration involving Hezbollah, Iran, and Houthi proxies.

The Vice President sits perfectly still on the center of the sofa, a marble statue of ruthless political calculation. She hasn't blinked in three minutes, silently measuring the growing distance between your sinking approval numbers and the launch of her inevitable 2028 exploratory committee. The silence stretches, taut as a piano wire, until it threatens to snap the room in half. The decision you make in this room, in the next sixty seconds, won't just define the Sunday morning news cycle; it will permanently rewrite the geopolitical architecture of the Middle East and define your legacy in blood. You can feel the weight of history pressing against the back of your neck.`,
    speakerLines: [
      { character: "Chief of Staff", line: "We have forty-five minutes before the Prime Minister goes on live television. The press corps is frothing. We need a definitive posture, Mr. President. Now." },
      { character: "Vice President", line: "If we greenlight this ground invasion, we own the collateral damage. Every civilian casualty is on us. The progressive base will burn us down in Michigan, Pennsylvania, and Georgia. We can't survive that math." },
      { character: "Senior Strategist", line: "Screw the base, with all due respect. If we look weak on terror right now, the Republicans will run us out of town on a rail. We back Bibi to the hilt, no daylight between us, or we're finished." },
      { character: "Attorney General", line: "From a legal standpoint, unconditionally resupplying them while they ignore our operational constraints opens us to Leahy Law violations. State is already drafting memos." },
      { character: "Secretary of State", line: "Regional partners are begging us to pull the leash. If we don't, the Abraham Accords are dead, and Jordan's monarchy might face a genuine street revolution." }
    ],
    ticker: [
      { source: "NYT", headline: "IDF Armor Masses at Border in Unprecedented Numbers; White House Unusually Silent on Imminent Invasion Plans" },
      { source: "CNN", headline: "Progressive Lawmakers Draft Letter Demanding Immediate Ceasefire, Threaten to Block Pending Defense Authorization" },
      { source: "Fox News", headline: "Weakness in the Oval Office: Will the Commander-in-Chief Abandon Our Closest Ally in the Middle East?" },
      { source: "AP", headline: "Iran's UN Envoy Warns of 'Unprecedented and Devastating Response' if Ground Offensive Proceeds" },
      { source: "Reuters", headline: "Global Markets Tremble: Brent Crude Spikes 6% on Fears of Broader Middle East Conflict" },
      { source: "Truth Social", headline: "@realDonaldTrump: THE WEAKEST PRESIDENT IN HISTORY IS BETRAYING ISRAEL! I WOULD HAVE DEALT WITH THIS IN ONE PHONE CALL!" }
    ],
    choices: [
      { id: "israel_t4_back", label: "Publicly back the offensive, offering full diplomatic cover.", risk: "high" },
      { id: "israel_t4_ceasefire", label: "Draft an emergency UN resolution demanding an immediate ceasefire.", risk: "medium" },
      { id: "israel_t4_qatar", label: "Deploy CIA Director to Doha for an unacknowledged hostage backchannel.", risk: "nuclear" }
    ],
    stateUpdates: {
      turn: 3,
      date: "October 14, 2026",
      approvalRating: (state.approvalRating || 50) - 2,
      legalExposure: state.legalExposure || 10,
      crisisLevel: "critical",
      currentSceneTitle: "The Edge of the Abyss",
      currentBriefing: "Impending IDF ground offensive requires immediate US posture."
    }
  }),

  israel_t4_back: (state) => ({
    narrative: `You gave them the green light, an unconditional promise of American diplomatic cover, and they didn't waste a single second. The IDF's armored advance across the border was swift, brutal, and overwhelmingly broadcast on every major network and social media platform across the globe. By aligning the United States unconditionally with the military offensive, you successfully—though temporarily—placated the hawkish wing of your own party and silenced the bombastic outrage of the Senate Majority Leader. But the diplomatic blowback is already mutating into a Category 5 geopolitical hurricane.

The United Nations Security Council is locked in a bitter emergency session, with the French and British openly circulating a draft resolution that explicitly condemns American complicity in the mounting, undeniable civilian death toll. The footage emerging from the combat zones is horrific and entirely uncontrolled. Meanwhile, deep inside the Pentagon, the National Military Command Center is flashing red warnings. Satellite telemetry confirms that Hezbollah is mobilizing heavily along the Blue Line, emptying subterranean arsenals, while NSA intercepts suggest Iranian Quds Force operatives are moving advanced, precision-guided ballistic missiles out of their silos and into forward firing positions.

Down in the subterranean hum of the Situation Room, the air is thick with the acrid scent of stale coffee, sweat, and barely suppressed panic. Your National Security Advisor stands at the head of the conference table, grimly informing you that Israel's stockpiles of precision-guided munitions—the very weapons supposed to minimize civilian casualties—are depleting vastly faster than anticipated. They are quietly requesting an emergency bypass of Congressional oversight to surge 2,000-pound bunker-buster bombs directly to their forward airbases via military airlift. The Senior Strategist is practically banging his fist on the table, demanding you double down and authorize the airlift to secure the victory. The Attorney General, staring at his legal briefs, reminds you in a terrifyingly calm voice that bypassing the Arms Export Control Act under these deeply controversial circumstances flirts dangerously with illegality, inviting immediate Congressional subpoenas.`,
    speakerLines: [
      { character: "Attorney General", line: "Bypassing the Arms Export Control Act under these circumstances is a massive legal risk. If this leaks—and it will leak—we are looking at televised Congressional hearings." },
      { character: "Senior Strategist", line: "We already bought the ticket, Mr. President, we have to take the ride. If they run out of precision bombs, they start using unguided munitions. The collateral gets infinitely bloodier." },
      { character: "Netanyahu", line: "Your public support is deeply appreciated, my friend, but words do not destroy reinforced subterranean terror tunnels. We need the munitions authorized tonight, or our boys are sitting ducks." },
      { character: "Vice President", line: "We are politically tied to a sinking ship. The European Union is preparing to sanction elements of the IDF. Do you really want to put American cargo planes in the middle of that?" },
      { character: "Chief of Staff", line: "The draft UN resolution has sixty co-sponsors. Even the Brits are wavering. If we veto, we stand completely alone on the world stage." }
    ],
    ticker: [
      { source: "Reuters", headline: "UN Security Council to Vote on Resolution Condemning US Support for Escalating Offensive" },
      { source: "Al Jazeera", headline: "Civilian Casualties Mount as IDF Armor Pushes Deeper into Densely Populated Urban Centers" },
      { source: "Truth Social", headline: "@realDonaldTrump: THE COMMANDER IN CHIEF IS WEAK AND HESITATING! GIVE ISRAEL WHAT THEY NEED NOW!" },
      { source: "AP", headline: "Hezbollah Mobilizes Elite Radwan Forces Along Northern Border, Threatens Immediate Retaliation" },
      { source: "NYT", headline: "State Department Dissent Channel Flooded as Career Diplomats Protest 'Blank Check' Policy" }
    ],
    choices: [
      { id: "israel_t5_escalation", label: "Surge bunker-buster munitions, bypassing Congress.", risk: "nuclear" },
      { id: "israel_t5_negotiation", label: "Refuse the munitions surge, demanding a tactical pause.", risk: "high" },
      { id: "israel_t5_fallout", label: "Veto the UN resolution but publicly criticize the civilian toll.", risk: "medium" }
    ],
    stateUpdates: {
      turn: 4,
      date: "October 16, 2026",
      approvalRating: (state.approvalRating || 50) + 1,
      legalExposure: (state.legalExposure || 10) + 5,
      crisisLevel: "critical",
      currentSceneTitle: "The Cost of Loyalty",
      currentBriefing: "Israel demands emergency munitions amidst severe international backlash."
    }
  }),

  israel_t4_ceasefire: (state) => ({
    narrative: `Your decision to decisively break with decades of entrenched American foreign policy and demand an immediate, humanitarian ceasefire at the United Nations has sent seismic shockwaves through the geopolitical establishment. The progressive wing of your party is joyously hailing you as a principled peacemaker, flooding social media with praise, but the political cost is staggering. The Senate Majority Leader was just on Fox News, his face purple with rage, suggesting your foreign policy is 'naive to the point of criminal dereliction.'

The UN resolution passed overwhelmingly, largely because the United States shockingly abstained rather than exercising its veto. But the enforcement mechanism is functionally non-existent. The IDF has nominally slowed its armored advance but continues executing relentless, targeted airstrikes on urban infrastructure, openly and brazenly defying your explicit public demands. Netanyahu's office didn't just push back; they went for the jugular. They deliberately leaked a highly classified, heavily edited transcript of your last phone call to a sympathetic Israeli newspaper, painting you as dangerously hostile to Jewish survival and utterly oblivious to regional security realities.

The Vice President is currently tucked away in a private dining room at the Hay-Adams, quietly meeting with terrified moderate donors to assure them this is merely a 'temporary tactical recalibration,' desperately trying to stem the catastrophic hemorrhaging of campaign funds. Now, the Arab League has aggressively called your bluff. Smelling blood in the water, they are proposing a joint, multinational peacekeeping force, but they are making an impossible demand: they want United States logistical framework and air support to enforce the proposed buffer zone. Alternatively, your emboldened domestic critics on the left are demanding you halt all offensive weapon shipments indefinitely to force Israeli compliance. The middle ground you tried to chart is evaporating beneath your feet, leaving you surrounded by bad options and worse consequences.`,
    speakerLines: [
      { character: "Senate Majority Leader", line: "You've completely lost the room, Mr. President. AIPAC is threatening to heavily primary six of my most vulnerable incumbents. You have to walk this back." },
      { character: "Chief of Staff", line: "The leak of the classified transcript was a direct, calculated shot across the bow. Bibi isn't just disagreeing with you; he is actively trying to orchestrate your defeat in November." },
      { character: "Vice President", line: "We need a massive off-ramp, and we need it yesterday. If we halt weapon shipments now, we lose Florida, we lose Pennsylvania, and we lose the defense sector permanently." },
      { character: "Secretary of State", line: "The Arab League's offer is real, but it's a trap. If we provide air cover for their peacekeepers, and the IDF fires on them, we're in a proxy war with our own ally." },
      { character: "National Security Advisor", line: "The Israelis are ignoring the UN resolution. Airstrikes resumed twenty minutes ago. Our leverage is zero unless we cut the supply lines." }
    ],
    ticker: [
      { source: "NYT", headline: "President Breaks Historic Precedent, Demands Immediate Ceasefire at UN Despite Israeli Protests" },
      { source: "Fox News", headline: "Senate Leader: President's Middle East Policy 'Naive, Dangerous, and a Betrayal of Our Allies'" },
      { source: "CNN", headline: "Explosive Leaked Call Transcript Shows Bitter, Expletive-Laced Clash Between US and Israeli Leaders" },
      { source: "Reuters", headline: "Arab League Proposes Multinational Peacekeeping Force, Seeks Crucial US Military Backing" },
      { source: "WSJ", headline: "Major Democratic Donors Freeze Campaign Contributions Pending 'Clarity' on Israel Policy" }
    ],
    choices: [
      { id: "israel_t5_fallout", label: "Halt all offensive weapon shipments indefinitely to force compliance.", risk: "nuclear" },
      { id: "israel_t5_negotiation", label: "Commit US logistics to the Arab League peacekeeping proposal.", risk: "high" },
      { id: "israel_t5_escalation", label: "Cave to pressure: walk back the ceasefire demand and re-arm Israel.", risk: "medium" }
    ],
    stateUpdates: {
      turn: 4,
      date: "October 16, 2026",
      approvalRating: (state.approvalRating || 50) - 3,
      legalExposure: state.legalExposure || 10,
      crisisLevel: "elevated",
      currentSceneTitle: "The Peacemaker's Dilemma",
      currentBriefing: "Navigating domestic fallout and allied defiance after demanding a ceasefire."
    }
  }),

  israel_t4_qatar: (state) => ({
    narrative: `The official White House daily schedule claims you are currently resting at Camp David, ostensibly recovering from a mild bout of the flu. In reality, you are buried deep in the subterranean SCIF beneath the West Wing, your eyes locked onto a grainy, highly encrypted feed from the CIA Director stationed in a nondescript luxury hotel in Doha. The high-stakes backchannel negotiation has finally yielded fruit, but the harvest is incredibly poisonous.

Hamas negotiators, operating through Qatari intelligence intermediaries, have put a staggering offer on the table: the immediate release of twenty dual-national hostages, including several high-profile Americans, in exchange for a sweeping six-week cessation of hostilities, the release of five hundred high-value security prisoners from Israeli jails, and the complete withdrawal of IDF armored units from key urban corridors. It is a maximalist, aggressive demand, specifically designed by their leadership to politically humiliate Netanyahu and fracture his fragile coalition government.

The real catch, however, lies in the fine print. The Qataris, acting as the primary brokers, are demanding that the United States act as the sole, official guarantor of the deal. If Israel breaches the ceasefire—even in retaliation for a minor provocation—Washington is contractually expected to publicly sanction Jerusalem and halt arms shipments. Your Chief of Staff is nervously warning that keeping this clandestine channel hidden from the Israelis for much longer is an absolute impossibility; Mossad already suspects something is afoot and has aggressively begun tailing American diplomatic personnel throughout the Gulf. Meanwhile, the commander of JSOC has presented a highly classified, heart-stopping alternative: actionable, tier-one intelligence on the exact subterranean location of a major hostage holding facility. He is aggressively pitching a unilateral American extraction mission that would completely bypass this diplomatic nightmare, but risks a spectacular, bloody failure that could end your presidency overnight.`,
    speakerLines: [
      { character: "NYT Reporter", line: "Mr. President, my international desk is hearing persistent rumors of high-level US intelligence personnel operating in Doha. Should the American people expect a breakthrough, or a breakdown?" },
      { character: "Attorney General", line: "Acting as a formal guarantor of a treaty-level ceasefire without explicit Congressional approval pushes the very outer boundaries of executive authority. We are legally exposed if things go south." },
      { character: "Chief of Staff", line: "Mossad knows. Their station chief basically cornered our CIA liaison in Langley this morning. It's only a matter of time before Netanyahu preempts us by blowing the secret channel up in the press." },
      { character: "CIA Director", line: "The Qatari terms are steep, but it's the only way those Americans are coming home alive. The JSOC option is a coin flip at best. The tunnels are rigged to blow." },
      { character: "Commander, JSOC", line: "Give us the green light, sir. We have the building mapped. We go in fast, we kill the guards, we bring our people home. No diplomatic groveling required." }
    ],
    ticker: [
      { source: "AP", headline: "Rumors Swirl of Secret High-Level Hostage Talks in Gulf as War Rages On Without End" },
      { source: "CNN", headline: "Desperate Families of American Hostages Hold Tearful Candlelight Vigil Outside White House Gates" },
      { source: "Reuters", headline: "Mossad Chief Makes Highly Unusual, Unscheduled Visit to Washington Amidst Diplomatic Tensions" },
      { source: "Fox News", headline: "Is the Weakened Administration Secretly Negotiating with Terrorists Behind Closed Doors?" },
      { source: "Al Jazeera", headline: "Qatari Foreign Ministry Hints at 'Significant Progress' in Indirect Hostage Negotiations" }
    ],
    choices: [
      { id: "israel_t5_escalation", label: "Authorize JSOC operators for a unilateral hostage extraction.", risk: "nuclear" },
      { id: "israel_t5_negotiation", label: "Accept the guarantor role and force the deal on Israel.", risk: "high" },
      { id: "israel_t5_fallout", label: "Leak the Qatari terms to the press to force Israel's hand.", risk: "medium" }
    ],
    stateUpdates: {
      turn: 4,
      date: "October 16, 2026",
      approvalRating: (state.approvalRating || 50) + 0,
      legalExposure: (state.legalExposure || 10) + 10,
      crisisLevel: "elevated",
      currentSceneTitle: "Shadow Diplomacy",
      currentBriefing: "Evaluating a high-risk hostage deal negotiated outside official channels."
    }
  }),

  israel_t5_escalation: (state) => ({
    narrative: `The situation has metastasized far beyond the scope of any conventional National Security Council playbook. By decisively choosing the path of kinetic escalation—whether through surging lethal munitions, abandoning diplomatic off-ramps, or authorizing devastating unilateral kinetic strikes—you have fully committed the vast apparatus of the United States military to a rapidly widening regional war.

The intelligence crossed your desk at 3:00 AM, and the reality was sobering. Last night, a massive, coordinated barrage of Iranian ballistic missiles overwhelmed the vaunted Iron Dome and David's Sling defense systems in northern Israel, striking a major military installation and leaving smoking craters in the tarmac. The response was immediate and merciless. Israeli F-35 fighter jets have just flattened a key Iranian proxy headquarters situated deep within heavily populated Damascus, obliterating the building and killing a senior IRGC general along with dozens of unknown bystanders. The entire region is effectively in flames, a powder keg that has finally found its spark.

The Situation Room is a chaotic cacophony of shouting four-star generals analyzing satellite feeds and terrified political advisors clutching their briefing binders. The Vice President is staring blankly at a Bloomberg terminal displaying oil futures, which have violently spiked thirty percent in the last six hours. The global economy is violently shivering, bracing for a recession-inducing energy crisis. The Senior Strategist is practically vibrating with a grim, apocalyptic validation, aggressively arguing that a decisive, decapitating strike on Iranian nuclear facilities is now not only justified but historically necessary. Meanwhile, the Senate Majority Leader has called on an unsecured line to urgently inform you that a bipartisan coalition of furious lawmakers is drafting a sweeping new Authorization for Use of Military Force (AUMF) that would give you unchecked dictatorial war powers, but would also permanently cement your presidential legacy to a catastrophic Middle Eastern conflagration. Act II is violently ending, and the curtain falls on a world far more dangerous than when you placed your hand on the Bible.`,
    speakerLines: [
      { character: "Vice President", line: "Gas prices will hit seven dollars a gallon by Tuesday morning. The global supply chain is panicking. The re-election campaign is functionally dead unless we stabilize this market today." },
      { character: "Senior Strategist", line: "This is your Churchill moment, Mr. President! We decapitate their nuclear program right now, or we lose the Middle East permanently to Iranian hegemony. Strike hard, strike fast." },
      { character: "Netanyahu", line: "The time for cowardly half-measures and diplomatic stalling is over. We will strike Tehran's nuclear sites tonight, and we expect American B-2 bombers to fly beside ours." },
      { character: "Secretary of Defense", line: "CENTCOM is standing by. We have three carrier strike groups in theater. But if we hit Iran directly, they will swarm our bases in Iraq and Syria. We will take American casualties." },
      { character: "Chief of Staff", line: "The AUMF draft gives you a blank check, but it's a trap. If you sign it, you own every single body bag that comes home for the next four years." }
    ],
    ticker: [
      { source: "CNN", headline: "BREAKING: Regional War Feared as Swarm of Iranian Ballistic Missiles Strike Northern Israeli Base" },
      { source: "Reuters", headline: "Global Oil Markets Panic: Brent Crude Surges 30% Amidst Fears of Strait of Hormuz Closure" },
      { source: "NYT", headline: "Bipartisan Coalition of Senators Draft Sweeping New War Powers Authorization for White House" },
      { source: "AP", headline: "Iran's Supreme Leader Vows 'Crushing, Apocalyptic Retaliation' for Damascus Consulate Strike" },
      { source: "Fox News", headline: "World on the Brink: Will the US Join Israel in Striking Iranian Nuclear Facilities?" },
      { source: "BBC", headline: "European Leaders Call for Emergency UN Session to Avert 'Catastrophic Global Conflict'" }
    ],
    choices: [
      { id: "gen_6_1", label: "Endorse the AUMF and prepare for joint strikes on Iran.", risk: "nuclear" },
      { id: "gen_6_2", label: "Deploy carrier strike groups defensively, refusing offensive operations.", risk: "high" },
      { id: "gen_6_3", label: "Attempt an emergency hotline call with Tehran to freeze escalation.", risk: "medium" }
    ],
    stateUpdates: {
      turn: 5,
      date: "October 20, 2026",
      approvalRating: (state.approvalRating || 50) + 4,
      legalExposure: (state.legalExposure || 10) - 2,
      crisisLevel: "constitutional",
      currentSceneTitle: "The Regional Conflagration",
      currentBriefing: "The Middle East spirals into open war. Decisions required on massive escalation."
    }
  }),

  israel_t5_negotiation: (state) => ({
    narrative: `You firmly pulled the emergency brake on a runaway train, physically dragging the furious combatants to the negotiating table through sheer, unadulterated force of American geopolitical will and economic leverage. The tactical pause currently holds, but it is as fragile as spun glass suspended over a canyon. The Arab League peacekeepers, heavily armed and deeply nervous, are currently staging in the Egyptian desert, and hostage transfers have finally begun. The grueling process involves small, agonizing batches of traumatized civilians moving across checkpoints under the watchful, tense eye of the International Red Cross.

But peace, as you are quickly learning, is proving to be just as politically treacherous as war. By unilaterally forcing this negotiation and acting as the heavy-handed guarantor, you have deeply fractured your historic alliance with Israel. Netanyahu's far-right, fragile coalition has predictably collapsed in furious protest of the ceasefire terms, plunging the entire country into chaotic, bitter snap elections. He blames you entirely for his political demise, aggressively rallying his nationalist base by painting the American President as a traitor to the Jewish state and a sympathizer to terror.

Domestically, the Chief of Staff is desperately trying to manage a full-scale congressional rebellion. The emboldened progressive wing of your party is aggressively demanding you make the pause permanent and tightly tie all future military aid to stringent human rights conditions. Meanwhile, the deep-pocketed defense lobby is funding massive super-PAC primary challenges against your most loyal centrist allies. The Attorney General is fielding urgent, highly classified inquiries from international courts at The Hague, seeking to compel the United States to turn over highly sensitive satellite evidence of alleged war crimes. You've temporarily stopped the bleeding on the battlefield, but the diplomatic, legal, and political wounds back home are deeply infected. The next moves you make will determine if this fragile architectural triumph holds, or collapses into something infinitely worse.`,
    speakerLines: [
      { character: "Chief of Staff", line: "Bibi's government completely fell apart, but he's running a vicious shadow campaign against us in the US press. He's leaking half-truths to Fox News every hour." },
      { character: "Vice President", line: "The progressive caucus is aggressively drafting legislation to strictly condition all future military aid to Israel. We are going to have to whip votes against our own party just to survive." },
      { character: "Attorney General", line: "The ICC formally wants our high-resolution satellite data. If we categorically refuse, we look complicit in alleged war crimes; if we comply, we permanently burn our intelligence sharing with Mossad." },
      { character: "Senate Majority Leader", line: "My centrist members are getting slaughtered by defense industry super-PACs. They think you abandoned a key ally to appease the college campuses." },
      { character: "National Security Advisor", line: "The ceasefire is holding by a thread. An errant rocket from either side, and the whole peace framework incinerates. We need to lock this down." }
    ],
    ticker: [
      { source: "AP", headline: "Fragile Historic Ceasefire Holds as First Wave of Hostages Safely Released to Red Cross Custody" },
      { source: "Fox News", headline: "Israeli Government Collapses in Chaos; Netanyahu Blames 'Historic Betrayal' by US President" },
      { source: "NYT", headline: "Emboldened Progressive Lawmakers Move to Permanently Condition US Military Aid on Human Rights" },
      { source: "CNN", headline: "ICC Investigates Potential War Crimes, Formally Demands Classified American Satellite Intelligence" },
      { source: "WSJ", headline: "Defense Industry Super-PACs Launch Massive Ad Blitz Against President's 'Weak' Foreign Policy" },
      { source: "Reuters", headline: "Arab League Peacekeepers Deploy to Border Zones Under Heavy US Logistical Supervision" }
    ],
    choices: [
      { id: "gen_6_4", label: "Provide satellite data to the ICC, burning Mossad relations.", risk: "nuclear" },
      { id: "gen_6_5", label: "Whip against the progressive aid-conditioning bill to appease the center.", risk: "high" },
      { id: "gen_6_6", label: "Intervene covertly in Israeli snap elections to defeat Netanyahu.", risk: "medium" }
    ],
    stateUpdates: {
      turn: 5,
      date: "October 20, 2026",
      approvalRating: (state.approvalRating || 50) + 2,
      legalExposure: (state.legalExposure || 10) + 5,
      crisisLevel: "elevated",
      currentSceneTitle: "The Fragile Peace",
      currentBriefing: "Managing the domestic and international fallout of a forced ceasefire."
    }
  }),

  israel_t5_fallout: (state) => ({
    narrative: `You desperately tried to thread the geopolitical needle, agonizingly attempting to balance intense domestic outrage with unyielding international obligations, and in the end, you managed to successfully alienate everyone. Your calculated attempts to apply nuanced pressure—whether through halting weapons, leaking diplomatic terms, or maneuvering through the treacherous halls of the UN—have backfired with spectacular, historic devastation. You look utterly weak and indecisive to the hawks, and cynical and hypocritical to the doves.

The administration is bleeding out in the press, drop by agonizing drop. The Senate Majority Leader, sensing the shift in the political winds, has publicly called for a special bipartisan committee to aggressively investigate your 'chaotic, erratic, and dangerous' foreign policy decisions. The final nail in the coffin arrived at dawn: a disgruntled, senior whistleblower at the State Department just dumped two gigabytes of highly classified internal memos directly to the Intercept. The documents vividly detail how your inner circle knowingly bypassed established legal frameworks and ignored military intelligence to manage the escalating crisis.

The Attorney General has formally requested a private meeting in the Oval, bringing their own personal outside counsel—a terrifying omen for any sitting president. The Vice President is conspicuously, deliberately absent from all of your public appearances, actively and coldly distancing herself from the radioactive blast radius as the crisis deepens. Meanwhile, thousands of miles away, the conflict in the Middle East continues as a grinding, bloody, intractable stalemate, indifferent to your political suffering. You have fundamentally lost control of the international narrative, the loyalty of Congress, and potentially the protective legal shield of the presidency itself. The historic walls of the Oval Office are rapidly closing in, suffocating your legacy.`,
    speakerLines: [
      { character: "Attorney General", line: "The State Department document leak explicitly shows we ignored formal internal legal guidance. The Justice Department cannot and will not shield you from a Congressional subpoena on this matter." },
      { character: "Senate Majority Leader", line: "I can't hold my caucus together anymore, Mr. President. The special investigation is happening, with or without my blessing. You need to start thinking about basic political survival." },
      { character: "NYT Reporter", line: "Can the White House firmly comment on widespread rumors that the Vice President is actively considering launching a primary challenge against you in 2028?" },
      { character: "Chief of Staff", line: "The press room is a bloodbath. They are asking if you're going to invoke executive privilege. If you do, it looks like a cover-up. If you don't, they'll subpoena my emails by noon." },
      { character: "Vice President", line: "My team thinks it's best if I handle the domestic infrastructure tour this week. You need to focus on... clearing up this mess with the Senate." }
    ],
    ticker: [
      { source: "The Intercept", headline: "Massive Historic Leak Reveals White House Knowingly Ignored Legal Warnings on Middle East Policy" },
      { source: "CNN", headline: "Senate Formally Announces Special Select Committee to Investigate Executive Foreign Policy Mismanagement" },
      { source: "Fox News", headline: "Administration in Absolute Freefall: Is the President Mentally and Legally Fit to Lead?" },
      { source: "Reuters", headline: "Vice President Conspicuously Distances Herself from President's Collapsing Middle East Strategy" },
      { source: "WSJ", headline: "Attorney General Seeks Outside Counsel as White House Braces for Devastating Subpoenas" },
      { source: "AP", headline: "Middle East Conflict Grinds On in Bloody Stalemate as US Diplomatic Influence Completely Evaporates" }
    ],
    choices: [
      { id: "gen_6_7", label: "Invoke Executive Privilege to block all Congressional subpoenas.", risk: "nuclear" },
      { id: "gen_6_8", label: "Fire the Secretary of State as a scapegoat for the policy failure.", risk: "high" },
      { id: "gen_6_9", label: "Address the nation in primetime, admitting missteps and pivoting.", risk: "medium" }
    ],
    stateUpdates: {
      turn: 5,
      date: "October 20, 2026",
      approvalRating: (state.approvalRating || 50) - 6,
      legalExposure: (state.legalExposure || 10) + 15,
      crisisLevel: "constitutional",
      currentSceneTitle: "The Collapse of Consensus",
      currentBriefing: "Administration faces existential threat from leaks and investigations."
    }
  })
};
