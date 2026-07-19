import { GameState, Choice, NewsItem } from '@/types/game';
import { NarrativeResponse } from './narrative-engine';

export const cyberBranches: Record<string, (state: GameState) => NarrativeResponse> = {
  cyber_start: (state) => ({
    narrative: `The Situation Room is a tomb of humming servers and frantic analysts. At 0400 hours, the Eastern Seaboard grid went dark. Ten minutes later, the Federal Reserve’s interbank transfer system began rejecting credentials. By 0430, NORAD reported anomalous signals masking inbound commercial flights. The Director of National Intelligence looks like she hasn't slept in a week, her tablet casting a pale blue glow across the mahogany table. "It's the Guccifer 3.0 collective," she says, her voice tight with suppressed panic. "But the signatures point to state sponsorship. Russian proxies, maybe Chinese. They're demanding three billion in untraceable crypto, or they systematically corrupt the Treasury's ledger." The Chief of Staff paces in the corner, chewing on a thumbnail, calculating the political carnage. "If we pay, we're admitting the United States can be held hostage by script kiddies in a basement somewhere. If we don't, the Dow opens in three hours and we might literally see a bank run by noon. People are already lining up outside ATMs in New York." The Attorney General slides a classified folder across the table, tapping it with a manicured finger. "We have Title 10 authority to strike back. A retaliatory malware package targeting their suspected server farms in Eastern Europe. But if we miss the proxies and hit a sovereign grid, it's an act of war. A literal declaration of war against an allied-adjacent state." You stare at the map on the main screen, red dots blossoming across the mid-Atlantic like a contagion. The air is thick with the metallic tang of fear and stale coffee. Every second that ticks by is a million dollars wiped from middle-class retirement accounts. You can feel the tectonic plates of global geopolitics shifting under your feet. The Senior Strategist leans in, eyes gleaming with a dark kind of opportunism. "This is a defining moment. We look weak if we capitulate. We look decisive if we strike." You have to make a call before the morning shows go live and the country wakes up to find their life savings held for ransom.`,
    speakerLines: [
      { character: 'Chief of Staff', line: 'The markets open in three hours. We need a decision before the panic sets in and the S&P drops three thousand points.' },
      { character: 'Attorney General', line: 'Sir, an offensive cyber operation without Congressional approval pushes the absolute limits of the War Powers Resolution. It is legally precarious.' },
      { character: 'Senior Strategist', line: 'Let them bleed. If we bomb their servers, we look strong. Do not negotiate with digital terrorists.' },
      { character: 'Vice President', line: 'I advise extreme caution. A kinetic or cyber strike could trigger Article 5 if we hit the wrong sovereign infrastructure.' },
      { character: 'Director of National Intelligence', line: 'They are iterating their encryption every three minutes. We are losing the window to contain this without catastrophic data loss.' }
    ],
    ticker: [
      { source: 'CNN', headline: 'MASSIVE POWER OUTAGES REPORTED ACROSS EAST COAST AS GRID COLLAPSES' },
      { source: 'Reuters', headline: 'Financial Markets Brace for Unprecedented Cyber Disruption at Opening Bell' },
      { source: 'Fox News', headline: 'Is the Administration Asleep at the Wheel During Cyber 9/11?' },
      { source: 'AP', headline: 'Banking Regulators Warn of Potential Liquidity Crisis Amid System Outages' },
      { source: 'Truth Social', headline: 'WHERE IS THE PRESIDENT? AMERICA IS UNDER ATTACK AND NOBODY IS HOME!' }
    ],
    choices: [
      { id: 'cyber_retaliate', text: 'Authorize Operation BLACKOUT. Strike the proxy servers.', risk: 'nuclear' },
      { id: 'cyber_pay_ransom', text: 'Authorize a covert payment through shell corporations.', risk: 'high' },
      { id: 'cyber_blame_domestic', text: 'Deflect. Blame a domestic terror cell to buy time.', risk: 'medium' }
    ],
    stateUpdates: { turn: 18, date: '2027-10-14', approvalRating: state.approvalRating - 2 }
  }),

  cyber_retaliate: (state) => ({
    narrative: `The command is given, and United States Cyber Command unleashes Operation BLACKOUT. For twenty agonizing minutes, the Situation Room monitors the digital payload weaving through global relays. The silence is deafening, broken only by the rapid clatter of analysts typing furiously. Then, the confirmation flashes on the main screen: target neutralized. But the victory is desperately short-lived. The malware didn't just brick the proxy servers; it aggressively cascaded into the regional power grid of a NATO-adjacent Eastern European nation, plunging millions of civilians into darkness and chaos. Hospitals are running on backup generators; traffic control is blinded. The Secretary of State's voice cracks over the secure line from Brussels, practically shouting over the static. "You've just blacked out half of the Balkans. Their prime minister is screaming about an unprovoked act of war and threatening to invoke Article 5 against us." The blowback is immediate and ferocious. The original hackers, sensing blood in the water, release a manifesto on the dark web, exposing the collateral damage in excruciating detail and painting the United States as a reckless, imperialistic cyber-rogue state. The UN Security Council has called an emergency session, and the French ambassador is already drafting a formal condemnation. Back home, the eastern grid is slowly coming back online, but the political damage is apocalyptic. The Senior Strategist leans over your desk, unapologetic and fiercely defiant. "We showed teeth. That’s what matters to the voters. Now we have to double down or look impossibly weak in front of Moscow." The Vice President is far less sanguine, pacing the Oval Office with a grim expression. "We committed an act of cyber warfare that hit civilians, Mr. President. We need to walk this back diplomatically, immediately, or we lose our allies and our moral high ground simultaneously." The situation is a powder keg, and the fuse is burning fast.`,
    speakerLines: [
      { character: 'Vice President', line: 'We have to own this and apologize, or NATO fractures by the weekend. We cannot survive an Article 5 inquiry.' },
      { character: 'Senior Strategist', line: 'Apologize? You want the Commander in Chief to beg for forgiveness after defending the homeland? Absolutely not.' },
      { character: 'Secretary of State', line: 'The European Union is drafting sanctions. Against us. I need a diplomatic off-ramp, and I need it an hour ago.' },
      { character: 'NYT Reporter', line: 'Mr. President, can you confirm reports that US malware caused civilian deaths in a hospital in Eastern Europe?' },
      { character: 'Chief of Staff', line: 'We are bleeding capital. Every minute we stay silent, the narrative runs away from us.' }
    ],
    ticker: [
      { source: 'AP', headline: 'U.S. Cyber Strike Blamed for Massive European Blackout and Civilian Casualties' },
      { source: 'Truth Social', headline: 'WEAK LEADERSHIP FAILING ON GLOBAL STAGE!! NO MORE APOLOGIES!!' },
      { source: 'NYT', headline: 'The Collateral Damage of the Shadow War: Allies Question US Recklessness' },
      { source: 'Reuters', headline: 'NATO Ambassadors Convene Emergency Session Amidst Unprecedented US Cyber Blunder' },
      { source: 'CNN', headline: 'White House Remains Silent as International Condemnation Mounts' }
    ],
    choices: [
      { id: 'cyber_retaliate_escalate', text: 'Double down. Issue a warning to any nation hosting hackers.', risk: 'nuclear' },
      { id: 'cyber_retaliate_backchannel', text: 'Open backchannel diplomacy with the affected nation.', risk: 'medium' },
      { id: 'cyber_retaliate_un_appeal', text: 'Address the UN publicly and offer reparations.', risk: 'high' }
    ],
    stateUpdates: { turn: 19, date: '2027-10-15', approvalRating: state.approvalRating - 5 }
  }),

  cyber_pay_ransom: (state) => ({
    narrative: `The decision is made in the stifling, paranoid shadows of the Oval Office. Three billion dollars in seized cryptocurrency is quietly tumbled through CIA shell companies and transferred to the hackers' anonymized wallets. Within an hour, the decryption keys are delivered via an encrypted drop. The grid hums back to life. The Federal Reserve slowly syncs its ledgers, erasing the phantom deficits. On the surface, the catastrophic crisis is averted, and you address the nation from the Oval Office desk, projecting a manufactured aura of calm and resilience. You speak of "unyielding resolve" and "technical triumphs." But in the West Wing, the paranoia is suffocating. The Chief of Staff has sequestered the inner circle in a SCIF, sweeping the room for bugs. "The transfer was traced," he says flatly, dropping a thick dossier onto the table. "A rogue analyst at the NSA noticed the blockchain anomalies and tipped off an investigative reporter at the Times. They know we paid the ransom." The Attorney General is visibly sweating, pacing the narrow room. "Paying designated terrorists is a federal crime. Even for the President of the United States. If this leaks, we're not just looking at a scandal; we're looking at formal articles of impeachment and criminal indictments." The Vice President avoids your gaze, calculating the immense political fallout for 2028, mentally drafting their resignation letter. The options are grim, each a path through a political minefield. You can try to violently bury the story, discrediting the reporter and aggressively purging the NSA to root out the leaker. Or you can attempt a high-wire preemptive leak, framing the illegal payment as a complex, multi-agency sting operation that went tragically awry. The walls of the Oval Office feel like they're closing in, and the stench of an impending cover-up hangs heavy in the air.`,
    speakerLines: [
      { character: 'Chief of Staff', line: 'We need to silence that reporter immediately. National security gag order. Whatever it absolutely takes.' },
      { character: 'Attorney General', line: 'A gag order looks like a desperate cover-up. Because it is a cover-up. It will only provoke them to dig deeper.' },
      { character: 'Vice President', line: 'I wasn\'t in the room when this decision was made. Just for the permanent record, Mr. President.' },
      { character: 'Senior Strategist', line: 'Burn the analyst. Paint them as a disgruntled, partisan hack trying to destabilize the administration.' },
      { character: 'Senate Majority Leader', line: 'If the whispers on the Hill are true, you better have a damn good explanation for funding terrorists.' }
    ],
    ticker: [
      { source: 'Fox News', headline: 'MIRACULOUS RECOVERY OR SECRET DEAL? QUESTIONS MOUNT OVER SUDDEN GRID FIX' },
      { source: 'CNN', headline: 'White House Refuses to Detail Exactly How Devastating Cyber Attack Was Resolved' },
      { source: 'Reuters', headline: 'Rumors Swirl of Massive Crypto Transfer Linked to Highly Classified US Government Accounts' },
      { source: 'NYT', headline: 'Anonymous Intelligence Sources Hint at Unprecedented Concessions to Cyber Criminals' },
      { source: 'AP', headline: 'Congressional Committees Demand Immediate Briefings on Cyber Incident Resolution' }
    ],
    choices: [
      { id: 'cyber_ransom_leak', text: 'Leak a fake story about a foiled sting operation.', risk: 'high' },
      { id: 'cyber_ransom_coverup', text: 'Invoke executive privilege and gag the reporter.', risk: 'nuclear' },
      { id: 'cyber_ransom_arrest', text: 'Have the DOJ arrest the NSA whistleblower for treason.', risk: 'medium' }
    ],
    stateUpdates: { turn: 19, date: '2027-10-15', approvalRating: state.approvalRating + 1 }
  }),

  cyber_blame_domestic: (state) => ({
    narrative: `You step up to the podium in the briefing room, the solemn seal of the President glowing fiercely behind you. The nation is watching, breathless and terrified. You deliver a somber, meticulously crafted address: the cyberattack was not a foreign adversary, but a highly sophisticated domestic terror cell operating from within the United States. It's a calculated, cynical lie, designed exclusively to buy time and unite a fractured country against a phantom internal threat while Cyber Command frantically works to solve the real problem. The immediate effect is a massive, overwhelming rally-around-the-flag surge. Your approval numbers spike in real-time. But the consequences of this deception are brutally tangible. The FBI, taking your words as absolute gospel, launches sweeping, militarized raids across six states before dawn. They arrest dozens of radical, albeit completely innocent, digital privacy activists, seizing servers, kicking down doors, and freezing personal assets. Civil liberties groups are screaming fascism, filing emergency injunctions in federal courts. The Senior Strategist is thrilled by the ruthless optics. "You've given them a villain they can hate. We can ride this wave of righteous anger straight through the midterms." But the Attorney General is horrified, practically shaking as they confront you in the Oval. "We are prosecuting innocent American citizens based on a fabricated presidential directive. When this unravels—and it mathematically will unravel—it's the biggest, most destructive scandal since Watergate." Meanwhile, the true hackers, safely overseas and watching the domestic chaos unfold with sheer amusement, send a taunting, encrypted message directly to the White House Situation Room: a ticking countdown clock to a second, vastly more devastating attack targeting the water supply. The lie has bought you a fragile 48 hours, but the interest on this deception is coming due, and the price will be catastrophic.`,
    speakerLines: [
      { character: 'Senior Strategist', line: 'Keep the intense pressure on. The public absolutely loves a hard crackdown. It makes us look incredibly decisive.' },
      { character: 'Attorney General', line: 'You are using the Department of Justice as a blunt political weapon on completely false pretenses. This is illegal.' },
      { character: 'Senate Majority Leader', line: 'My constituents are terrified. Do whatever you have to do to lock these radical traitors up and throw away the key.' },
      { character: 'Chief of Staff', line: 'The media is starting to ask questions about the evidentiary basis for the raids. We need to feed them something concrete.' },
      { character: 'FBI Director', line: 'We have fifty people in custody and absolutely zero evidence linking them to the grid collapse. How do you want me to proceed?' }
    ],
    ticker: [
      { source: 'NYT', headline: 'FBI Raids Dozens of Homes in Unprecedented, Controversial Domestic Terror Crackdown' },
      { source: 'Fox News', headline: 'FINALLY! PRESIDENT TAKES OFF THE GLOVES AGAINST SUBVERSIVE ANTI-AMERICAN RADICALS' },
      { source: 'CNN', headline: 'ACLU Files Emergency Federal Injunction to Halt Sweeping FBI Midnight Raids' },
      { source: 'AP', headline: 'Detained Activists Denied Bail as Administration Cites Extreme National Security Threat' },
      { source: 'Reuters', headline: 'Cybersecurity Experts Question Technical Feasibility of Domestic Cell Orchestrating Attack' }
    ],
    choices: [
      { id: 'cyber_domestic_crackdown', text: 'Suspend habeas corpus for suspected domestic cyber-terrorists.', risk: 'nuclear' },
      { id: 'cyber_domestic_walkback', text: 'Quietly release the suspects and pivot to foreign threats.', risk: 'high' },
      { id: 'cyber_domestic_fbi_purge', text: 'Fire the FBI Director to make them the scapegoat for the raids.', risk: 'medium' }
    ],
    stateUpdates: { turn: 19, date: '2027-10-15', approvalRating: state.approvalRating + 3 }
  }),

  cyber_retaliate_escalate: (state) => ({
    narrative: `You refuse to back down an inch. Standing resolutely behind the Resolute desk in the Oval Office, the cameras rolling, you issue a stark, uncompromising warning broadcast live to the world: any nation harboring, funding, or even inadvertently ignoring cyber-terrorists will be formally treated as an active enemy combatant in a theater of war. The escalation is breathtaking in its audacity, instantly sending global markets into a terrifying, uncontrollable tailspin. Trading is forcefully halted on Wall Street within minutes to prevent a total market collapse. Long-standing NATO allies nervously distance themselves, issuing mealy-mouthed statements of 'profound concern' and recalling ambassadors for 'consultations.' Meanwhile, the targeted Eastern European nation, reeling from the blackout, formally requests urgent UN military intervention and crippling economic sanctions against the United States. The Senior Strategist aggressively insists this raw display of unyielding, imperial power is exactly what the populist base intensely demands, pointing frantically to snap polls showing a sudden, massive spike in aggressive nationalism. But the diplomatic isolation is profound, freezing cold, and immediate. The State Department is actively hemorrhaging career diplomats who are resigning in loud, very public protest. The Chief of Staff, looking dangerously pale and exhausted, warns that furious leaders in Congress are actively drafting bipartisan censure resolutions, with some extreme elements even openly whispering about invoking the 25th Amendment to remove a 'rogue' president. You have successfully backed the entire administration into a perilous, claustrophobic corner where the only way out is through sheer, unrelenting force of will. By refusing to compromise or apologize, you risk sparking a broader, potentially kinetic global conflict that nobody genuinely wants, but which your heated, belligerent rhetoric may have inadvertently made completely inevitable. The world holds its breath, waiting to see who blinks first in this terrifying game of geopolitical chicken.`,
    speakerLines: [
      { character: 'Senior Strategist', line: 'They only respect raw strength. The internal polls show a massive ten-point bump in strong leadership metrics. Stay the course.' },
      { character: 'Chief of Staff', line: 'Leadership? The G7 is actively threatening to completely boycott the upcoming summit. We are entirely, terrifyingly alone on the world stage.' },
      { character: 'Secretary of State', line: 'My European counterparts are refusing to take my calls. You have shattered seventy years of allied trust in a single afternoon.' },
      { character: 'Senate Majority Leader', line: 'You are risking World War III for a temporary bump in the polls. The Senate will not blindly follow you over this cliff.' },
      { character: 'Netanyahu', line: 'Mr. President, a wounded animal is dangerous, but an isolated superpower is catastrophic. You must find a way to project strength without severing all ties.' }
    ],
    ticker: [
      { source: 'Reuters', headline: 'US Doubles Down on Aggressive Cyber Strikes, Deeply Isolating Historic Allies' },
      { source: 'AP', headline: 'Global Markets Plunge Amidst Validated Fears of Expanding Kinetic Cyber War' },
      { source: 'NYT', headline: 'The Unraveling of the Western Alliance: President Risks Global Conflict' },
      { source: 'Truth Social', headline: 'AMERICA FIRST ALWAYS!! NO APOLOGIES TO THE WEAK EUROPEAN GLOBALISTS!!' },
      { source: 'CNN', headline: 'Bipartisan Senate Coalition Drafting Unprecedented Censure Resolution Against President' }
    ],
    choices: [
      { id: 'gen_21_1', text: 'Mobilize cyber units for global preemptive strikes.', risk: 'nuclear' },
      { id: 'gen_21_2', text: 'Call an emergency summit to force allies into line.', risk: 'high' },
      { id: 'gen_21_3', text: 'Focus solely on domestic hardening and ignore the international fallout.', risk: 'medium' }
    ],
    stateUpdates: { turn: 20, date: '2027-10-16', approvalRating: state.approvalRating - 3 }
  }),

  cyber_retaliate_backchannel: (state) => ({
    narrative: `You choose the perilous, shadowy path of quiet diplomacy over public confrontation. The Vice President and the Secretary of State are secretly dispatched on a covert, unlogged military flight to a secure facility in Geneva. Their mandate: to meet directly with the furious, deeply aggrieved leadership of the affected Eastern European nation and buy their silence. In a windowless, heavily bug-swept room, your administration authorizes a massive, highly classified financial aid package—cleverly disguised within the bloated federal budget as emergency agricultural subsidies and vital infrastructural grants—in direct exchange for their absolute, ironclad silence regarding the true origin of the crippling cyber strike. It’s a delicate, treacherous high-wire act of international bribery and cynical statecraft that would end your presidency if exposed. The operation successfully remains largely out of the mainstream press, burying the diplomatic crisis before it can truly detonate on the world stage. But the internal financial cost is staggering, and the US intelligence community deeply resents the humiliating compromise, feeling their operational success was carelessly traded away for cheap political expediency. The Attorney General, reviewing the tangled treasury transfers, warns in a hushed, terrified tone that the slush fund utilized for the payoff is wildly, undeniably illegal, constituting a massive misappropriation of congressionally approved funds that borders on extortion. You have narrowly averted a catastrophic international incident and temporarily preserved the fragile NATO alliance, but the immense political debts incurred in the shadows will inevitably come due. The angry whispers in the Pentagon are growing louder, and the precarious, labyrinthine tower of financial lies you've constructed to hide the payout threatens to violently collapse the very moment a determined inspector general or an ambitious, Pulitzer-hungry investigative journalist starts aggressively pulling at the budgetary threads.`,
    speakerLines: [
      { character: 'Vice President', line: 'They took the deal. The crisis is contained. But make no mistake, they know they completely own us now.' },
      { character: 'Attorney General', line: 'If the GAO audits that agricultural fund and finds a two billion dollar black hole, we are all going to federal prison.' },
      { character: 'Chief of Staff', line: 'We bought time. That is the only currency that matters in this building. We can figure out the cover-up tomorrow.' },
      { character: 'Secretary of State', line: 'Their Prime Minister smiled the entire time I signed the transfer. He enjoyed humiliating the United States.' },
      { character: 'NYT Reporter', line: 'Press Secretary, can you explain the sudden, massive reallocation of USDA funds to Eastern Europe amidst a global crisis?' }
    ],
    ticker: [
      { source: 'AP', headline: 'Tensions Suddenly Ease in Eastern Europe Following Unexplained Blackouts' },
      { source: 'CNN', headline: 'Baffled Congress Questions Sudden, Massive Surge in Eastern European Agricultural Aid' },
      { source: 'Fox News', headline: 'WHERE IS THE TAXPAYER MONEY GOING? CONSERVATIVES DEMAND IMMEDIATE TRANSPARENCY!' },
      { source: 'Reuters', headline: 'Diplomatic Sources Hint at Secret Financial Settlement to Avoid Cyber Conflict' },
      { source: 'NYT', headline: 'The Mystery of the Missing Billions: A Deep Dive into the Federal Budget Anomaly' }
    ],
    choices: [
      { id: 'gen_21_4', text: 'Liquidate the remaining funds to cover your tracks.', risk: 'nuclear' },
      { id: 'gen_21_5', text: 'Classify the entire agricultural budget as national security.', risk: 'high' },
      { id: 'gen_21_6', text: 'Attempt to pass a retroactive authorization through a friendly committee.', risk: 'medium' }
    ],
    stateUpdates: { turn: 20, date: '2027-10-16', approvalRating: state.approvalRating + 1 }
  }),

  cyber_retaliate_un_appeal: (state) => ({
    narrative: `You travel directly to New York, the heavily armored presidential motorcade carving through the silent, highly secured streets of Manhattan, to stand before the vast, intimidating chamber of the UN General Assembly. In a deeply controversial, painstakingly negotiated speech written entirely by the dovish Vice President, you take the historically unprecedented step of formally admitting the United States' direct, undeniable role in the devastating collateral damage of the recent cyber strike. You carefully frame the disastrous, deadly outcome as a tragic, deeply regrettable error in the vital, ongoing defense against aggressive global cyber-terrorism, rather than a malicious act of imperial overreach. To secure forgiveness and prevent a complete fracturing of NATO, you publicly pledge billions of dollars in comprehensive reparations to the affected sovereign nation. The international community, completely stunned by the sheer rarity of raw American contrition, cautiously applauds your remarkable transparency, and the imminent, terrifying threat of global economic sanctions rapidly dissolves. But back home in Washington, the domestic political execution is swift, brutal, and utterly unsparing. Furious conservative opponents immediately brand the UN address the 'Apology Tour 2.0', loudly accusing you of groveling before hostile foreign powers and projecting fatal, unforgivable weakness to our true enemies. Your approval ratings plummet precipitously, collapsing catastrophically among hardliners, moderates, and independents alike. The Senior Strategist, absolutely livid at the perceived total surrender of American exceptionalism, furiously tenders their resignation in violent protest, immediately leaking a scathing, bridge-burning departure memo to the conservative press. The atmosphere in the West Wing rapidly turns toxic, thick with bitter mutual recrimination and the unmistakable, lingering stench of a doomed, flailing re-election campaign. You have successfully salvaged America's moral standing and credibility on the complex world stage, averting a devastating geopolitical crisis, but you may have permanently sacrificed your own presidency, your entire domestic agenda, and your political legacy to accomplish it. You are now a deeply wounded, isolated leader, surrounded by circling political sharks.`,
    speakerLines: [
      { character: 'Senior Strategist', line: 'You just handed the opposition their vicious campaign commercials for the next decade. This is political suicide. I am out.' },
      { character: 'Chief of Staff', line: 'It was the right thing to do for the country. But it is absolutely going to cost us everything in November.' },
      { character: 'Vice President', line: 'You showed true courage today, Mr. President. History will judge this moment far more kindly than the current polls do.' },
      { character: 'Senate Majority Leader', line: 'My phones are melting down. Half my caucus wants to primary you, and the other half wants to impeach you.' },
      { character: 'Netanyahu', line: 'When you show your neck to the world, they do not see nobility. They only see an opportunity to strike.' }
    ],
    ticker: [
      { source: 'NYT', headline: 'President Shockingly Admits US Role in Devastating Cyber-Attack, Pledges Billions in Reparations' },
      { source: 'Fox News', headline: 'DISGRACEFUL COWARDICE! WEAK PRESIDENT BOWS AND GROVELS TO GLOBALISTS AT UN!' },
      { source: 'Reuters', headline: 'Stunned UN Applauds Rare, Historic Moment of Total American Transparency' },
      { source: 'CNN', headline: 'Senior Strategist Resigns in Furious Protest Over "Apology Tour" UN Speech' },
      { source: 'Truth Social', headline: 'IMPEACH THE TRAITOR IN CHIEF!! HE SOLD OUT AMERICA TO THE UN!!' }
    ],
    choices: [
      { id: 'gen_21_7', text: 'Purge the hawks from your cabinet to unify your administration.', risk: 'high' },
      { id: 'gen_21_8', text: 'Launch a massive PR campaign to spin the apology as strength.', risk: 'medium' },
      { id: 'gen_21_9', text: 'Abruptly pivot to a domestic wedge issue to distract the media.', risk: 'nuclear' }
    ],
    stateUpdates: { turn: 20, date: '2027-10-16', approvalRating: state.approvalRating - 6 }
  }),

  cyber_ransom_leak: (state) => ({
    narrative: `To aggressively protect the fragile administration from the mounting, existential fallout of the secret ransom payment, you forcefully authorize a deeply complex, highly illegal domestic disinformation campaign. The CIA is illegally ordered to meticulously seed a false, elaborate narrative that the massive crypto payment was actually a highly sophisticated, multi-agency honeypot sting meticulously aimed at mapping and dismantling the global hackers' sprawling financial network. Forged ledgers, doctored transcripts, and highly classified, yet entirely fake, internal memos are selectively leaked to friendly, unquestioning journalists desperate for an exclusive. For a fleeting, triumphant moment, the mainstream media eagerly takes the bait, lavishly praising the administration's brilliant 4D chess, strategic cunning, and decisive action. However, the original hackers, profoundly insulted by the arrogant deception and eager to maximally humiliate the US government, retaliate with devastating, merciless speed. They unceremoniously dump the genuine, unredacted transaction logs, decrypted internal White House emails, and undeniable cryptographic proofs directly onto the dark web, definitively proving the White House meekly capitulated and paid the extortion demand in full. The elaborate lie is exposed in spectacular, undeniable fashion, broadcasting your administration's profound deceit to the entire globe. The Attorney General is absolutely furious, violently throwing a briefing binder across the Oval Office and immediately demanding the appointment of an independent special counsel to investigate the blatantly illegal use of federal intelligence assets for cheap domestic political cover. The Chief of Staff scrambles frantically to find a plausible, high-level fall guy, but the rot clearly leads straight to the Resolute desk. The administration's fundamental credibility is reduced to smoldering ashes, incinerated by its own breathtaking hubris. You are no longer just fighting a shadowy cyber war; you are desperately, hopelessly fighting to survive a catastrophic, presidency-ending political scandal that threatens to tear the country apart.`,
    speakerLines: [
      { character: 'NYT Reporter', line: 'The blockchain cryptographic signatures don\'t lie, Mr. President. Can you explain the massive, glaring discrepancy between your sworn statements and the public ledger?' },
      { character: 'Attorney General', line: 'I absolutely cannot and will not defend this. You lied to the American public, and you illegally weaponized the intelligence apparatus to do it.' },
      { character: 'Chief of Staff', line: 'We need a scapegoat. Someone high up in the CIA needs to take the absolute fall for going rogue with the disinformation campaign.' },
      { character: 'Senior Strategist', line: 'Deny the leak. Call it a deepfake. Call it Russian interference. If you admit to the lie now, we are entirely finished.' },
      { character: 'Vice President', line: 'I am retaining outside legal counsel. The Judiciary Committee is already drafting subpoenas for everyone in this room.' }
    ],
    ticker: [
      { source: 'CNN', headline: 'WHITE HOUSE LIES EXPOSED: LEAKED BLOCKCHAIN DATA PROVES BILLION DOLLAR RANSOM PAID' },
      { source: 'AP', headline: 'Bipartisan Calls for Immediate Impeachment Grow Over Massive Cyber Ransom Cover-Up' },
      { source: 'Fox News', headline: 'THE MOST CORRUPT, LYING ADMINISTRATION IN HISTORY CAUGHT COMPLETELY RED-HANDED!' },
      { source: 'Reuters', headline: 'Attorney General Reportedly Considering Resignation Amidst Exploding Disinformation Scandal' },
      { source: 'NYT', headline: 'Anatomy of a Cover-Up: How the White House Weaponized the CIA Against the Press' }
    ],
    choices: [
      { id: 'gen_21_10', text: 'Order the DOJ to seize the servers hosting the leaked data.', risk: 'nuclear' },
      { id: 'gen_21_11', text: 'Offer the Chief of Staff’s resignation to appease the press.', risk: 'high' },
      { id: 'gen_21_12', text: 'Claim the dumped logs are deepfaked Russian disinformation.', risk: 'medium' }
    ],
    stateUpdates: { turn: 20, date: '2027-10-16', approvalRating: state.approvalRating - 8 }
  }),

  cyber_ransom_coverup: (state) => ({
    narrative: `You drop the absolute hammer, prioritizing sheer survival over democratic norms. Citing profound, apocalyptic national security risks, you fiercely invoke extreme executive privilege and issue a blanket, historically unprecedented gag order on the investigative reporter and their entire publishing organization. Heavily armed federal agents from the DOJ secure the newsroom in a shocking midnight raid, aggressively seizing hard drives, unencrypted servers, and reporters' personal, handwritten notebooks. The suppression of the story is brutally total, but the resulting optical fallout is nothing short of catastrophic. First Amendment advocates, constitutional scholars, and civil rights organizations immediately launch emergency, fast-tracked appeals to the Supreme Court, loudly accusing you of operating a fascist police state and permanently shredding the Constitution. The Vice President distances themselves entirely from the escalating disaster, blatantly refusing to defend the draconian action on the Sunday morning political talk shows, clearly eyeing their own political survival and a potential primary challenge. The loyalist Chief of Staff coldly defends the authoritarian move as an ugly but vital necessity to prevent mass panic, but the West Wing is rapidly paralyzed by a terrifying wave of internal, retaliatory leaks as terrified staffers realize the tyrannical, paranoid lengths to which you will go to protect your darkest secrets. You have successfully hidden the humiliating ransom payment from the public eye, but you have intentionally ignited a roaring, uncontrollable constitutional crisis that threatens to burn down the entire executive branch. Massive protests erupt outside the White House gates, demanding the immediate release of the seized journalistic materials and your resignation. The media landscape, historically fractured and fiercely competitive, suddenly unites in furious, monolithic opposition to your administration's overreach. You are now ruling entirely through raw, naked intimidation, turning the very fabric of American democracy into a blunt weapon to shield your own disastrous miscalculations.`,
    speakerLines: [
      { character: 'Chief of Staff', line: 'We contained the story. That was the primary, overriding objective. The press will scream, but they cannot print what they do not have.' },
      { character: 'Vice President', line: 'You sent heavily armed federal agents into a free American newsroom. This is indefensible. I cannot and will not defend this madness.' },
      { character: 'Attorney General', line: 'The Supreme Court will strike this gag order down 9-0. When they do, the backlash will be ten times worse than the original leak.' },
      { character: 'Senior Strategist', line: 'Let the media cry about the First Amendment. Our base loves seeing the corrupt press get put in their place. Lean into it.' },
      { character: 'Senate Majority Leader', line: 'You are forcing my members to choose between the Constitution and their President. Do not make them make that choice.' }
    ],
    ticker: [
      { source: 'NYT', headline: 'PRESS FREEDOM UNDER BRUTAL SIEGE: ARMED FEDERAL AGENTS RAID NEWSROOM, SEIZE MATERIALS' },
      { source: 'CNN', headline: 'Unprecedented Constitutional Crisis Looms Over President\'s Draconian Journalist Gag Order' },
      { source: 'Reuters', headline: 'West Wing Staff Morale Plummets Amidst Suffocating Paranoia and Retaliatory Internal Leaks' },
      { source: 'Fox News', headline: 'PRESIDENT PLAYS HARDBALL WITH FAKE NEWS MEDIA OVER CRITICAL NATIONAL SECURITY INTEL' },
      { source: 'AP', headline: 'Supreme Court Agrees to Hear Emergency Appeal on White House Prior Restraint Order' }
    ],
    choices: [
      { id: 'gen_21_13', text: 'Defy the inevitable Supreme Court order to release the materials.', risk: 'nuclear' },
      { id: 'gen_21_14', text: 'Pivot to an aggressive anti-media narrative to rally the base.', risk: 'high' },
      { id: 'gen_21_15', text: 'Secretly negotiate with the publisher to drop the story for exclusive access.', risk: 'medium' }
    ],
    stateUpdates: { turn: 20, date: '2027-10-16', approvalRating: state.approvalRating - 4 }
  }),

  cyber_ransom_arrest: (state) => ({
    narrative: `The Department of Justice moves with terrifying, highly coordinated swiftness in the dead of night. The NSA whistleblower is aggressively arrested at gunpoint by heavily armed federal tactical agents on severe, trumped-up charges of high treason and extreme violations of the Espionage Act. They are immediately transported to a secure, undisclosed location and held indefinitely without bail in a maximum-security facility, aggressively denied immediate access to legal counsel. The administration ruthlessly spins the brutal arrest as a necessary, deeply patriotic purge of rogue, highly dangerous, and partisan elements deeply embedded within the 'deep state' intelligence community. While the hardline, loyalist base loudly cheers the decisive, authoritarian action at raucous political rallies, the broader, sprawling intelligence community recoils in absolute, chilling horror. Key agency directors quietly threaten mass, highly coordinated resignations, deeply fearing they are next on the paranoid administration's rapidly expanding enemies list. The Attorney General is visibly uncomfortable with the draconian, wildly inflated capital charges, warning in tense private meetings that a highly publicized public trial will inevitably expose the very state secrets and illegal ransom payments you are so desperately trying to hide. You are successfully ruling through sheer, unadulterated fear and intimidation, but the crucial institutional foundation of your presidency is cracking violently beneath your feet. By flagrantly weaponizing the Espionage Act against a domestic whistleblower, you have effectively declared open war on your own intelligence apparatus, creating a toxic environment of paralyzing paranoia where loyalties are constantly questioned and ruthless backstabbing becomes the only reliable means of survival. The message is painfully, terrifyingly clear to absolutely everyone in Washington: cross the President, expose the truth, and you will be utterly and completely destroyed.`,
    speakerLines: [
      { character: 'Attorney General', line: 'Treason is a literal capital offense. We are pushing a very dangerous, legally baseless boundary here. This is a show trial.' },
      { character: 'Senior Strategist', line: 'We made a very public, very painful example of them. No one else in the alphabet soup will ever dare leak against us again.' },
      { character: 'Director of National Intelligence', line: 'My people are terrified. If they believe you will execute them for telling the truth, they will stop bringing you the intelligence you need.' },
      { character: 'Chief of Staff', line: 'Keep them isolated. If they get a microphone, the entire ransom narrative completely unravels before our eyes.' },
      { character: 'NYT Reporter', line: 'Mr. President, human rights organizations are calling the whistleblower a political prisoner. How do you respond?' }
    ],
    ticker: [
      { source: 'Fox News', headline: 'TRAITOR ARRESTED! PRESIDENT FINALLY CLEANS HOUSE AT THE CORRUPT NSA' },
      { source: 'AP', headline: 'Intelligence Community Deeply Alarmed by Draconian, Unprecedented Espionage Charges' },
      { source: 'NYT', headline: 'The Chilling Effect: Whistleblowers Brutally Silenced by Threat of Treason and Execution' },
      { source: 'CNN', headline: 'Civil Liberties Groups Demand Immediate Release of NSA Analyst Held Without Bail' },
      { source: 'Reuters', headline: 'Fears of Retaliation Paralyze Vital Information Sharing Between Key Spy Agencies' }
    ],
    choices: [
      { id: 'gen_21_16', text: 'Establish a covert "loyalty review" board for all intelligence agencies.', risk: 'nuclear' },
      { id: 'gen_21_17', text: 'Offer the whistleblower a plea deal for complete silence.', risk: 'high' },
      { id: 'gen_21_18', text: 'Publicly smear the whistleblower as a foreign asset to taint the jury pool.', risk: 'medium' }
    ],
    stateUpdates: { turn: 20, date: '2027-10-16', approvalRating: state.approvalRating - 2 }
  }),

  cyber_domestic_crackdown: (state) => ({
    narrative: `Crossing the absolute, irreversible Rubicon of American democracy, you sign an unprecedented, draconian executive order entirely suspending the writ of habeas corpus for anyone unilaterally designated by the executive branch as a domestic cyber-terrorist. Instantly, the standard FBI sweeps transform into terrifying, heavily militarized tactical operations. American citizens, merely suspected of radical political sympathies or digital dissent, are detained indefinitely without trial at undisclosed domestic black sites. The Senate Majority Leader calls you in a state of absolute, breathless panic, stating flatly that they cannot and will not hold back the massive, bipartisan tide of imminent, fast-tracked impeachment inquiries. The Attorney General formally and very publicly resigns in disgust, refusing outright to enforce what they forcefully call a blatant, tyrannical violation of the United States Constitution. Enraged mass protests and violent, destructive riots spontaneously erupt in every major city across the country, with heavily armored police clashing violently with furious demonstrators in the streets. The Senior Strategist, eyes wide with a terrifying, manic energy, urges you to immediately invoke the Insurrection Act and deploy the fully armed National Guard to brutally crush the protests with overwhelming lethal force, insisting loudly that legendary political strongmen are forged in the blazing fires of national chaos. You have successfully seized total, terrifying, unprecedented control of the federal law enforcement apparatus, but you are now ruling a deeply fractured, bleeding nation teetering on the absolute brink of a catastrophic second civil war. The original cyberattack that started this crisis is almost forgotten by the public, entirely eclipsed by the sprawling, dystopian police state you have rapidly erected in its wake. The history books will undoubtedly record this exact, blood-soaked moment as the tragic day the American Republic fundamentally and permanently broke under the weight of executive overreach.`,
    speakerLines: [
      { character: 'Attorney General', line: 'I resign, effective immediately. This is a dictatorship masquerading as an emergency response. You have destroyed the rule of law.' },
      { character: 'Senior Strategist', line: 'Let them riot in the streets. We bring in the National Guard, we crack skulls, and we show them what real authority looks like.' },
      { character: 'Senate Majority Leader', line: 'We are rapidly losing the Republic, and you are cheering it on from the bunker. I am drafting articles of impeachment.' },
      { character: 'Vice President', line: 'You are arresting American citizens without charge. I invoke the 25th Amendment. You are unfit for this office.' },
      { character: 'Chief of Staff', line: 'The military brass is questioning the legality of your orders. If the Pentagon fractures, we lose everything.' }
    ],
    ticker: [
      { source: 'CNN', headline: 'HABEAS CORPUS SUSPENDED: CIVIL LIBERTIES EVAPORATE AS PRESIDENT SEIZES POWER' },
      { source: 'NYT', headline: 'Attorney General Resigns in Furious Protest of "Authoritarian" Presidential Decrees' },
      { source: 'Fox News', headline: 'LAW AND ORDER: PRESIDENT DEPLOYS GUARD TO RESTORE PEACE TO BURNING CITIES' },
      { source: 'AP', headline: 'Bipartisan Senate Coalition Readies Immediate Impeachment Over Domestic Black Sites' },
      { source: 'Reuters', headline: 'Widespread Panic and Rioting Erupts Following Mass Extrajudicial Arrests' }
    ],
    choices: [
      { id: 'gen_21_19', text: 'Invoke the Insurrection Act and deploy the military domestically.', risk: 'nuclear' },
      { id: 'gen_21_20', text: 'Appoint a loyalist Attorney General to fast-track military tribunals.', risk: 'high' },
      { id: 'gen_21_21', text: 'Attempt to force a favorable Supreme Court ruling to legitimize the order.', risk: 'medium' }
    ],
    stateUpdates: { turn: 20, date: '2027-10-16', approvalRating: state.approvalRating - 10 }
  }),

  cyber_domestic_walkback: (state) => ({
    narrative: `Recognizing the perilous, deeply unsustainable constitutional territory you have recklessly wandered into, you humiliatingly order the FBI to quietly and immediately release the dozens of detained, completely innocent digital suspects. In a painfully awkward, deeply disastrous prime-time press conference, you desperately attempt to awkwardly pivot the entire narrative, unconvincingly claiming the domestic terror cell was merely a "highly sophisticated digital front" and that the true, actual culprits are, in fact, well-funded foreign state actors. The public walkback is incredibly clumsy, wholly transparent, and completely shatters whatever fragile remaining credibility your rapidly sinking administration held. The enraged, newly released activists, heavily backed by powerful, well-funded civil liberties organizations, immediately file monumental, multi-billion dollar civil rights and false imprisonment lawsuits against the federal government, virtually guaranteeing years of grueling, highly publicized depositions for your entire inner circle. The Senior Strategist is absolutely furious at the humiliating, groveling display of public weakness, violently throwing a coffee cup against the Oval Office wall and screaming that you have permanently, irrevocably alienated the hardline base who wanted blood. Meanwhile, the mainstream media utterly savages your pathetic indecision, mercilessly painting you as a panicking, incompetent amateur who is wildly, dangerously out of your depth during a true crisis. You successfully avoided a terminal, republic-ending constitutional crisis, but you now look hopelessly inept, weak, and perpetually terrified of your own shadow. Most damningly of all, the true international hackers, watching your spectacular political self-immolation from afar, remain completely at large, loudly and publicly mocking your administration's flailing, disastrous response on global dark web forums. You are now a profoundly wounded, lame-duck president, rapidly hemorrhaging vital political capital with every passing hour, entirely paralyzed by the devastating, inescapable consequences of your own panicked, poorly constructed lies.`,
    speakerLines: [
      { character: 'Senior Strategist', line: 'You blinked. You had the opposition completely on the ropes, the base was fired up, and you cowardly blinked. We look pathetic.' },
      { character: 'Chief of Staff', line: 'The civil liberty lawsuits alone will completely bankrupt the DOJ budget for the next decade. We are looking at billions in settlements.' },
      { character: 'Attorney General', line: 'Releasing them was the only legal option, but politically, you just admitted to the entire world that you lied to start a panic.' },
      { character: 'Senate Majority Leader', line: 'You made us all defend your fake domestic terror plot on television, and then you hung us out to dry. Do not expect our help again.' },
      { character: 'NYT Reporter', line: 'Mr. President, if the domestic threat was a lie, how can the American people trust anything you say about the foreign threat?' }
    ],
    ticker: [
      { source: 'AP', headline: 'Administration Massively Stumbles, Releases All Detained "Terrorists" Without Charge' },
      { source: 'CNN', headline: 'A Presidency in Freefall: The Disastrous, Humiliating Cyber Walkback' },
      { source: 'Fox News', headline: 'WEAK LEADERSHIP BOWS TO THE WOKE MOB AND RELEASES DANGEROUS THREATS!' },
      { source: 'NYT', headline: 'Billions in Civil Rights Lawsuits Filed Against White House Over False Arrests' },
      { source: 'Reuters', headline: 'Hackers Mock "Incompetent" US Administration on Global Dark Web Forums' }
    ],
    choices: [
      { id: 'gen_21_22', text: 'Launch an unprovoked kinetic strike abroad to desperately show strength.', risk: 'nuclear' },
      { id: 'gen_21_23', text: 'Settle the civil suits immediately for billions to make them disappear.', risk: 'high' },
      { id: 'gen_21_24', text: 'Blame faulty intelligence and restructure the entire DNI apparatus.', risk: 'medium' }
    ],
    stateUpdates: { turn: 20, date: '2027-10-16', approvalRating: state.approvalRating - 7 }
  }),

  cyber_domestic_fbi_purge: (state) => ({
    narrative: `To aggressively deflect mounting, dangerous blame from the Oval Office regarding the disastrous, unconstitutional domestic raids, you mercilessly and very publicly fire the esteemed FBI Director via a humiliating, all-caps late-night tweet. You baselessly accuse them of profound overzealousness, deep partisan bias, and gross, unforgivable incompetence in executing the very raids you secretly demanded. Moving with ruthless, terrifying speed, you immediately install a fiercely partisan, completely unqualified loyalist as the Acting Director. Their singular, explicit mandate: to quietly bury and destroy the original, highly classified presidential directive that actually ordered the controversial crackdown in the first place, ensuring your fingerprints are wiped from the crime. The entire federal intelligence community is completely aghast, deeply viewing the drastic, authoritarian move as a naked, extremely dangerous politicization of historically independent federal law enforcement. The Senate, sensing deep political vulnerability and smelling blood in the water, promises grueling, viciously partisan confirmation hearings that will effectively gridlock your entire legislative agenda for the remainder of the year. The Chief of Staff nods approvingly at the sheer, brutal Machiavellian pragmatism of the ruthless scapegoating, but the Attorney General is completely terrified by the dark, authoritarian precedent being irreversibly set. You have narrowly survived the immediate, bruising news cycle by violently tossing a dedicated public servant to the wolves, but you have fundamentally and perhaps permanently gutted the essential independence of the FBI. The bureau is now deeply fractured, riddled with toxic internal paranoia, and entirely paralyzed by the fear that any legitimate investigation touching the White House will end in immediate, vindictive termination. You are successfully consolidating vast executive power at the severe, terminal cost of fundamental institutional integrity, actively transforming the nation's premier law enforcement agency into a personal, heavily armed political shield to protect yourself.`,
    speakerLines: [
      { character: 'Chief of Staff', line: 'The Director was entirely expendable. The Presidency is not. We control the narrative now. Bury the paper trail immediately.' },
      { character: 'Senate Majority Leader', line: 'You better hope this deeply unqualified new Acting Director knows exactly how to stonewall a federal subpoena, because I am issuing ten tomorrow.' },
      { character: 'Attorney General', line: 'You cannot treat the Federal Bureau of Investigation like your own personal security detail. This crosses every legal red line we have left.' },
      { character: 'Senior Strategist', line: 'We drained the swamp. The base loves seeing the deep state get fired on live television. Keep the purges coming.' },
      { character: 'NYT Reporter', line: 'Mr. President, did you fire the FBI Director specifically to cover up your own direct involvement in ordering the unconstitutional raids?' }
    ],
    ticker: [
      { source: 'NYT', headline: 'SATURDAY NIGHT MASSACRE REPEATS? PRESIDENT FIRES FBI DIRECTOR IN LATE-NIGHT TWEET' },
      { source: 'Fox News', headline: 'HOUSE CLEANING: PRESIDENT DRAINS THE CORRUPT SWAMP AT PARTISAN FBI' },
      { source: 'Reuters', headline: 'Furious Senate Vows to Block Highly Partisan Loyalist FBI Appointment Indefinitely' },
      { source: 'CNN', headline: 'Intelligence Officials Warn of Deep Institutional Paralysis Following FBI Purge' },
      { source: 'AP', headline: 'Leaked Memos Suggest Fired FBI Director Was Resisting Unlawful White House Orders' }
    ],
    choices: [
      { id: 'gen_21_25', text: 'Order the new FBI Director to open investigations into your political rivals.', risk: 'nuclear' },
      { id: 'gen_21_26', text: 'Refuse to submit the Acting Director for Senate confirmation indefinitely.', risk: 'high' },
      { id: 'gen_21_27', text: 'Distract the Senate by floating a radical Supreme Court nominee.', risk: 'medium' }
    ],
    stateUpdates: { turn: 20, date: '2027-10-16', approvalRating: state.approvalRating - 3 }
  })
};
