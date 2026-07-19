import { GameState, Choice, NewsItem } from '@/types/game';
import { NarrativeResponse } from './narrative-engine';

export const borderBranches: Record<string, (state: GameState) => NarrativeResponse> = {
  border_start: (state) => ({
    narrative: `The Oval Office feels smaller today, its walls closing in with the suffocating pressure of a constitutional crisis that was entirely preventable but undeniably inevitable. Outside the blast-proof windows, the sterile bureaucracy of Washington hums along, oblivious to the fact that the fragile American order is fracturing exactly 1,500 miles away. The Governor of Texas, emboldened by plummeting federal approval ratings and an insatiable right-wing media apparatus, has officially ordered the State Guard to seize Shelby Park in Eagle Pass. They aren't just holding the line—they are actively rewriting the jurisdiction of the United States. Under the blazing Texas sun, state forces have strung miles of wicked concertina wire across federal land, physically barricading Customs and Border Protection agents from accessing the riverfront. It is nullification in everything but name, a slow-motion secession broadcast in high-definition. Across the Rio Grande, in Piedras Negras, a sprawling and desperate migrant caravan of roughly 4,000 people has amassed, their fires dotting the riverbank like a besieging army. Every cable network has abandoned their scheduled programming for split screens: on one side, camouflaged guardsmen unspooling razor wire with grim determination; on the other, federal agents sitting helplessly in their air-conditioned SUVs, waiting for orders that haven't come. You have a towering stack of memorandums on the Resolute Desk from the Department of Justice, meticulously outlining the legal avenues—Title 10 invocations, emergency injunctions, Supremacy Clause maneuvers. But the Attorney General's bloodless, exhausted face tells you everything you need to know: the courts will be far too slow to stop the bleeding. This is no longer a sterile legal dispute to be litigated by men in expensive suits. It is a raw, visceral test of the state's monopoly on violence. If the federal government cannot control its own sovereign borders, does it even exist? The silence in the room is deafening. Every advisor is calculating their own political survival, waiting for you to either blink or draw blood.`,
    speakerLines: [
      { character: `Chief of Staff`, line: `The optics are radioactive. If we send in federal muscle, they'll loop footage of a war on Texas until Election Day. We'll be handing them a martyr.` },
      { character: `Senior Strategist`, line: `If we don't act tonight, you're the first President since Buchanan to let a state secede in slow motion. The base will never forgive you.` },
      { character: `Attorney General`, line: `I've prepared the injunction, but let's be clear: a piece of paper won't stop guys in body armor. You're asking for a legal fix to a tactical problem.` },
      { character: `Vice President`, line: `We have to consider the long game. If someone gets shot down there, the blood is on this administration. We cannot afford a Kent State on the border.` },
      { character: `Senate Majority Leader`, line: `I've got twenty senators ready to jump ship if you federalize the Guard. You do this, and you do it alone, Mr. President.` }
    ],
    ticker: [
      { id: `bb_t1`, source: `CNN`, headline: `STANDOFF IN TEXAS: STATE GUARD BARS FEDERAL AGENTS FROM BORDER IN UNPRECEDENTED DEFIANCE`, urgency: `breaking`, requiresResponse: true },
      { id: `bb_t2`, source: `Fox News`, headline: `GOV VOWS TO "HOLD THE LINE" AGAINST OPEN BORDER INVASION AS WASHINGTON DITHERS`, urgency: `high`, requiresResponse: false },
      { id: `bb_t3`, source: `Reuters`, headline: `Peso dips sharply as US constitutional crisis looms at southern border; markets price in instability`, urgency: `medium`, requiresResponse: false },
      { id: `bb_t3_a`, source: `AP`, headline: `Texas Adjutant General issues statement refusing to yield ground without "explicit legal compulsion"`, urgency: `high`, requiresResponse: false },
      { id: `bb_t3_b`, source: `Truth Social`, headline: `PATRIOTS ARE HEADING TO THE BORDER! The federal government has failed us! #HoldTheLine`, urgency: `medium`, requiresResponse: false }
    ],
    choices: [
      { id: `border_federalize`, label: `Federalize the Texas National Guard`, risk: `nuclear`, hint: `Assert federal supremacy instantly. High risk of mutiny.` },
      { id: `border_back_governor`, label: `Cede the sector to Texas temporarily`, risk: `high`, hint: `Avoid a physical confrontation, but look incredibly weak to the left.` },
      { id: `border_doj_injunction`, label: `File an emergency DOJ injunction and freeze funding`, risk: `medium`, hint: `The procedural play. Slow, but legally sound.` }
    ],
    stateUpdates: {
      turn: state.turn + 1,
      date: `October 15, 2025`,
      crisisLevel: `critical`,
      currentSceneTitle: `The Standoff at Eagle Pass`,
      currentBriefing: `Texas has seized the border. You must decide whether to escalate to a constitutional crisis or back down.`,
      approvalRating: state.approvalRating - 2,
    }
  }),

  border_federalize: (state) => ({
    narrative: `You signed the executive order to federalize the Texas National Guard, an act of sheer institutional brute force meant to crush the rebellion before it could metastasize. It was supposed to be a clean, bloodless decapitation of the Governor's renegade forces, a stark reminder that Abraham Lincoln settled the question of federal supremacy with iron and blood in 1865. It wasn't. Thirty minutes after the order was formally transmitted through the labyrinth of the Pentagon, the Adjutant General of Texas—a two-star general with political ambitions of his own—went on national television. Flanked by armed guardsmen, he calmly announced he would refuse to execute 'unlawful and treasonous orders from a compromised commander-in-chief.' In an instant, the United States military chain of command fractured. The chaos was immediate and catastrophic. Some units, loyal to their federal oath, have complied, quietly stowing their gear and returning to barracks under the furious glares of their comrades. But others have openly stripped the federal insignia from their uniforms, pledged their undying loyalty to Austin, and begun fortifying their positions. The Pentagon is completely paralyzed, the Joint Chiefs terrified of sparking a blue-on-blue firefight on American soil that would shatter the military forever. Meanwhile, the situation on the ground is spiraling. A detachment of CBP agents is currently trapped inside a Marriott in Del Rio, surrounded by a screaming, furious crowd waving Gadsden flags, AR-15s, and crude effigies of you. The local police have refused to disperse the mob, claiming they lack the manpower. You have effectively pulled the pin on a constitutional grenade, rolled it into the center of the Situation Room, and now every single person in the room is staring at you in breathless horror, waiting to see if you throw yourself on it or toss it back.`,
    speakerLines: [
      { character: `Attorney General`, line: `Sir, under the UCMJ, the mutinous officers are committing outright sedition. I need your immediate authorization to send the FBI Hostage Rescue Team to apprehend the Adjutant General.` },
      { character: `Vice President`, line: `Are you completely insane? You want to send federal law enforcement to arrest a two-star general in the middle of a heavily armed camp? That's a suicide mission.` },
      { character: `Chief of Staff`, line: `The Pentagon is stonewalling us. The Chairman of the Joint Chiefs just told me he needs 'clarification' before moving regular Army units. They're terrified of firing on Americans.` },
      { character: `Senior Strategist`, line: `We cross the Rubicon here. You back down now, and the presidency is permanently neutered. You have to crush this, or they will.` },
      { character: `NYT Reporter`, line: `Mr. President, rumors are circulating that regular Army units at Fort Cavazos have been placed on high alert. Are we preparing for military action against Texas?` }
    ],
    ticker: [
      { id: `bb_t4`, source: `AP`, headline: `TEXAS GUARD COMMANDER REFUSES FEDERALIZATION ORDER, CITES "UNLAWFUL" DIRECTIVE FROM WHITE HOUSE`, urgency: `breaking`, requiresResponse: true },
      { id: `bb_t5`, source: `NYT`, headline: `Constitutional scholars warn of unprecedented military crisis as chain of command shatters`, urgency: `high`, requiresResponse: false },
      { id: `bb_t6`, source: `Truth Social`, headline: `TEXAS STANDS STRONG against the federal tyranny! Do not comply with the illegitimate orders!`, urgency: `medium`, requiresResponse: false },
      { id: `bb_t6_a`, source: `CNN`, headline: `CBP AGENTS BARRICADED IN DEL RIO HOTEL AS ARMED MILITIAS SURROUND BUILDING`, urgency: `breaking`, requiresResponse: true },
      { id: `bb_t6_b`, source: `Reuters`, headline: `Pentagon silent as Joint Chiefs reportedly hold emergency closed-door session on troop deployments`, urgency: `high`, requiresResponse: false }
    ],
    choices: [
      { id: `border_t14_escalation`, label: `Order the FBI to arrest the mutinous Guard commanders`, risk: `nuclear`, hint: `Total escalation. Could spark a physical shootout with state forces.` },
      { id: `border_t14_stalemate`, label: `Send the VP to Austin to negotiate a face-saving exit`, risk: `medium`, hint: `Buys time, but acknowledges the Governor as a sovereign equal.` },
      { id: `border_t14_capitulation`, label: `Order CBP to stand down and avoid confrontation`, risk: `high`, hint: `Surrender the border unconditionally to prevent domestic bloodshed.` }
    ],
    stateUpdates: {
      turn: 13,
      date: `October 16, 2025`,
      crisisLevel: `constitutional`,
      currentSceneTitle: `Mutiny`,
      currentBriefing: `The military chain of command has fractured. You are on the brink of civil conflict.`,
      approvalByGroup: { ...state.approvalByGroup, maga_base: Math.min(99, (state.approvalByGroup?.maga_base || 50) + 5) }
    }
  }),

  border_back_governor: (state) => ({
    narrative: `You blinked. Faced with the apocalyptic prospect of an armed clash between Americans, you prioritized de-escalation, ordering Customs and Border Protection to withdraw entirely from the contested sectors. In doing so, you have functionally surrendered the enforcement of federal immigration law to the Texas Department of Public Safety. The Governor wasted no time seizing the narrative. Within hours, he orchestrated a triumphant, prime-time victory rally right on the banks of the Rio Grande. Flanked by miles of jagged concertina wire and rows of stone-faced state troopers, he painted himself as the conquering hero who stared down the leviathan of Washington and forced it into submission. The right-wing media ecosystem is in a state of euphoric overdrive, elevating him to a mythological status while branding you a coward. But the fallout within your own coalition is apocalyptic. The progressive caucus is in open revolt, publicly flooding the zone with calls for primary challengers and accusing you of abandoning vulnerable migrants to a rogue state apparatus. The ACLU has rapidly filed a sweeping, multi-district civil rights lawsuit against your administration, citing a catastrophic dereliction of constitutional duty. Worse still, the human cost of your retreat became agonizingly clear overnight. Raw, unedited drone footage leaked onto social media showing Texas troopers aggressively shoving a terrified migrant family—a mother and her young child—back into the deep, churning currents of the river. The mother and child are currently missing, presumed swept away. You chose to project restraint to avoid a constitutional meltdown, but instead, you purchased a profound moral catastrophe that makes you look entirely impotent, bleeding political capital from every conceivable artery.`,
    speakerLines: [
      { character: `NYT Reporter`, line: `Mr. President, can you confirm your administration has functionally ceded sovereignty of the southern border to a state government, despite federal law?` },
      { character: `Senior Strategist`, line: `We are bleeding out from a thousand cuts. The base thinks you're a spineless coward, and the moderates think you're dangerously incompetent.` },
      { character: `Chief of Staff`, line: `The UN Human Rights Council is drafting a condemnation resolution over the missing child. Our European allies are asking if we still control our own territory.` },
      { character: `Vice President`, line: `We avoided a shooting war, but we lost the moral high ground. We need to find a way to reassert authority without sending in the cavalry.` },
      { character: `Senate Majority Leader`, line: `I can't hold the progressive wing back anymore. They're drafting a censure resolution. You need to do something to show you haven't totally capitulated.` }
    ],
    ticker: [
      { id: `bb_t7`, source: `CNN`, headline: `PROGRESSIVES OUTRAGED AS WHITE HOUSE CEDES BORDER TO TEXAS; CALLS FOR PRIMARY CHALLENGES MOUNT`, urgency: `high`, requiresResponse: true },
      { id: `bb_t8`, source: `Fox News`, headline: `Texas Governor secures border where Washington failed, hailed as national hero by conservatives`, urgency: `high`, requiresResponse: false },
      { id: `bb_t9`, source: `AP`, headline: `ACLU files emergency lawsuit against administration over unprecedented border retreat`, urgency: `medium`, requiresResponse: false },
      { id: `bb_t10`, source: `Reuters`, headline: `GRAPHIC: Video emerges of migrants being pushed into treacherous river currents by state troopers`, urgency: `breaking`, requiresResponse: true },
      { id: `bb_t10_a`, source: `NYT`, headline: `Search underway for missing mother and child after river altercation; White House silent`, urgency: `high`, requiresResponse: false }
    ],
    choices: [
      { id: `border_t14_escalation`, label: `Reverse course violently. Send federal marshals to dismantle the wire.`, risk: `nuclear`, hint: `A drastic flip-flop that guarantees a violent physical clash.` },
      { id: `border_t14_capitulation`, label: `Blame Congress for failing to pass immigration reform`, risk: `medium`, hint: `The classic Washington pivot. Deflects blame but solves absolutely nothing.` },
      { id: `border_t14_stalemate`, label: `Threaten Mexico with tariffs to stop caravans`, risk: `high`, hint: `Outsource the solution to a foreign power. Destabilizes the entire continental economy.` }
    ],
    stateUpdates: {
      turn: 13,
      date: `October 16, 2025`,
      crisisLevel: `elevated`,
      approvalRating: state.approvalRating - 6,
      currentSceneTitle: `The Retreat`,
      currentBriefing: `You backed down, and the political fallout is devastating. The border is now out of your control.`
    }
  }),

  border_doj_injunction: (state) => ({
    narrative: `The Department of Justice filed an emergency injunction and methodically froze millions in federal highway and infrastructure funds destined for Texas. It was the textbook, sterile response—the precise, measured maneuver your white-shoe lawyers aggressively championed. It is also proving to be entirely inadequate for the blistering speed of modern partisan warfare. Late last night, the ultra-conservative Fifth Circuit Court of Appeals issued an administrative stay on your injunction, effectively buying the Governor weeks of uninterrupted time to entrench his forces. Emboldened by this judicial cover and the perception of a paralyzed Washington, an unprecedented wave of out-of-state militias, accelerationists, and self-proclaimed 'patriot' groups are pouring into Eagle Pass by the thousands. They are heavily armed with AR-15s, establishing sophisticated tactical encampments, and brazenly conducting unauthorized, rogue 'patrols' along the riverfront in full tactical gear. The FBI Director, looking more exhausted than you've ever seen him, just delivered a chilling classified brief in the Oval Office: the concentration of heavily armed, anti-government extremists in one localized area has created a catastrophic tinderbox. They are intercepting federal radio frequencies and harassing local law enforcement. A single misinterpretation of a movement—a twitch by a CBP agent, a panicked run by a migrant, a misfired rifle—could instantly precipitate a mass casualty event that dwarfs Waco. By playing it strictly by the book, placing your faith in the sluggish machinery of the courts, you have allowed a localized political stunt to metastasize into a sprawling, militarized occupation that threatens to spiral into widespread domestic insurgency.`,
    speakerLines: [
      { character: `Attorney General`, line: `We have to respect the Fifth Circuit's stay, Sir. Defying a direct federal court order would precipitate a constitutional crisis we cannot legally defend.` },
      { character: `Chief of Staff`, line: `We already have a constitutional crisis, John! There are guys in Level IV plate carriers treating the sovereign border of the United States like a weekend paintball course!` },
      { character: `Senior Strategist`, line: `The courts are laughing at us. The Governor is playing 4D chess with heavily armed paramilitaries, and we're filing paperwork. We look irredeemably weak.` },
      { character: `Vice President`, line: `If we intervene militarily now, the militias will use it as their Lexington and Concord. We are boxed into a corner by our own respect for the rule of law.` },
      { character: `Senate Majority Leader`, line: `My donors are panicking. The border looks like a warzone, and the FBI is warning about domestic terror plots. Fix this before someone gets killed.` }
    ],
    ticker: [
      { id: `bb_t11`, source: `NYT`, headline: `Appeals court pauses DOJ injunction against Texas border barriers, citing "state security interests"`, urgency: `high`, requiresResponse: false },
      { id: `bb_t12`, source: `Reuters`, headline: `Armed militias flock to Eagle Pass by the thousands following court ruling; local authorities overwhelmed`, urgency: `breaking`, requiresResponse: true },
      { id: `bb_t13`, source: `CNN`, headline: `FBI director warns of unprecedented domestic terror threat at southern border as paramilitaries gather`, urgency: `high`, requiresResponse: true },
      { id: `bb_t13_a`, source: `AP`, headline: `Federal highway funding freeze sparks fury among Texas business leaders; supply chains threatened`, urgency: `medium`, requiresResponse: false },
      { id: `bb_t13_b`, source: `Fox News`, headline: `Patriot groups vow to defend Texas from federal overreach as tensions reach boiling point`, urgency: `medium`, requiresResponse: false }
    ],
    choices: [
      { id: `border_t14_escalation`, label: `Deploy military drones and Special Forces as "advisors"`, risk: `nuclear`, hint: `Violates Posse Comitatus norms to establish total tactical dominance.` },
      { id: `border_t14_stalemate`, label: `Federalize the highways to choke off militia supply lines`, risk: `high`, hint: `Aggressive logistics block, but creates massive civilian disruption.` },
      { id: `border_t14_capitulation`, label: `Offer a massive border security funding concession to the Governor`, risk: `medium`, hint: `Buy your way out of the crisis. Humiliating but highly effective.` }
    ],
    stateUpdates: {
      turn: 13,
      date: `October 16, 2025`,
      crisisLevel: `critical`,
      approvalRating: state.approvalRating - 1,
      currentSceneTitle: `By The Book`,
      currentBriefing: `The courts have stalled you, and militias are seizing the initiative. You need a new strategy.`
    }
  }),

  border_t14_escalation: (state) => ({
    narrative: `The United States has not witnessed this level of apocalyptic domestic military tension since the desegregation of Little Rock, and even that comparison feels terrifyingly inadequate. Heavily armed federal forces and entrenched state troopers are now locked in a literal, weapons-hot standoff along the dusty banks of the Rio Grande. The 101st Airborne has been aggressively staged just outside San Antonio, their massive logistics tail terrifying local residents, while Apache attack helicopters fly low, aggressive patrols over the contested sectors, their rotor wash kicking up blinding dust. In Austin, the Texas Governor has called an emergency special session of the state legislature to debate sweeping, historic 'sovereignty measures' that legal scholars are openly comparing to the articles of secession. The economic fallout has been swift and brutal: global markets are in absolute freefall, with the S&P 500 shedding 8% this morning as Wall Street prices in the genuine possibility of a second American Civil War. Our closest allies in Europe are frantically dialing the State Department expressing 'grave concern' regarding the stability of the nuclear arsenal, while state-run media in Beijing and Moscow are running gleeful, around-the-clock propaganda detailing the spectacular collapse of the American empire. Inside the claustrophobic confines of the West Wing, the air is thick with paranoia, exhaustion, and the metallic tang of fear. You have forcefully asserted the absolute supremacy of the federal government, but the immediate cost is a shattered nation teetering perilously on the edge of the abyss. The very next order you give won't merely determine the fate of your presidency—it may fundamentally dictate whether the American republic survives the week intact.`,
    speakerLines: [
      { character: `Senate Majority Leader`, line: `Mr. President, half my caucus is drafting articles of impeachment right now, and the other half is buying bulk survival gear. You have to de-escalate this madness immediately.` },
      { character: `Vice President`, line: `We absolutely cannot back down now. If we pull the federal troops back after this show of force, the federal government ceases to be the supreme law of the land. We become a failed state.` },
      { character: `Chief of Staff`, line: `The Chairman of the Joint Chiefs is warning that a single negligent discharge down there will trigger a bloodbath. The troops are exhausted and scared.` },
      { character: `Senior Strategist`, line: `The world is watching us tear ourselves apart. The Chinese are already escalating in the South China Sea because they know we're totally paralyzed at home.` },
      { character: `Attorney General`, line: `Legally, you have the high ground. Practically, if you arrest the Governor, his supporters will storm the state capitol. We are out of good options.` }
    ],
    ticker: [
      { id: `bb_t14`, source: `AP`, headline: `FEDERAL AND STATE FORCES IN ARMED STANDOFF AT EAGLE PASS; WEAPONS DRAWN`, urgency: `breaking`, requiresResponse: true },
      { id: `bb_t15`, source: `Reuters`, headline: `Global markets tumble violently as US domestic crisis intensifies; investors flee to gold`, urgency: `high`, requiresResponse: false },
      { id: `bb_t16`, source: `Fox News`, headline: `Is this the end of the Republic? State sovereignty on trial as military helicopters circle Texas`, urgency: `high`, requiresResponse: false },
      { id: `bb_t16_a`, source: `CNN`, headline: `TEXAS LEGISLATURE CONVENES EMERGENCY SESSION TO DEBATE "SOVEREIGNTY MEASURES"`, urgency: `breaking`, requiresResponse: true },
      { id: `bb_t16_b`, source: `NYT`, headline: `European allies express "grave alarm" over US stability; emergency NATO meeting requested`, urgency: `medium`, requiresResponse: false }
    ],
    choices: [
      { id: `gen_15_1`, label: `Deliver a prime-time address threatening martial law`, risk: `nuclear`, hint: `The ultimate, irrevocable escalation of executive power.` },
      { id: `gen_15_2`, label: `Secretly meet with the Governor at a neutral site`, risk: `high`, hint: `Bypass the posturing to strike a desperate, off-the-books deal.` },
      { id: `gen_15_3`, label: `Order the military to hold the line but not engage`, risk: `medium`, hint: `Maintain the terrifying standoff and pray Texas blinks first.` }
    ],
    stateUpdates: {
      turn: 14,
      date: `October 18, 2025`,
      crisisLevel: `constitutional`,
      approvalRating: state.approvalRating - 5,
      currentSceneTitle: `The Brink`,
      currentBriefing: `Armed conflict on American soil is a very real possibility. The world is watching.`
    }
  }),

  border_t14_capitulation: (state) => ({
    narrative: `The administration has officially and spectacularly surrendered its sovereign authority over the southern border, executing the most humiliating executive retreat in modern American history. The state of Texas is now brazenly operating a fully independent immigration policy, and the contagion of defiance is spreading with terrifying speed. Other conservative governors are rushing to mimic the successful playbook. The Governor of Florida just triumphantly announced a state-run naval blockade in the Gulf of Mexico, intercepting vessels without federal oversight. You have established a lethal, irreversible precedent: the federal government of the United States will fold if a rogue state simply brings enough firepower and audacity to the negotiating table. The political devastation is absolute. Your approval ratings have crashed through the floor to historic, Nixonian lows, currently stagnating somewhere in the agonizingly high twenties. The furious progressive wing of your own party is no longer just complaining—they are actively, aggressively drafting articles of impeachment against you for gross dereliction of constitutional duty. Meanwhile, the conservative media ecosystem ruthlessly mocks you around the clock as a frail, terrified, lame-duck occupant of a deeply hollowed-out office. The constitutional order remains technically, legally intact on paper, but the institution of the presidency has been permanently, perhaps fatally, weakened. You managed to survive the immediate physical crisis, preventing a shootout on American soil, but the cost was astronomical. You lost the border, you lost the narrative, and in the eyes of the world, you lost the country.`,
    speakerLines: [
      { character: `Chief of Staff`, line: `Sir, I've received three cabinet resignations this morning alone. They're terrified. They don't want their names attached to the administration that broke the union.` },
      { character: `NYT Reporter`, line: `Mr. President, given the catastrophic collapse in public confidence and the open defiance of federal law by multiple states, have you considered resigning?` },
      { character: `Vice President`, line: `We have to find a way to project strength, somewhere, anywhere. The perception of our weakness is inviting aggression from every adversary we have.` },
      { character: `Senior Strategist`, line: `The party is abandoning us. Donors are freezing their accounts, and vulnerable senators won't even return my phone calls. We are utterly isolated.` },
      { character: `Attorney General`, line: `The legal precedent we just set is a nightmare. Any state with a grievance and a National Guard unit now knows they can hold the federal government hostage.` }
    ],
    ticker: [
      { id: `bb_t17`, source: `CNN`, headline: `WHITE HOUSE SURRENDERS BORDER CONTROL TO TEXAS IN HISTORIC DEFEAT FOR FEDERAL AUTHORITY`, urgency: `breaking`, requiresResponse: true },
      { id: `bb_t18`, source: `AP`, headline: `Florida announces plans to launch state-run naval patrols in Gulf, mimicking Texas defiance`, urgency: `high`, requiresResponse: false },
      { id: `bb_t19`, source: `Truth Social`, headline: `THE WEAKEST PRESIDENT IN HISTORY! TOTAL CAPITULATION! AMERICA IS NO LONGER A NATION!`, urgency: `medium`, requiresResponse: false },
      { id: `bb_t19_a`, source: `Reuters`, headline: `Progressive lawmakers publicly float articles of impeachment against President over border retreat`, urgency: `high`, requiresResponse: false },
      { id: `bb_t19_b`, source: `NYT`, headline: `Presidential approval rating plummets to 28%, lowest recorded since modern polling began`, urgency: `medium`, requiresResponse: false }
    ],
    choices: [
      { id: `gen_15_4`, label: `Fire the Chief of Staff and announce a major cabinet shakeup`, risk: `nuclear`, hint: `A desperate, bloody attempt to show you are still in command.` },
      { id: `gen_15_5`, label: `Plead with the progressive caucus to abandon impeachment`, risk: `high`, hint: `Begging your own party for political survival.` },
      { id: `gen_15_6`, label: `Pivot entirely to foreign policy to distract the press`, risk: `medium`, hint: `Start a major crisis abroad to hide the catastrophic failure at home.` }
    ],
    stateUpdates: {
      turn: 14,
      date: `October 18, 2025`,
      crisisLevel: `elevated`,
      approvalRating: Math.max(0, state.approvalRating - 15),
      currentSceneTitle: `Surrender`,
      currentBriefing: `You have lost control of the border and the narrative. Your presidency is functionally over.`
    }
  }),

  border_t14_stalemate: (state) => ({
    narrative: `An agonizing, deeply unstable equilibrium currently holds at the fractured border, a temporary ceasefire built on fear rather than resolution. Eagle Pass has been thoroughly transformed into a grim militarized zone, governed by a chaotic, overlapping patchwork of conflicting and fiercely antagonistic authorities. Customs and Border Protection agents, uncooperative and hostile State Guardsmen, disgruntled local police forces, and heavily armed, roaming bands of citizen militias eye each other through rifle optics in the sweltering heat. It is a logistical nightmare and a political black hole that swallows all momentum. While the immediate, apocalyptic threat of an all-out civil war has mercifully passed, it has been rapidly replaced by a low-grade, simmering domestic insurgency. The human cost of this bureaucratic paralysis became horrifyingly clear yesterday when a young migrant girl drowned in the treacherous currents of the river; federal rescue boats were physically blocked from deploying by reinforced, state-laid maritime netting. The tragedy prompted explosive, visceral outrage across the entire political spectrum, but generated absolutely zero actionable solutions from a deadlocked Congress. You have successfully punted the existential crisis into the indefinite future, desperately relying on closed-door negotiations and the glacial pace of legal attrition to slowly wear the renegade state down. The situation on the ground is entirely unsustainable, a powder keg waiting for a spark, but in the cynical arithmetic of Washington, a delayed, slow-motion disaster is often celebrated as a tactical victory.`,
    speakerLines: [
      { character: `Senior Strategist`, line: `We're bleeding a full point of approval every single day this dragging nightmare continues. The voters hate chaos and incompetence more than anything else.` },
      { character: `Attorney General`, line: `The federal courts are moving, but agonizingly slowly. We might have a definitive Supreme Court ruling by Thanksgiving. Until then, it is literally the Wild West down there.` },
      { character: `Chief of Staff`, line: `The Governor is using the stalemate to fundraise record numbers. He's building a national profile off our inability to clear the riverbanks.` },
      { character: `Vice President`, line: `We look like we're managing a decline rather than leading a country. The drowning incident is going to be a permanent stain on our human rights record.` },
      { character: `Senate Majority Leader`, line: `I've got moderates demanding we compromise with Texas, and progressives demanding we arrest the Governor. If we sit in the middle, we get run over by both.` }
    ],
    ticker: [
      { id: `bb_t20`, source: `NYT`, headline: `Young child drowns in Rio Grande amid chaotic jurisdictional confusion and blocked rescue boats`, urgency: `breaking`, requiresResponse: true },
      { id: `bb_t21`, source: `Fox News`, headline: `Border remains a chaotic patchwork as White House dithers and refuses to take decisive action`, urgency: `high`, requiresResponse: false },
      { id: `bb_t22`, source: `CNN`, headline: `Polls show overwhelming, bipartisan frustration with agonizing border stalemate; President's numbers sink`, urgency: `high`, requiresResponse: false },
      { id: `bb_t22_a`, source: `Reuters`, headline: `Militia presence at border grows as federal and state forces maintain tense, armed standoff`, urgency: `medium`, requiresResponse: false },
      { id: `bb_t22_b`, source: `AP`, headline: `Bipartisan coalition in Congress demands immediate resolution to border crisis following tragic drowning`, urgency: `high`, requiresResponse: false }
    ],
    choices: [
      { id: `gen_15_7`, label: `Declare a national emergency and seize the Texas National Guard armories`, risk: `nuclear`, hint: `Break the stalemate with overwhelming and unprecedented executive force.` },
      { id: `gen_15_8`, label: `Offer to sign the GOP's draconian border bill in exchange for compliance`, risk: `high`, hint: `Complete legislative capitulation to solve the physical crisis on the ground.` },
      { id: `gen_15_9`, label: `Launch a massive PR campaign blaming the Governor for the drowning`, risk: `medium`, hint: `Weaponize a horrific tragedy for desperately needed political leverage.` }
    ],
    stateUpdates: {
      turn: 14,
      date: `October 18, 2025`,
      crisisLevel: `critical`,
      approvalRating: state.approvalRating - 3,
      currentSceneTitle: `The Quagmire`,
      currentBriefing: `The border is a political black hole. You avoided war, but you are slowly bleeding to death.`
    }
  })
};
