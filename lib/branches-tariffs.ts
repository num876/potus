import { GameState, Choice, NewsItem } from '@/types/game';
import { NarrativeResponse } from './narrative-engine';

export const tariffBranches: Record<string, (state: GameState) => NarrativeResponse> = {
  tariffs_start: (state) => ({
    narrative: `The Roosevelt Room is suffocatingly warm, the air thick with the scent of stale coffee and impending political disaster. Outside the West Wing, the Dow Jones Industrial Average has violently shed another eight hundred points since breakfast, completing a three-day hemorrhage that is erasing retirement accounts from Bangor to Bakersfield. The European Union has just announced a devastating, highly synchronized wave of retaliatory tariffs on American tech, automobiles, and agriculture. They have ruthlessly and specifically targeted the economies of swing states—Michigan, Wisconsin, Pennsylvania—crucial to the upcoming midterms. The French Finance Minister, flanked by his German counterpart, called the current U.S. trade posture "a belligerent suicide pact driven by an administration entirely divorced from macroeconomic reality."

You are staring at a massive digital map of the Rust Belt on the main screen, watching counties slowly flash red as key manufacturing plants announce sudden hiring freezes, and in some cases, outright furloughs. But the crisis reaches far deeper than trans-Atlantic posturing. The immediate, terrifying crisis is a coordinated, unannounced embargo on critical semiconductor exports from Taipei. Intelligence sources confirm the move was quietly pressured by Beijing in direct response to your administration's aggressively hostile trade walls. If those advanced chips do not flow across the Pacific by tomorrow night, the entire automotive industry in Michigan grinds to a catastrophic halt by Friday. Assembly lines will shut down. Thousands of UAW workers will be sent home indefinitely.

The political blowback is already deafening, vibrating through the floorboards of the executive mansion. Your own party is fracturing in real-time on cable news, while the opposition calls for emergency hearings to strip your trade authorities. You need a way out, or a way through, before the markets open in Tokyo and London tomorrow and institutional panic sets in, triggering a global recession. The clock is relentlessly ticking, and every advisor in the room has a different prescription for survival.`,
    speakerLines: [
      { character: "Chief of Staff", line: "The Europeans are squeezing us exactly where it hurts, Mr. President. Michigan, Pennsylvania, and Wisconsin are going to bleed jobs by the hour if we don't blink first." },
      { character: "Senior Strategist", line: "They're testing you. If you flinch now, the entire America-First trade agenda collapses forever. Double down. Sanction their luxury goods and freeze their banking assets. Show them who runs the world." },
      { character: "Vice President", line: "With respect, Mr. President, if we lose the auto workers, we lose the rust belt. And if we lose the rust belt, we lose everything in 2028. We have to open a negotiation channel." },
      { character: "Attorney General", line: "Be advised, if you attempt to freeze sovereign banking assets without congressional approval, you will trigger an immediate injunction and a constitutional crisis. My office won't be able to defend it." },
      { character: "NYT Reporter", line: "Mr. President, can you confirm the rumors that Taipei has effectively suspended semiconductor shipments to Detroit due to pressure from the PRC?" }
    ],
    ticker: [
      { source: "CNN", text: "DOW PLUMMETS 800 POINTS AMID MOUNTING FEARS OF UNPRECEDENTED GLOBAL TRADE WAR" },
      { source: "Reuters", text: "EU ANNOUNCES TARGETED TARIFFS ON US AGRICULTURE, TECH, AND MANUFACTURING SECTORS" },
      { source: "Truth Social", text: "WEAK ADMINISTRATION CAVING TO EUROPE! OUR FARMERS ARE GETTING SCREWED! SAD!" },
      { source: "Bloomberg", text: "SEMICONDUCTOR SUPPLY CHAIN AT BREAKING POINT AS TAIPEI HESITATES ON EXPORTS" },
      { source: "Fox News", text: "WHITE HOUSE IN CRISIS MODE AS AUTO INDUSTRY WARNS OF IMMINENT SHUTDOWNS" },
      { source: "AP", text: "FRENCH FINANCE MINISTER BLASTS US POLICY AS \"BELLIGERENT SUICIDE PACT\"" }
    ],
    choices: [
      { id: "tariffs_7_hold", text: "Hold the line and escalate tariffs on EU imports.", risk: "high" },
      { id: "tariffs_7_negotiate", text: "Open immediate backchannel negotiations in Geneva.", risk: "medium" },
      { id: "tariffs_7_cave", text: "Suspend tariffs on European agriculture and semiconductors.", risk: "nuclear" }
    ],
    stateUpdates: {
      turn: (state.turn || 6) + 1,
      crisisLevel: "elevated",
      approvalRating: (state.approvalRating || 50) - 2
    }
  }),

  tariffs_7_hold: (state) => ({
    narrative: `You held the line. The immediate reaction from the international markets was a violent, convulsive shudder that wiped billions from the global indices, but the domestic political theater has been electric. The "Buy American, Break Europe" rally in Ohio yesterday drew a staggering fifty thousand people, chanting your name with a religious fervor. However, the economic reality waiting for you in the Situation Room this morning is unfathomably grim. The EU did not bluff; they followed through, slapping a punishing, targeted 40% tariff on American soybeans, aircraft parts, bourbon, and precision medical equipment. The agriculture sector is currently in absolute free-fall, with futures markets halted twice before noon.

The Senate Majority Leader spent thirty excruciating minutes on the secure line this morning, screaming at your Chief of Staff so loudly it could be heard in the hallway. Behind closed doors, the CIA director is briefing you on intelligence indicating that China is moving aggressively to fill the geopolitical vacuum. Beijing is currently offering heavily subsidized grain shipments to Paris and Berlin, attempting to permanently sever America's trans-Atlantic economic ties. You have backed the entire global economy into a highly volatile corner, and the structural damage is mounting.

Now, the European Central Bank has initiated its doomsday protocol. They are threatening to dump massive holdings of US Treasuries in a coordinated, weaponized move designed to collapse the dollar's value and spike American borrowing costs overnight. This would essentially force the Federal Reserve to aggressively hike interest rates, suffocating whatever remains of the US economic recovery. You have to decide whether to push this terrifying standoff into a full, irrevocable economic cold war, or find a tactical retreat that can somehow be sold to your ravenous populist base as a historic victory.`,
    speakerLines: [
      { character: "Senate Majority Leader", line: "My farmers are dying out there, Mr. President. If you don't cut an emergency subsidy check by Friday, I'm going to have a full-blown mutiny in the caucus, and I won't stop them." },
      { character: "Senior Strategist", line: "Let them dump the Treasuries. We can absorb the shock, and it will permanently cripple their export models. We are fundamentally restructuring global power, you cannot waver now." },
      { character: "Chief of Staff", line: "We need a localized bailout for agriculture, and we need it yesterday. Otherwise, we don't survive the political fallout in the heartland. This is basic survival." },
      { character: "Vice President", line: "The ECB dumping Treasuries isn't a theory anymore, they're mobilizing the asset transfers. If the dollar tanks, inflation will devour the middle class." },
      { character: "Netanyahu", line: "Mr. President, a weakened dollar imperils military assistance funding. I must remind you that our regional security relies on American financial stability, especially after October 7." }
    ],
    ticker: [
      { source: "Fox News", text: "PRESIDENT STANDS STRONG AGAINST EUROPEAN BULLYING AND ELITIST THREATS" },
      { source: "NYT", text: "FARMERS FACE DEVASTATING, GENERATIONAL LOSSES AS EU TARIFFS BITE HARD" },
      { source: "AP", text: "CHINA AGGRESSIVELY OFFERS TO REPLACE US AGRICULTURAL EXPORTS TO EUROPE" },
      { source: "WSJ", text: "ECB CONSIDERS UNPRECEDENTED DOLLAR SELL-OFF IN RETALIATION TO US STUBBORNNESS" },
      { source: "CNN", text: "SENATE REPUBLICANS DEMAND EMERGENCY BAILOUT FOR BLEEDING AG SECTOR" },
      { source: "Truth Social", text: "THE GLOBALISTS AT THE ECB ARE TRYING TO DESTROY OUR ECONOMY! WE WILL NEVER SURRENDER!" }
    ],
    choices: [
      { id: "tariffs_8_escalate", text: "Threaten to freeze European sovereign assets.", risk: "nuclear" },
      { id: "tariffs_8_backchannel", text: "Offer a discrete, face-saving quota system to the EU.", risk: "medium" },
      { id: "tariffs_8_domestic", text: "Push a massive emergency bailout package for US farmers.", risk: "high" }
    ],
    stateUpdates: {
      turn: (state.turn || 7) + 1,
      crisisLevel: "critical",
      approvalRating: (state.approvalRating || 50) + 1
    }
  }),

  tariffs_7_negotiate: (state) => ({
    narrative: `The Geneva backchannels worked, but they leaked with catastrophic speed. Within hours of your chief trade representative sitting down with the EU delegation in a secure Swiss bunker, a highly detailed draft of the proposed American concessions appeared above the fold on the front page of the Financial Times. The optics are absolutely brutal: it looks like the United States is arriving on its knees, begging for a temporary truce. The Europeans, smelling blood in the water and sensing the severe political weakness emanating from Washington, have aggressively expanded their initial demands. They no longer just want the punitive tariffs dropped; they now want the US to sign a binding, draconian digital privacy accord that would effectively neuter American tech giants operating anywhere in Europe, transferring massive wealth and data control back to Brussels.

Meanwhile, your fiercely nationalist base is entirely apoplectic. The Senior Strategist is threatening to resign by the end of the day, leaking furious memos to the press claiming you've surrendered the mandate of your presidency to unelected globalists. The White House switchboard has been melting down for twelve hours. You are helplessly caught between a hostile, newly emboldened foreign coalition and a rapidly fracturing domestic alliance that previously guaranteed your power.

The press room is currently a bloodbath, with reporters aggressively demanding answers about whether the America-First agenda is officially dead. The tech lobby in Washington is mobilizing an army of lawyers and super PACs to destroy your administration if you sign the privacy accord. You must navigate this treacherous, closing window where any move risks alienating someone powerful enough to end your political career.`,
    speakerLines: [
      { character: "NYT Reporter", line: "Mr. President, given the sweeping concessions offered in Geneva overnight, has the administration officially abandoned its commitment to domestic manufacturing?" },
      { character: "Vice President", line: "We can spin this as a pragmatic, necessary realignment. The tech privacy accord is a poison pill, yes, but we can negotiate it down to a harmless working group." },
      { character: "Chief of Staff", line: "We have to lock down a finalized deal today. If this drags into the weekend, the narrative of our surrender will permanently set, and we'll look completely impotent." },
      { character: "Senior Strategist", line: "You are giving away the store for a pat on the head from Macron. If you sign this privacy garbage, the tech sector will fund our primary opponent with a billion dollars." },
      { character: "Attorney General", line: "I need to caution you that enforcing European privacy standards on domestic US servers will face immediate, crippling constitutional challenges under the Fourth Amendment." }
    ],
    ticker: [
      { source: "Financial Times", text: "LEAKED DRAFT REVEALS MAJOR, HUMILIATING US CONCESSIONS IN GENEVA" },
      { source: "CNN", text: "TECH STOCKS TUMBLE AS EU DEMANDS NEW, DRACONIAN PRIVACY REGULATIONS" },
      { source: "Truth Social", text: "PRESIDENT SURRENDERS TO GLOBALIST ELITES! BIGGEST BETRAYAL IN HISTORY! TRAITOR!" },
      { source: "Reuters", text: "EUROPEAN LEADERS EXPRESS CAUTIOUS OPTIMISM OVER SHIFT IN US TRADE POSTURE" },
      { source: "Fox News", text: "BASE REVOLTS OVER RUMORED CAVE TO EUROPEAN BUREAUCRATS" },
      { source: "Bloomberg", text: "SILICON VALLEY LOBBYISTS SCRAMBLE TO BLOCK PROPOSED PRIVACY ACCORD" }
    ],
    choices: [
      { id: "tariffs_8_escalate", text: "Walk away from the table and impose the maximum tariffs.", risk: "nuclear" },
      { id: "tariffs_8_backchannel", text: "Agree to the tech regulations but demand agriculture access.", risk: "high" },
      { id: "tariffs_8_domestic", text: "Abandon the talks and launch a domestic industrial stimulus.", risk: "medium" }
    ],
    stateUpdates: {
      turn: (state.turn || 7) + 1,
      crisisLevel: "elevated",
      approvalRating: (state.approvalRating || 50) - 3
    }
  }),

  tariffs_7_cave: (state) => ({
    narrative: `You folded. Under the cover of darkness, by a sweeping, hastily drafted executive order, the punitive tariffs on European agriculture and Taiwanese semiconductors were unconditionally suspended. The financial markets surged instantaneously when the bell rang in New York; the S&P 500 had its best single day in three years, and billions of dollars in erased wealth suddenly materialized back onto balance sheets. Corporate America is breathing a massive, collective sigh of relief, throwing champagne parties in Manhattan penthouses. But the political devastation inside the Beltway is absolute, toxic, and likely irreversible.

The populist, America-First wing of your party has declared open, scorched-earth war on your administration. The Speaker of the House went on prime-time television to call the move a "capitulation of historic, humiliating proportions," directly comparing you to the weakest presidents in American history. The deep structural problems remain entirely unsolved: Beijing is still massively subsidizing its heavily polluting industries, the trade deficit is expanding at a terrifying clip, and you have just demonstrated to every adversary on the globe that you will fold instantly under severe economic pressure.

The Vice President is conspicuously absent from the Oval Office, quietly taking high-level meetings with key mega-donors who are desperately looking for a more stable, predictable standard-bearer for the next election cycle. Your administration has been hollowed out. You have bought temporary, fragile economic peace at the absolute cost of your political authority. To survive the week, you will have to conjure a distraction so massive that the public forgets you ever surrendered.`,
    speakerLines: [
      { character: "Senior Strategist", line: "You just slit our throats in front of the whole world. We campaigned on strength, and you gave them everything for a temporary bump in the Dow. I can't defend this on Sunday morning." },
      { character: "Chief of Staff", line: "The bleeding has stopped on Wall Street, sure, but we are hemorrhaging support in the rust belt by the second. We need a massive domestic win right now to change the channel." },
      { character: "Vice President", line: "The markets desperately needed stability, Mr. President. Sometimes true leadership means taking the political hit for the overall good of the American economy." },
      { character: "Senate Majority Leader", line: "My phone hasn't stopped ringing. The unions feel completely betrayed. If you don't throw them a bone immediately, they're backing a primary challenger." },
      { character: "NYT Reporter", line: "Sources suggest multiple cabinet members are considering resignation following last night's reversal. Can you comment on the stability of your administration?" }
    ],
    ticker: [
      { source: "Bloomberg", text: "MARKETS RALLY TO RECORD HIGHS AS PRESIDENT SUSPENDS KEY GLOBAL TARIFFS" },
      { source: "Fox News", text: "CONSERVATIVE REVOLT: POPULIST BASE FURIOUS OVER SUDDEN TRADE SURRENDER" },
      { source: "NYT", text: "A PRAGMATIC RETREAT: PRESIDENT CHOOSES ECONOMIC STABILITY OVER IDEOLOGY" },
      { source: "Politico", text: "RUMORS CIRCULATE OF IMMINENT CABINET RESIGNATIONS FOLLOWING TRADE REVERSAL" },
      { source: "AP", text: "SPEAKER OF THE HOUSE SLAMS WHITE HOUSE DECISION AS \"HISTORIC CAPITULATION\"" },
      { source: "Truth Social", text: "WE VOTED FOR A LION AND GOT A LAMB. DISGUSTING BETRAYAL OF THE AMERICAN WORKER!" }
    ],
    choices: [
      { id: "tariffs_8_escalate", text: "Pivot to a sudden, massive tariff package on China to project strength.", risk: "nuclear" },
      { id: "tariffs_8_backchannel", text: "Quietly orchestrate an anti-dumping investigation to regain leverage.", risk: "medium" },
      { id: "tariffs_8_domestic", text: "Launch a heavy infrastructure initiative to buy back union support.", risk: "high" }
    ],
    stateUpdates: {
      turn: (state.turn || 7) + 1,
      crisisLevel: "routine",
      approvalRating: (state.approvalRating || 50) - 5
    }
  }),

  tariffs_8_escalate: (state) => ({
    narrative: `The situation has rapidly metastasized far beyond a simple trade dispute into a systemic global crisis. By stubbornly escalating the economic conflict and freezing targeted sovereign assets, you have crossed a dangerous rubicon that no American president has approached since the Cold War. International shipping lines are completely paralyzed, with vessels refusing to dock in targeted European or American ports due to absolute regulatory chaos and fear of asset seizure. The supply chain is shattering. Key NATO allies are formally pulling their ambassadors from Washington for "urgent consultations," effectively isolating the United States on the world stage.

The crisis has taken on a terrifying military dimension. The Chinese Premier just issued a blistering public statement declaring that the US is unilaterally destroying the global financial system. More alarmingly, the Pentagon has confirmed that the PLA is initiating unannounced, aggressive live-fire military maneuvers in the South China Sea, heavily disrupting major commercial shipping routes in a blatant show of force. Inside Washington, your own party is irreparably fracturing; moderate senators are openly discussing emergency legislation to strip you of your economic emergency powers entirely, whispering about the 25th Amendment.

The Attorney General is repeatedly warning that enforcing your latest directives actively violates several core international treaties and domestic laws, exposing your administration to unprecedented legal liability. The Oval Office feels like a fortified bunker, heavy with paranoia and the scent of political death. The choices you make in the next twenty-four hours will not just determine the survival of your presidency, but will fundamentally rewire the architecture of the global order for the next fifty years. You are entirely out of safe options.`,
    speakerLines: [
      { character: "Attorney General", line: "If you freeze sovereign assets, the federal courts will issue an injunction by midnight, and we will lose. You are pushing us toward a total constitutional crisis." },
      { character: "Senate Majority Leader", line: "We can't cover for you anymore. You are deliberately driving the global economy off a cliff. Pull back today, or we'll pass a veto-proof resolution overriding you." },
      { character: "Senior Strategist", line: "Hold the line! If they flinch now, we win everything for a generation. Do not let the lawyers, the bureaucrats, and the cowards dictate our foreign policy." },
      { character: "Chief of Staff", line: "The Pentagon just reported Chinese destroyers shadowing our commercial freighters in the Pacific. We are one miscalculation away from a shooting war." },
      { character: "Vice President", line: "We are entirely isolated, Mr. President. Even London isn't returning our calls. We have to de-escalate before the global banking system seizes up entirely." }
    ],
    ticker: [
      { source: "Reuters", text: "GLOBAL MARKETS IN FREEFALL AS TRADE WAR ESCALATES TO HISTORIC, DANGEROUS LEVELS" },
      { source: "CNN", text: "BIPARTISAN SENATE COALITION THREATENS TO REVOKE PRESIDENTIAL TARIFF POWERS" },
      { source: "AP", text: "CHINESE NAVY INCREASES AGGRESSIVE PATROLS ALONG KEY COMMERCIAL SHIPPING ROUTES" },
      { source: "WSJ", text: "LEGAL EXPERTS WARN SOVEREIGN ASSET FREEZE COULD TRIGGER IMMEDIATE CONSTITUTIONAL CRISIS" },
      { source: "Fox News", text: "ALLIES ABANDON AMERICA AS PRESIDENT STANDS ALONE AGAINST GLOBALIST CABAL" },
      { source: "Bloomberg", text: "GLOBAL SUPPLY CHAINS PARALYZED AS CARGO SHIPS REFUSE TO ENTER US PORTS" }
    ],
    choices: [
      { id: "gen_9_1", text: "Invoke the International Emergency Economic Powers Act and freeze all target assets.", risk: "nuclear" },
      { id: "gen_9_2", text: "Address the nation, warning of foreign interference, and demand domestic unity.", risk: "high" },
      { id: "gen_9_3", text: "Stand down the latest tariffs and beg the Federal Reserve to intervene.", risk: "medium" }
    ],
    stateUpdates: {
      turn: (state.turn || 8) + 1,
      crisisLevel: "constitutional",
      approvalRating: (state.approvalRating || 50) - 4
    }
  }),

  tariffs_8_backchannel: (state) => ({
    narrative: `Diplomacy executed entirely in the shadows is a deeply dangerous game, and the bill has just come due. The covert agreements you've structured over encrypted lines are incredibly fragile, relying heavily on tenuous gentlemen's agreements with foreign leaders who inherently do not trust you. While the complex quota systems and obscure regulatory compromises have temporarily stabilized the plunging markets, the federal bureaucracy is wildly struggling to implement the Byzantine, contradictory rules you've secretly agreed to. The chaos has bred corruption.

Early this morning, a high-ranking whistleblower in the Commerce Department leaked a highly classified, damning memo to the Washington Post. The document strongly suggests that the administration is granting illegal, lucrative waivers to politically connected, mega-donor corporations, allowing them to completely bypass the new trade restrictions while small businesses suffocate under the new tariffs. The resulting scandal is instantly dominating the news cycle, brutally drowning out any favorable narrative of a diplomatic victory. The term "crony capitalism" is trending worldwide.

The Vice President is furious, realizing that the administration now looks fundamentally corrupt rather than strategically competent. You are trapped in a suffocating web of your own quiet, desperate deals, and the opposing party is gleefully threatening sweeping, televised congressional investigations that could paralyze your legislative agenda for the remainder of your term. The Justice Department is already feeling pressure to appoint a special counsel. You must decide whether to stonewall the investigations, offer a high-profile sacrifice, or attempt a dangerous counter-offensive against the intelligence community.`,
    speakerLines: [
      { character: "Vice President", line: "We look like a cheap mob operation, Mr. President. Carve-outs and waivers for your billionaire cronies while small businesses drown in paperwork? This is politically indefensible." },
      { character: "Chief of Staff", line: "We need to fire the Commerce Secretary immediately to cauterize the wound. Give Congress a bleeding head on a spike before they start issuing subpoenas to the West Wing." },
      { character: "NYT Reporter", line: "Mr. President, can the White House confirm that three of your former business associates received priority import waivers under the new, classified trade framework?" },
      { character: "Attorney General", line: "If Congress subpoenas the waiver logs, I cannot claim executive privilege to protect criminal corruption. You need to get ahead of this before I have to appoint a special counsel." },
      { character: "Senior Strategist", line: "The whistleblower is a deep-state partisan hack. We need to destroy their credibility by the end of the day. Release their personnel file and leak their ties to the opposition." }
    ],
    ticker: [
      { source: "Washington Post", text: "COMMERCE DEPARTMENT WHISTLEBLOWER REVEALS RAMPANT 'CRONY CAPITALISM' IN TARIFF WAIVERS" },
      { source: "Fox News", text: "SCANDAL IN THE SWAMP: UNELECTED BUREAUCRATS RIGGING TRADE DEALS FOR THE ELITE" },
      { source: "CNN", text: "HOUSE OVERSIGHT COMMITTEE PREPARES SWEEPING SUBPOENAS OVER TRADE QUOTA CORRUPTION" },
      { source: "Truth Social", text: "DEEP STATE LEAKERS AND FAKE NEWS MEDIA TRYING TO SABOTAGE MY PERFECT TRADE DEALS!" },
      { source: "AP", text: "CALLS FOR SPECIAL COUNSEL MOUNT AS WAIVER SCANDAL ENGULFS WHITE HOUSE" },
      { source: "Bloomberg", text: "SMALL BUSINESSES FILE CLASS ACTION LAWSUIT OVER UNFAIR TARIFF EXEMPTIONS" }
    ],
    choices: [
      { id: "gen_9_4", text: "Refuse to cooperate with Congress and invoke executive privilege.", risk: "nuclear" },
      { id: "gen_9_5", text: "Fire the Commerce Secretary and appoint a bipartisan watchdog.", risk: "medium" },
      { id: "gen_9_6", text: "Launch a fierce counter-investigation into the whistleblower's ties.", risk: "high" }
    ],
    stateUpdates: {
      turn: (state.turn || 8) + 1,
      crisisLevel: "elevated",
      approvalRating: (state.approvalRating || 50) - 2
    }
  }),

  tariffs_8_domestic: (state) => ({
    narrative: `The massive, unprecedented domestic pivot has unleashed a tidal wave of federal spending that is reshaping the American economy in real-time. Your aggressive push for agricultural bailouts and heavy infrastructure projects has injected billions of dollars into the heartland, but the macroeconomic blowback is terrifying. Inflation is rocketing upward as a direct consequence of printing money to solve geopolitical problems. The fiercely independent Federal Reserve Chair has taken the extraordinary step of publicly criticizing your fiscal policy in a morning address, warning that the dollar is rapidly losing its purchasing power and threatening aggressive rate hikes.

Yet, the political sugar-high is undeniable and deeply intoxicating. Union leaders are openly praising the administration in full-page ads, and rural senators are quietly relieved that the massive subsidy checks have cleared, saving their reelection campaigns. The Senior Strategist views this as the ultimate populist triumph, a permanent realignment of the working class. But the Chief of Staff is watching the exploding deficit numbers with growing horror, recognizing the sheer unsustainability of the approach.

You are effectively bribing the electorate to temporarily ignore the geopolitical chaos you've unleashed abroad, but the bill is coming due faster than anyone modeled. Foreign creditors, watching the runaway inflation, are growing incredibly nervous about American long-term solvency, threatening to dump bonds. The conservative wing of your party is openly revolting, horrified by the spending. You must choose how to manage the inflationary fire you've started before it consumes the entire economy.`,
    speakerLines: [
      { character: "Chief of Staff", line: "We are literally printing money to cover our foreign policy failures. The global bond markets are going to slaughter us if we don't signal massive fiscal restraint by the end of the week." },
      { character: "Senior Strategist", line: "Inflation is a secondary, elite concern. We bought the rust belt, and we bought the farmers outright. That's exactly how you win re-election. Let the Fed worry about the math." },
      { character: "Senate Majority Leader", line: "The checks went out, Mr. President. My guys are safe for now. But the fiscal conservatives in the caucus are utterly terrified and are preparing a vicious primary challenge from your right." },
      { character: "Vice President", line: "If milk hits eight dollars a gallon, no amount of infrastructure ribbon-cutting will save us. The middle class will turn on us overnight." },
      { character: "NYT Reporter", line: "Mr. President, how do you respond to the Federal Reserve Chair's assertion that your stimulus package is directly responsible for the highest inflation spike in forty years?" }
    ],
    ticker: [
      { source: "WSJ", text: "INFLATION SPIKES TO HISTORIC HIGHS AS MASSIVE STIMULUS FLOODS FRAGILE ECONOMY" },
      { source: "AP", text: "UNION LEADERS PRAISE PRESIDENT'S HISTORIC INFRASTRUCTURE PUSH AS 'SAVING THE MIDDLE CLASS'" },
      { source: "Bloomberg", text: "FEDERAL RESERVE CHAIR WARNS OF 'UNSUSTAINABLE FISCAL TRAJECTORY' AND THREATENS RATE HIKES" },
      { source: "Politico", text: "CONSERVATIVE REBELLION: FURIOUS FISCAL HAWKS THREATEN TO PRIMARY THE PRESIDENT OVER DEBT" },
      { source: "Fox News", text: "MAIN STREET BOOMING AS PRESIDENT PUTS AMERICAN WORKERS BEFORE GLOBALIST CONCERNS" },
      { source: "CNN", text: "CONSUMER CONFIDENCE PLUMMETS AS COST OF LIVING SKYROCKETS NATIONWIDE" }
    ],
    choices: [
      { id: "gen_9_7", text: "Attempt to fire the Federal Reserve Chair for insubordination.", risk: "nuclear" },
      { id: "gen_9_8", text: "Double down and propose federal price controls on basic goods.", risk: "high" },
      { id: "gen_9_9", text: "Announce sweeping cuts to entitlement programs to balance the spending.", risk: "medium" }
    ],
    stateUpdates: {
      turn: (state.turn || 8) + 1,
      crisisLevel: "elevated",
      approvalRating: (state.approvalRating || 50) + 2
    }
  })
};
