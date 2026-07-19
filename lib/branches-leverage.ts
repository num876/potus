import { GameState } from '@/types/game';
import { NarrativeResponse } from './narrative-engine';

// ═══════════════════════════════════════════════════════════════════════
// LEVERAGE PATH — Turn 2 & Turn 3 Branches
// ═══════════════════════════════════════════════════════════════════════
// These branches follow from the Turn 1 leverage choices (c3_a, c3_b,
// c3_c) and chain into conclusive endings. All IDs are unique to the
// leverage path to avoid collision with other scenario branches.

export const leverageBranches: Record<string, (state: GameState) => NarrativeResponse> = {

  // ═════════════════════════════════════════════════════════════════════
  // FROM c3_a — Coerced Senator Caldwell
  // ═════════════════════════════════════════════════════════════════════

  // ── lev_a_1: Pressed advantage — called two more senators ──────────
  'lev_a_1': (state) => ({
    narrative: `The second call goes to Senator Briggs of Montana — a man woven from old leather, cattle country, and combat deployments. He’s the kind of man who shakes your hand as if he is actively testing your skeletal integrity, sizing up whether you are real or just another Beltway phantom. He listens to your pitch in absolute, agonizing silence. The hum of the secure line feels like a physical weight in the Oval Office. When he finally speaks, the syllables drop like anvil strikes: "I record my calls, Mr. President." He doesn't wait for your response. The line goes dead with a hollow click. You hang up slowly, staring at the receiver as if it has transmuted into a venomous snake. The Chief of Staff is already moving, ripping open his laptop, his eyes wild with a sudden, devastating realization. He begins pulling up the FISA protocols, his fingers hammering the keys, calculating the catastrophic odds of whether a sitting Commander-in-Chief can be legally wiretapped by a co-equal branch of government. 

Before you can even begin to process the Briggs disaster, the heavy oak door of the Oval Office swings open. The Senior Strategist stands framed in the doorway, the color completely drained from their face. Word has just arrived from Justice: Senator Delacroix of Louisiana took your call, agreed to vote yes with suspicious alacrity, and then immediately drove to the J. Edgar Hoover Building. She didn't go through back channels. She didn't call a friendly deputy. She walked right through the front doors, in broad daylight, flanked by her legal counsel. 

The FBI now possesses a pristine, digital recording of your voice making what any ambitious federal prosecutor would eagerly classify as a conditional, extortive threat explicitly tied to highly classified, unreleased Epstein documents. The room suddenly feels bereft of oxygen. The Oval Office, the absolute epicenter of global power, feels like a shrinking prison cell. The Chief of Staff slowly closes his laptop, sets his phone face-down on the Resolute Desk, looks you directly in the eye, and utters the six words every president spends their entire life dreading: "Sir, we need to call counsel."`,
    speakerLines: [
      { character: 'Chief of Staff', line: `Briggs recorded the call. Delacroix went straight to the FBI. We are no longer in the realm of political hardball; we have crossed into felony obstruction with physical audio evidence. I need you to take your hand off that phone and stop making calls. Right now. Tonight.` },
      { character: 'Senior Strategist', line: `Delacroix was always a treacherous snake. She took the deal, smiled, and immediately ran to the feds with it to play the martyr. We have a vanishingly small window to completely discredit her credibility before the Bureau officially opens a formal file.` },
      { character: 'Vice President', line: `Mr. President, I am hearing from Senate leadership that the entire caucus is in freefall. They smell blood in the water. Three more senators are currently drafting a joint statement of condemnation. If that drops, this turns into an impeachment conversation by Friday morning.` },
      { character: 'Attorney General', line: `As the chief law enforcement officer, I cannot be in this room while you formulate a response to an ongoing federal investigation. I am formally advising you to retain private, outside criminal defense counsel immediately.` },
      { character: 'NYT Reporter', line: `Mr. President, can you confirm reports that multiple Senators have submitted audio recordings to the Department of Justice regarding your recent legislative outreach?` }
    ],
    ticker: [
      { id: 'la1_1', source: 'AP', headline: 'BREAKING: Sources confirm FBI has received explosive audio recording related to White House communications with sitting senators', urgency: 'breaking', requiresResponse: true },
      { id: 'la1_2', source: 'CNN', headline: 'Legal scholars and constitutional experts: Recorded presidential calls could constitute direct evidence of felony coercion', urgency: 'high', requiresResponse: false },
      { id: 'la1_3', source: 'NYT', headline: 'Senator Delacroix seen entering FBI headquarters in highly unusual daytime visit, accompanied by legal team', urgency: 'high', requiresResponse: true },
      { id: 'la1_4', source: 'Fox News', headline: 'White House pushes aggressive, uncompromising legislative strategy ahead of crucial tax reconciliation vote', urgency: 'medium', requiresResponse: false },
      { id: 'la1_5', source: 'Reuters', headline: 'US Treasury yields spike violently amid unprecedented political instability and rumors of impending indictments', urgency: 'high', requiresResponse: false },
      { id: 'la1_6', source: 'Truth Social', headline: 'THE DEEP STATE IS TRYING TO FRAME THE PRESIDENT FOR MAKING PHONE CALLS! WITCH HUNT!', urgency: 'medium', requiresResponse: false }
    ],
    choices: [
      { id: 'lev_a_1_deny', label: 'Deny everything — claim the calls were routine legislative outreach', risk: 'high', hint: `If the recordings surface publicly, the lie dramatically compounds the crime. You will be layering perjury and false statements on top of felony coercion.` },
      { id: 'lev_a_1_fire', label: 'Fire the FBI Director before a formal investigation opens', risk: 'nuclear', hint: `The ghost of James Comey. The Saturday Night Massacre. The historical parallels will write themselves, and the backlash will be swift and merciless.` },
      { id: 'lev_a_1_cooperate', label: 'Get ahead of it — voluntarily turn over call logs and request a special counsel', risk: 'medium', hint: `You surrender the initiative but perhaps survive the immediate blast radius. The special counsel investigation could drag on for years, paralyzing your agenda.` },
    ],
    stateUpdates: {
      turn: 3,
      date: 'February 1, 2025',
      approvalRating: Math.max(15, state.approvalRating - 8),
      legalExposure: Math.min(100, state.legalExposure + 22),
      crisisLevel: 'constitutional' as const,
      currentSceneTitle: 'The Tape',
      currentBriefing: 'The FBI has a pristine recording of you coercing a United States senator. The question is no longer political — it is strictly criminal. The walls are closing in rapidly.',
      approvalByGroup: {
        ...state.approvalByGroup,
        maga_base: Math.max(30, state.approvalByGroup.maga_base - 5),
        independents: Math.max(10, state.approvalByGroup.independents - 15),
        senate_republicans: Math.max(10, state.approvalByGroup.senate_republicans - 20),
        republicans: Math.max(20, state.approvalByGroup.republicans - 10),
      },
      advisors: state.advisors.map(a =>
        a.id === 'cos' ? { ...a, loyalty: 'plotting' as const, notes: [...a.notes, 'Has retained personal counsel. Cooperating with no one.'] } :
        a.id === 'strat' ? { ...a, notes: [...a.notes, 'Pushing to discredit Delacroix. Increasingly reckless.'] } :
        a
      ),
    },
  }),

  // ── lev_a_2: Secured tax vote and destroyed the list ───────────────
  'lev_a_2': (state) => ({
    narrative: `The tax bill officially passes 51-49 at exactly 2:17 AM on a Thursday morning, slipping through the legislative blockade by the skin of its teeth. You watch the C-SPAN feed from the solitude of the residence with a heavy tumbler of Kentucky bourbon in hand, feeling the dark, hollow satisfaction of a brutal transaction successfully completed. Caldwell votes 'yes,' his face appearing on screen like a man grimly attending his own funeral—eyes vacant, jaw set tightly, knowing his career has been irreparably compromised. But the victory is secured. The list is gone. You burned it yourself in the Oval Office fireplace while the Chief of Staff watched in stony silence, the orange flames consuming the final vestiges of the evidence. The ashes are cold now. The leverage is spent, fully converted into political capital.

For seventy-two hours, the White House breathes a sigh of relief. It feels, against all odds, like you got away with it. You reshaped the tax code, and the bodies remained buried.

Then the phone calls start.

Caldwell, it turns out, has been drinking heavily. Not socially, not celebratory—medicinally. Desperately. His wife finds him at 3 AM in his Senate office, completely incoherent, clutching a glass, weeping uncontrollably about "the darkness" and "what the President knows." Terrified, she packs his things and takes him home. Distraught and seeking counsel, she confides in her sister. Her sister, shaken by the gravity of the secret, tells her closest confidant at her weekly book club. 

Someone in that book club is married to a veteran investigative stringer for the Washington Post.

The reporter doesn't hesitate. He calls the White House press office at 8:47 AM on a quiet Monday morning. He bypasses the usual pleasantries and asks a question so terrifyingly specific it makes the Press Secretary’s blood freeze in her veins: "Can you confirm or deny that the President of the United States utilized classified materials from the Epstein investigation to directly coerce Senator Caldwell’s deciding vote on the tax reconciliation bill?"`,
    speakerLines: [
      { character: 'Chief of Staff', line: `The Post has the story, sir. This isn't a rumor or a blind item—they have Caldwell's wife on background, corroborated by two staffers. They are running it tomorrow, above the fold, front page. We have precisely fourteen hours to build a containment strategy.` },
      { character: 'Vice President', line: `If this story runs exactly as described, we are looking at a formal Senate Ethics Committee inquiry at minimum, by noon tomorrow. Caldwell will be subpoenaed under oath. He is a broken man; he will absolutely flip and testify against you.` },
      { character: 'Senior Strategist', line: `Caldwell is a raging drunk and his wife is a panicked gossip. We need to completely destroy his credibility before the Post prints a single word. Leak his financials. Leak his travel records. Make him the radioactive story, not us.` },
      { character: 'Attorney General', line: `Destroying Caldwell's reputation now looks like consciousness of guilt. If you retaliate against a sitting Senator to cover up an alleged extortion scheme, you hand the DOJ a textbook obstruction charge on a silver platter.` },
      { character: 'Senate Majority Leader', line: `My caucus is panicking, Mr. President. I need to know, man to man: did you threaten Caldwell? Because if you did, I cannot whip the votes to save you from a censure resolution.` }
    ],
    ticker: [
      { id: 'la2_1', source: 'NYT', headline: 'Historic tax reform bill passes Senate by narrowest margin in decades following intense late-night maneuvering', urgency: 'high', requiresResponse: false },
      { id: 'la2_2', source: 'AP', headline: 'BREAKING: Washington Post reportedly investigating allegations of illicit White House pressure tactics on key deciding vote', urgency: 'breaking', requiresResponse: true },
      { id: 'la2_3', source: 'CNN', headline: 'Senator Caldwell abruptly cancels all public appearances and committee hearings, citing "severe health concerns"', urgency: 'high', requiresResponse: false },
      { id: 'la2_4', source: 'Fox News', headline: 'Historic legislative victory: President delivers on signature economic promise despite deep state resistance', urgency: 'high', requiresResponse: false },
      { id: 'la2_5', source: 'Truth Social', headline: 'BIGGEST TAX CUT IN HISTORY! PROMISES MADE, PROMISES KEPT! THE HATERS ARE WORKING OVERTIME TO SMEAR US!', urgency: 'medium', requiresResponse: false },
      { id: 'la2_6', source: 'Reuters', headline: 'Markets open higher following tax bill passage, though political uncertainty caps gains', urgency: 'medium', requiresResponse: false }
    ],
    choices: [
      { id: 'lev_a_2_smear', label: 'Discredit Caldwell — leak opposition research to friendly outlets', risk: 'high', hint: `Highly effective but ruthlessly vicious. If the smear campaign is traced back to the West Wing, it definitively proves the coercion pattern.` },
      { id: 'lev_a_2_settle', label: 'Reach out to Caldwell privately — offer a committee chairmanship for silence', risk: 'medium', hint: `Another dark transaction. Another dangerous secret. Another person who owns a piece of your presidency and can bring you down at any moment.` },
      { id: 'lev_a_2_confess', label: 'Get in front of the story — issue a statement acknowledging "hardball politics"', risk: 'nuclear', hint: `Admitting to coercion, even couched in euphemistic political terms, could immediately trigger a DOJ referral and articles of impeachment.` },
    ],
    stateUpdates: {
      turn: 3,
      date: 'February 3, 2025',
      approvalRating: state.approvalRating - 3,
      legalExposure: Math.min(100, state.legalExposure + 14),
      crisisLevel: 'critical' as const,
      currentSceneTitle: 'The Seep',
      currentBriefing: 'The landmark tax bill passed. The physical list is ash. But the toxic secret is leaking through the most uncontrollable of human channels — a deeply broken man and his frightened wife.',
      approvalByGroup: {
        ...state.approvalByGroup,
        maga_base: state.approvalByGroup.maga_base + 2,
        independents: Math.max(10, state.approvalByGroup.independents - 6),
        senate_republicans: Math.max(15, state.approvalByGroup.senate_republicans - 8),
        republicans: state.approvalByGroup.republicans - 3,
      },
      advisors: state.advisors.map(a =>
        a.id === 'vp' ? { ...a, loyalty: 'wavering' as const, notes: [...a.notes, 'Privately appalled. Consulting with party elders.'] } :
        a
      ),
    },
  }),

  // ── lev_a_3: Offered pardon to Caldwell ────────────────────────────
  'lev_a_3': (state) => ({
    narrative: `The word "pardon" left your mouth at exactly 11:42 PM Eastern. You thought it was a masterstroke—an elegant, untraceable solution to secure absolute loyalty. You were wrong. 

By 6:00 AM, Caldwell’s personal attorney—a razor-sharp former federal prosecutor named Margaret Chen who built her formidable career on destroying white-collar criminals—has already drafted and filed a formal, blistering complaint with the Department of Justice Inspector General. The complaint is two pages, single-spaced, typed with chilling precision. It uses the phrase "felony obstruction of justice" four times. It cites "blatant abuse of presidential power" three times. 

Chen is meticulous, a woman who leaves nothing to chance. Anticipating the exact nature of the call, she had instructed Caldwell to record the conversation on his end. This is perfectly legal in the District of Columbia, which operates strictly as a one-party-consent jurisdiction. The unedited, high-fidelity recording of the President of the United States explicitly dangling a pardon in exchange for silence is now safely secured in the encrypted servers of the IG, who has immediately, breathlessly referred it to the Deputy Attorney General. 

Your own Attorney General, sensing the impending catastrophe, recused himself weeks ago, leaving you entirely exposed. The Deputy AG handling the referral is a hardened, cynical career prosecutor who owes you nothing, fears you less, and has spent thirty years waiting for a career-defining case just like this. 

The White House counsel arrives at the Oval Office at 7:00 AM looking as though she has not slept in a decade. She walks in, bypassing the usual deference, and drops a yellow legal pad onto the Resolute Desk. It features three columns scrawled in sharpie: "Defensible," "Problematic," and "Criminal." The pardon offer is heavily, aggressively circled twice in the third column. The constitutional clock is ticking.`,
    speakerLines: [
      { character: 'Chief of Staff', line: `The IG possesses the raw audio. The Deputy AG has been fully briefed and is convening a grand jury. Our counsel states unequivocally that the pardon offer, explicitly tied to maintaining silence about the files, meets every single element of 18 U.S.C. § 1512 — witness tampering. We are utterly exposed.` },
      { character: 'Attorney General', line: `I recused myself from these matters for exactly this reason. I am speaking to you now informally, solely as a man who respects the office: you need to retain elite criminal defense counsel. Not the White House counsel. You need a shark who fights federal indictments.` },
      { character: 'Senior Strategist', line: `The IG is a partisan holdover. Chen is a massive donor to the opposition. This entire apparatus is a coordinated political hit disguised as impartial law enforcement. We must burn their credibility to the ground, publicly and without mercy.` },
      { character: 'Vice President', line: `Mr. President, a recorded instance of witness tampering from the Oval Office is the textbook definition of high crimes and misdemeanors. The Cabinet is already exchanging frantic messages. You must understand the peril we are in.` },
      { character: 'NYT Reporter', line: `Sources indicate the Inspector General is reviewing audio of a conversation between you and Senator Caldwell regarding executive clemency. Do you have any comment on allegations of witness tampering?` }
    ],
    ticker: [
      { id: 'la3_1', source: 'AP', headline: 'BREAKING: DOJ Inspector General receives formal, highly classified criminal complaint regarding alleged White House misconduct', urgency: 'breaking', requiresResponse: true },
      { id: 'la3_2', source: 'NYT', headline: 'Sources: Explosive complaint involves verified audio recording of President attempting to influence sitting senator', urgency: 'breaking', requiresResponse: true },
      { id: 'la3_3', source: 'CNN', headline: 'Legal analysis: Presidential pardon offers explicitly tied to silence could constitute felony witness tampering', urgency: 'high', requiresResponse: false },
      { id: 'la3_4', source: 'Fox News', headline: 'Deep state targets President in unprecedented witch hunt: IG complaint seen as deeply partisan, politically motivated smear', urgency: 'high', requiresResponse: false },
      { id: 'la3_5', source: 'Reuters', headline: 'US Dollar slides sharply against global currencies as severe political crisis rapidly escalates in Washington', urgency: 'medium', requiresResponse: false },
      { id: 'la3_6', source: 'Truth Social', headline: 'ILLEGAL WIRETAPS! THEY ARE SPYING ON MY CALLS! BIGGEST SCANDAL IN HISTORY!', urgency: 'medium', requiresResponse: false }
    ],
    choices: [
      { id: 'lev_a_3_fire_ig', label: 'Fire the Inspector General and claim executive privilege over the recording', risk: 'nuclear', hint: `A devastating cascade of firings. The historical Nixon comparisons will be immediate, permanent, and likely fatal to your presidency.` },
      { id: 'lev_a_3_defense', label: 'Retain a criminal defense attorney and invoke Fifth Amendment rights', risk: 'high', hint: `A sitting President of the United States taking the Fifth Amendment. The political optics are unimaginably devastating, but it may be the only way to avoid prison.` },
      { id: 'lev_a_3_resign', label: 'Begin quiet negotiations for a resignation in exchange for immunity', risk: 'medium', hint: `The Ford-Nixon precedent. It is a humiliating, agonizing defeat, but you walk away a free citizen rather than a convicted felon.` },
    ],
    stateUpdates: {
      turn: 3,
      date: 'February 2, 2025',
      approvalRating: Math.max(15, state.approvalRating - 12),
      legalExposure: Math.min(100, state.legalExposure + 28),
      crisisLevel: 'constitutional' as const,
      currentSceneTitle: 'Section 1512',
      currentBriefing: 'A formal criminal complaint has been filed against you with the DOJ Inspector General. The recording exists. The law is brutally clear. The walls are closing in rapidly.',
      approvalByGroup: {
        ...state.approvalByGroup,
        maga_base: Math.max(25, state.approvalByGroup.maga_base - 8),
        independents: Math.max(5, state.approvalByGroup.independents - 20),
        senate_republicans: Math.max(10, state.approvalByGroup.senate_republicans - 18),
        republicans: Math.max(15, state.approvalByGroup.republicans - 12),
      },
      advisors: state.advisors.map(a =>
        a.id === 'cos' ? { ...a, loyalty: 'resigned' as const, notes: [...a.notes, 'Tendered resignation. Cooperating with IG.'] } :
        a.id === 'vp' ? { ...a, loyalty: 'plotting' as const, notes: [...a.notes, 'Quietly meeting with Cabinet members about 25th Amendment.'] } :
        a
      ),
    },
  }),

  // ═════════════════════════════════════════════════════════════════════
  // FROM c3_b — Blackmailed Foreign Leader (AG resigned)
  // ═════════════════════════════════════════════════════════════════════

  // ── lev_b_1: Accepted AG resignation, appointed loyalist ───────────
  'lev_b_1': (state) => ({
    narrative: `The nominee is Gerald Fisk—a notoriously combative former state attorney general from Alabama who built his career on the explicit, deeply controversial argument that executive power is "bounded only by the Constitution and the sheer courage of the man who wields it." The Senate Judiciary Committee hearing begins at precisely 10:00 AM, and by 10:47 AM it has spectacularly devolved into the most bitterly hostile, brutally partisan confirmation proceeding since the Bork nomination. Senator after senator, smelling the desperation of an administration in crisis, presses Fisk relentlessly on a single, inescapable question: will he be truly independent of the Oval Office? Fisk, sweating under the intense committee lights, offers tortuous, lawyerly non-answers that satisfy absolutely no one and only deepen the growing suspicion.

Meanwhile, three thousand miles across the Atlantic, the geopolitical shockwaves are making landfall. The British Prime Minister unexpectedly steps up to a podium on the historic steps of 10 Downing Street. She does not utter your name. She does not need to. Her tone is chillingly measured as she speaks of "grave, unprecedented concerns about the conduct of American diplomacy" and officially announces an immediate, "comprehensive review of all UK-US intelligence sharing agreements." The Five Eyes alliance—the absolute bedrock of Western signals intelligence since the dark days of World War II—is visibly, horrifyingly fracturing in real time on global television. The CNN chyron at the bottom of the Situation Room screens reads in bright red: SPECIAL RELATIONSHIP IN UNPRECEDENTED CRISIS. 

As you watch the broadcast, the secure phone on the desk begins to ring. It is the Australian Prime Minister, bypassing his ambassador, calling directly. And you know, with absolute certainty, that he is not calling to make polite conversation.`,
    speakerLines: [
      { character: 'Chief of Staff', line: `Fisk is getting absolutely eviscerated in committee. Schumer just went on camera calling it a "live constitutional stress test." We will not have the votes for confirmation unless we miraculously flip Collins and Murkowski, and right now, their chiefs of staff are actively avoiding our calls.` },
      { character: 'Senior Strategist', line: `Forget the Judiciary hearing! The British PM just publicly torpedoed our global standing on live television. We need to instantly aggressively frame this as out-of-touch European arrogance—they are panicking because we are finally disrupting their cozy, archaic globalist order.` },
      { character: 'Vice President', line: `Sir, the Australian PM is bluntly asking whether the entire intelligence-sharing framework is stable. If we lose Australian cooperation, we completely lose the Pacific intelligence architecture. This crisis is metastasizing far beyond a single AG confirmation battle.` },
      { character: 'Secretary of State', line: `Mr. President, the French and German ambassadors have requested immediate, urgent meetings. Our allies believe we are acting erratically and maliciously. The diplomatic fallout will be catastrophic.` },
      { character: 'Senate Majority Leader', line: `I cannot defend Fisk after that disastrous morning session. If you don't pull his nomination by sunset, I will be forced to publicly ask him to step aside to save the party further humiliation.` }
    ],
    ticker: [
      { id: 'lb1_1', source: 'Reuters', headline: 'BREAKING: UK PM abruptly announces comprehensive review of intelligence-sharing with US, citing severe "diplomatic concerns"', urgency: 'breaking', requiresResponse: true },
      { id: 'lb1_2', source: 'AP', headline: 'AG nominee Fisk faces intensely hostile, blistering questioning in explosive Senate Judiciary Committee hearing', urgency: 'high', requiresResponse: false },
      { id: 'lb1_3', source: 'CNN', headline: 'Historic Five Eyes alliance under severe strain as UK drastically signals distance from Washington policies', urgency: 'high', requiresResponse: true },
      { id: 'lb1_4', source: 'NYT', headline: 'Australian PM requests emergency secure call with White House amid growing fears over alliance stability', urgency: 'high', requiresResponse: true },
      { id: 'lb1_5', source: 'Fox News', headline: 'European globalist elites panic as bold President ruthlessly reshapes archaic American foreign policy', urgency: 'medium', requiresResponse: false },
      { id: 'lb1_6', source: 'Truth Social', headline: 'EUROPE NEEDS US MORE THAN WE NEED THEM! TIME TO PUT AMERICA FIRST! NO MORE WEAK DEALS!', urgency: 'medium', requiresResponse: false }
    ],
    choices: [
      { id: 'lev_b_1_force', label: 'Push Fisk through with a recess appointment — bypass the Senate entirely', risk: 'high', hint: `Legally permissible but aggressively provocative. The Senate will perceive it as a brazen declaration of war against their constitutional authority.` },
      { id: 'lev_b_1_ally', label: 'Call the Australian PM — reassure allies and contain the Five Eyes damage', risk: 'medium', hint: `Requires diplomatic humility. It necessarily means tacitly admitting to international partners that the British Prime Minister has a legitimate cause for concern.` },
      { id: 'lev_b_1_double', label: 'Threaten to release more files implicating European leaders unless the UK backs down', risk: 'nuclear', hint: `An escalation wildly beyond any modern geopolitical precedent. You would be actively blackmailing an entire military and intelligence alliance.` },
    ],
    stateUpdates: {
      turn: 3,
      date: 'February 4, 2025',
      approvalRating: Math.max(20, state.approvalRating - 6),
      legalExposure: Math.min(100, state.legalExposure + 10),
      crisisLevel: 'critical' as const,
      currentSceneTitle: 'Confirmation and Fracture',
      currentBriefing: 'The AG confirmation is embattled. The Five Eyes alliance is cracking. You are fighting a brutal two-front war — domestic and international — with rapidly diminishing ammunition.',
      approvalByGroup: {
        ...state.approvalByGroup,
        maga_base: state.approvalByGroup.maga_base + 3,
        independents: Math.max(10, state.approvalByGroup.independents - 10),
        senate_republicans: Math.max(15, state.approvalByGroup.senate_republicans - 12),
        republicans: Math.max(20, state.approvalByGroup.republicans - 5),
      },
      foreignRelations: state.foreignRelations.map(r =>
        r.country === 'United Kingdom' ? { ...r, relationship: 'hostile' as const, activeIssues: [...r.activeIssues, 'Intelligence-sharing review', 'Diplomatic conduct complaint'] } :
        r.country === 'Australia' ? { ...r, relationship: 'strained' as const, activeIssues: [...r.activeIssues, 'Five Eyes stability concerns'] } :
        r
      ),
    },
  }),

  // ── lev_b_2: Refused AG resignation, keeping hostile AG ────────────
  'lev_b_2': (state) => ({
    narrative: `The Attorney General stays. He explicitly does not want to stay. You can see the agonizing tension in his posture, the way his knuckles turn white as he grips the handle of his briefcase—too tight, like a desperate man gripping a frail life raft in a violent storm. But you made the argument, and it was, in its dark, ruthless way, undeniably persuasive: "You leave now, and the story the press will write is that you resigned over something deeply criminal. You stay, and we both survive." 

So he remains, but the dynamic has fundamentally shifted. He sits in vital cabinet meetings now with a thick, leather-bound notebook that he writes in constantly. No one knows exactly what he is writing, but the implications hang over the room like a guillotine. 

The Deputy AG, sensing the administration's weakness, has begun scheduling highly irregular meetings without the AG present—small, discreet gatherings in a windowless conference room on the fourth floor of the DOJ building. Your intelligence contacts within Justice tell you the attendees frequently include two veteran, deeply feared career prosecutors from the fiercely independent Public Integrity Section. 

Worse, the White House counsel nervously discovers that the AG’s chief of staff has been in frequent, undocumented contact with the Senate Intelligence Committee’s minority counsel. Every single conversation in the West Wing is now conducted with the suffocating, paranoid awareness that it may be documented, secretly recorded, or swiftly relayed to someone methodically building a sprawling criminal case against the presidency. 

The Chief of Staff has quietly mandated the use of encrypted Signal messages for all internal administration communications. The bitter irony—that the President's inner circle is operating like an organized crime syndicate to hide from their own Justice Department—is not lost on anyone.`,
    speakerLines: [
      { character: 'Chief of Staff', line: `The AG is methodically documenting everything. His chief of staff is openly fraternizing with the Senate Intel minority. We are harboring a hostile spy in the cabinet and everyone knows it. This situation is completely untenable.` },
      { character: 'Senior Strategist', line: `We use his meticulous nature against him. If he is documenting, we rigidly control what he sees. Feed him sanitized, clean meetings. The real decisions happen in the residence, strictly off the books, phones locked away in faraday bags.` },
      { character: 'Vice President', line: `Mr. President, I have proudly served in government for over thirty years and I have never, ever seen anything like this madness. We are running a shadow administration just to evade our own Attorney General. This cannot hold.` },
      { character: 'Attorney General', line: `I am taking notes, Mr. President, to ensure the historical record of this administration accurately reflects the decisions made within this room. It is a matter of profound constitutional duty.` },
      { character: 'NYT Reporter', line: `Can you comment on reports that senior White House staff have been instructed to use encrypted messaging apps to avoid Department of Justice scrutiny?` }
    ],
    ticker: [
      { id: 'lb2_1', source: 'NYT', headline: 'Multiple sources describe intensely paranoid "cold war" atmosphere between White House and Justice Department', urgency: 'high', requiresResponse: false },
      { id: 'lb2_2', source: 'AP', headline: 'DOJ Public Integrity Section reportedly holding highly unusual series of closed-door meetings regarding executive branch', urgency: 'high', requiresResponse: true },
      { id: 'lb2_3', source: 'CNN', headline: 'Legal Analysis: Can a sitting president effectively function with a deeply hostile Attorney General investigating him?', urgency: 'medium', requiresResponse: false },
      { id: 'lb2_4', source: 'Fox News', headline: 'Deep state resistance exposed: Rogue AG accused of actively undermining the presidential agenda from within', urgency: 'high', requiresResponse: false },
      { id: 'lb2_5', source: 'Reuters', headline: 'NATO Secretary General issues pointed call for "unity and institutional trust" among member states amid US turmoil', urgency: 'medium', requiresResponse: false },
      { id: 'lb2_6', source: 'Truth Social', headline: 'LEAKERS AND SPIES EVERYWHERE! THEY HATE OUR AMERICA FIRST AGENDA!', urgency: 'medium', requiresResponse: false }
    ],
    choices: [
      { id: 'lev_b_2_shadow', label: 'Move all sensitive operations to the residence — run a parallel government', risk: 'high', hint: `Effective in the very short-term, but functionally impossible to sustain. Staff will inevitably leak, and the cover-up becomes the primary story.` },
      { id: 'lev_b_2_confront', label: 'Confront the AG directly — demand his notebook and his loyalty or his badge', risk: 'nuclear', hint: `If he is wearing a wire—and given the circumstances, he very well may be—you are handing federal prosecutors a signed confession.` },
      { id: 'lev_b_2_deal', label: 'Offer the AG a Supreme Court nomination in exchange for his silence and cooperation', risk: 'medium', hint: `The ultimate golden parachute. But you are corruptly elevating a man who deeply hates you to the highest court for life.` },
    ],
    stateUpdates: {
      turn: 3,
      date: 'February 3, 2025',
      approvalRating: Math.max(20, state.approvalRating - 4),
      legalExposure: Math.min(100, state.legalExposure + 16),
      crisisLevel: 'critical' as const,
      currentSceneTitle: 'The Mole in the Cabinet',
      currentBriefing: 'Your Attorney General is a hostile, documenting witness firmly entrenched inside your own administration. Every meeting is a potential exhibit. The West Wing has become a suffocating hall of mirrors.',
      approvalByGroup: {
        ...state.approvalByGroup,
        maga_base: state.approvalByGroup.maga_base - 2,
        independents: Math.max(10, state.approvalByGroup.independents - 8),
        senate_republicans: Math.max(15, state.approvalByGroup.senate_republicans - 6),
        republicans: Math.max(20, state.approvalByGroup.republicans - 4),
      },
      advisors: state.advisors.map(a =>
        a.id === 'ag' ? { ...a, loyalty: 'plotting' as const, notes: [...a.notes, 'Documenting all meetings. Chief of staff liaising with Senate Intel.'] } :
        a.id === 'cos' ? { ...a, notes: [...a.notes, 'Moved to Signal. Paranoid but functional.'] } :
        a
      ),
    },
  }),

  // ── lev_b_3: Made the call to British PM anyway ────────────────────
  'lev_b_3': (state) => ({
    narrative: `The incredibly tense phone call lasts exactly eleven agonizing minutes. The British Prime Minister listens without a single interruption as you coldly lay out what you know about the compromising files, what specific geopolitical concessions you want, and precisely what devastating public ruin will happen to her inner circle if she does not fully comply. 

When you finally finish your pitch, there is a silence so long, so thick, that you actually pull the receiver away from your ear to check if the transatlantic line has dropped. Then, she speaks. Her voice is the temperature of the icy North Sea. 

"Mr. President, I have recorded this entire conversation in strict accordance with UK national security law. I will be immediately sharing this recording with our National Security Council, and selectively with our most trusted partners. And I want you to know something personally: you have just unilaterally ended a sacred relationship that has endured, through blood and war, since 1941. I hope whatever minor political advantage you think you are gaining today is worth the empire you have just lost." 

The line goes dead. 

Within hours, the catastrophic consequences begin to cascade. GCHQ—the elite British signals intelligence agency that has been America’s silent, indispensable partner in every major war, every counterterrorism operation, and every global surveillance program since the codebreakers at Bletchley Park—abruptly begins severing American access to critical shared intelligence databases. 

The Canadian Prime Minister pointedly calls Downing Street, not Washington, for coordination. The German BND urgently requests an unprecedented emergency meeting of all European intelligence chiefs, explicitly excluding the CIA. You have thoughtlessly punched a massive, irreparable hole in the hull of the Western alliance, and the cold water is violently rushing in.`,
    speakerLines: [
      { character: 'Chief of Staff', line: `Sir, GCHQ has completely restricted our access to PRISM-adjacent databases. The NSA is reporting terrifying blind spots in three highly volatile theaters. The CIA Director wants an emergency meeting—she says we have utterly lost coverage in areas where hostile actors are actively trying to kill Americans.` },
      { character: 'Senior Strategist', line: `The Brits are bluffing and they will come crawling back. They desperately need our defense umbrella, our massive consumer markets, our absolute veto on the Security Council. Give it six weeks of economic pressure and they will be begging for a reset.` },
      { character: 'Vice President', line: `Sir, the NATO Secretary General has just formally requested an Article 4 consultation. Our closest, oldest allies are formally questioning whether the alliance is even functioning anymore. I do not think you appreciate how incredibly serious this is.` },
      { character: 'Secretary of State', line: `My counterparts in Paris and Berlin are refusing to take my calls. They view us not as the leader of the free world, but as a hostile, erratic rogue state holding a gun to their heads.` },
      { character: 'NYT Reporter', line: `Is it true that British intelligence has suspended sharing terror-threat assessments with the CIA due to diplomatic fallout from a phone call you made to the Prime Minister?` }
    ],
    ticker: [
      { id: 'lb3_1', source: 'Reuters', headline: 'BREAKING: GCHQ abruptly restricts vital intelligence sharing with US counterparts, highly placed sources say', urgency: 'breaking', requiresResponse: true },
      { id: 'lb3_2', source: 'AP', headline: 'NATO allies invoke rarely-used Article 4 consultation amid unprecedented US-UK diplomatic crisis', urgency: 'breaking', requiresResponse: true },
      { id: 'lb3_3', source: 'NYT', headline: 'European intelligence chiefs hold extraordinary emergency meeting to discuss deeply alarming US reliability', urgency: 'high', requiresResponse: false },
      { id: 'lb3_4', source: 'CNN', headline: 'Historic Five Eyes alliance "effectively suspended," stunned former intelligence officials say', urgency: 'high', requiresResponse: false },
      { id: 'lb3_5', source: 'Fox News', headline: 'President boldly stands firm against manipulative European establishment pressure', urgency: 'medium', requiresResponse: false },
      { id: 'lb3_6', source: 'Truth Social', headline: 'BRITAIN TRIES TO LECTURE US WHILE THEY RELY ON OUR MILITARY! TIME TO PAY UP OR SHUT UP!', urgency: 'medium', requiresResponse: false }
    ],
    choices: [
      { id: 'lev_b_3_escalate', label: 'Release the files on the British figure publicly — make good on the threat', risk: 'nuclear', hint: `Total, unmitigated war with your closest, oldest ally. The American intelligence community will fiercely, openly revolt against you.` },
      { id: 'lev_b_3_retreat', label: 'Send the Secretary of State to London with a private apology and a new deal', risk: 'medium', hint: `Desperate damage control. But the PM has the recording, and she has absolutely no strategic or personal reason to forgive you.` },
      { id: 'lev_b_3_pivot', label: 'Pivot to bilateral deals with non-Five Eyes nations — build a new coalition', risk: 'high', hint: `Attempt to wildly replace old democratic allies with new, transactional ones. India, Japan, Saudi Arabia. A frighteningly different world order.` },
    ],
    stateUpdates: {
      turn: 3,
      date: 'February 2, 2025',
      approvalRating: Math.max(20, state.approvalRating - 7),
      legalExposure: Math.min(100, state.legalExposure + 15),
      crisisLevel: 'constitutional' as const,
      currentSceneTitle: 'The Severing',
      currentBriefing: 'The British PM successfully recorded the extortive call. GCHQ has gone completely dark. NATO is openly questioning the alliance. You have violently isolated the most powerful nation on earth from its oldest friends.',
      approvalByGroup: {
        ...state.approvalByGroup,
        maga_base: state.approvalByGroup.maga_base + 4,
        independents: Math.max(8, state.approvalByGroup.independents - 14),
        senate_republicans: Math.max(12, state.approvalByGroup.senate_republicans - 15),
        republicans: Math.max(18, state.approvalByGroup.republicans - 8),
      },
      foreignRelations: state.foreignRelations.map(r =>
        r.country === 'United Kingdom' ? { ...r, relationship: 'hostile' as const, activeIssues: [...r.activeIssues, 'Intelligence sharing suspended', 'PM recorded blackmail call'] } :
        r.country === 'Canada' ? { ...r, relationship: 'strained' as const, activeIssues: [...r.activeIssues, 'Siding with UK in diplomatic crisis'] } :
        r
      ),
    },
  }),

  // ═════════════════════════════════════════════════════════════════════
  // FROM c3_c — Shred the List / Redemption Path
  // ═════════════════════════════════════════════════════════════════════

  // ── lev_c_1: Released files with presidential letter ────────────────
  'lev_c_1': (state) => ({
    narrative: `The letter is exactly 847 words long. You wrote it yourself, in sprawling longhand, on heavy, embossed presidential stationery, late into the night while the Chief of Staff paced anxiously behind you and the Attorney General carefully read each paragraph over your shoulder. It is, by any historical measure, the most remarkable, raw presidential communication since Lincoln’s second inaugural address. 

You call explicitly, passionately for systemic accountability. You name no names yourself—the attached files do that with brutal efficiency—but you acknowledge the immense gravity of what the documents reveal, and you fully accept the responsibility of the Executive Branch to ensure justice is finally served, no matter how powerful the perpetrators. 

The letter runs on the front page of every major newspaper in the Western world. The New York Times, typically your harshest critic, prints the letter in full and calls it "a profound, rare moment of searing moral clarity from the Oval Office." The Washington Post editorial board writes that "whatever political storms come next, this letter represents the absolute best of what the American presidency can be." 

But inside the West Wing, the reaction is sharply, violently different. 

The Senior Strategist reads the letter once, sets it down on the Resolute Desk, and walks out of the Oval Office without uttering a single word. He clears out his office within the hour. Three deeply entrenched allies on the Hill—men who knew their own names were buried in those files and completely trusted you to protect them—issue a furious joint statement calling the release "an unprecedented betrayal of personal trust and institutional norms." 

Senator Davies of Texas, a man who personally bundled over two million dollars for your presidential campaign, goes on live television, stares directly into the camera, and calls you a Judas. The political cost of your morality is going to be astronomical.`,
    speakerLines: [
      { character: 'Attorney General', line: `The letter is being received exactly as we had desperately hoped by the broader public. The major editorial boards are overwhelmingly positive. But we have decisively lost Senator Davies, and he is taking six crucial votes with him. The legislative agenda is completely dead for the quarter.` },
      { character: 'Chief of Staff', line: `Davies just went on Fox News and literally called you Judas. His entire caucus is circling the wagons. We won the battle of the editorial pages but we just lost the Senate cloakroom. I need to know which one matters more to you right now.` },
      { character: 'Senior Strategist', line: `I have absolutely nothing to say that you want to hear. You selfishly chose the high road. The high road does not pass vital legislation. The high road does not win brutal midterm elections. I am actively considering my options.` },
      { character: 'Vice President', line: `Mr. President, doing the right thing rarely feels like a victory in this town. You have fortified your legacy, but you have shattered your coalition. We need to find a way to govern with what's left.` },
      { character: 'NYT Reporter', line: `Mr. President, how do you respond to members of your own party who say your release of the files was a vindictive, calculated betrayal of your political allies?` }
    ],
    ticker: [
      { id: 'lc1_1', source: 'NYT', headline: 'Presidential letter accompanying Epstein files hailed globally as "historic, unprecedented act of executive transparency"', urgency: 'high', requiresResponse: false },
      { id: 'lc1_2', source: 'AP', headline: 'Furious Senator Davies calls President "Judas" on live television, actively rallying opposition bloc against White House', urgency: 'high', requiresResponse: true },
      { id: 'lc1_3', source: 'Fox News', headline: 'Former allies furious: President accused of callously betraying inner circle with highly controversial file release', urgency: 'high', requiresResponse: false },
      { id: 'lc1_4', source: 'CNN', headline: 'Flash Poll: 62% of Americans strongly approve of presidential transparency on Epstein files despite party revolt', urgency: 'medium', requiresResponse: false },
      { id: 'lc1_5', source: 'Reuters', headline: 'European leaders broadly praise US transparency initiative, face mounting pressure for similar domestic disclosures', urgency: 'medium', requiresResponse: false },
      { id: 'lc1_6', source: 'Truth Social', headline: 'THE PRESIDENT SOLD US OUT TO APPEASE THE FAKE NEWS MEDIA! TOTAL BETRAYAL!', urgency: 'medium', requiresResponse: false }
    ],
    choices: [
      { id: 'lev_c_1_hold', label: 'Hold the moral high ground — let Davies rage and wait for public opinion to crush him', risk: 'low', hint: `Patient, principled, and clean. But severe legislative paralysis could last for many months while you wait for the fever to break.` },
      { id: 'lev_c_1_purge', label: 'Strip Davies of his committee assignments — make an example', risk: 'high', hint: `Punishing political dissent right after eloquently calling for systemic accountability. The blatant hypocrisy will be fiercely noted.` },
      { id: 'lev_c_1_bridge', label: 'Invite Davies to the White House for a private conversation — rebuild the bridge', risk: 'nuclear', hint: `If Davies secretly records the meeting and you offer any concessions, you are immediately dragged right back into the swamp of leverage.` },
    ],
    stateUpdates: {
      turn: 3,
      date: 'February 1, 2025',
      approvalRating: state.approvalRating + 5,
      legalExposure: Math.max(0, state.legalExposure - 8),
      crisisLevel: 'elevated' as const,
      currentSceneTitle: 'The Letter',
      currentBriefing: 'The public is overwhelmingly with you. The press is with you. Your own party is fiercely turning against you. Principle and raw power are pulling in violently opposite directions.',
      approvalByGroup: {
        ...state.approvalByGroup,
        maga_base: state.approvalByGroup.maga_base - 6,
        independents: Math.min(90, state.approvalByGroup.independents + 12),
        senate_republicans: Math.max(20, state.approvalByGroup.senate_republicans - 10),
        republicans: state.approvalByGroup.republicans - 3,
      },
      advisors: state.advisors.map(a =>
        a.id === 'strat' ? { ...a, loyalty: 'resigned' as const, influence: 0, notes: [...a.notes, 'Walked out. Considering resignation. Briefing against the administration to allies on the Hill.'] } :
        a.id === 'ag' ? { ...a, loyalty: 'loyal' as const, influence: Math.min(100, a.influence + 10), notes: [...a.notes, 'Fully on board. Energized by the moral clarity.'] } :
        a
      ),
    },
  }),

  // ── lev_c_2: Paired release with bipartisan reform commission ──────
  'lev_c_2': (state) => ({
    narrative: `The rollout announcement is choreographed with the surgical precision of a White House that deeply understands optics. At exactly 10:00 AM, the unredacted files go live on a newly minted, highly secure government website. At 10:15 AM, you step out into the crisp air of the Rose Garden, flanked evenly by a highly respected former Republican senator and a fiercely independent former Democratic governor—the newly appointed co-chairs of the Presidential Commission on Institutional Accountability. 

The commission has been granted a ruthless six-month mandate, incredibly broad subpoena power, and a staff of forty elite investigators drawn from both sides of the aisle. It is, politically speaking, an absolute masterstroke. By noon, the dominant story on every major network is not the explosive names hidden in the files—it is the creation of the commission itself. Process has smoothly, effectively swallowed substance. 

The traditionally moderate editorial boards heap praise upon your statesmanship and bipartisanship. The Senate leadership, immensely grateful for the institutional political cover, formally endorses the commission within hours. You have successfully managed the unmanageable.

But by 3:00 PM, a profoundly different, visceral reaction emerges. 

Sarah Kessler, a prominent victims' advocate who barely survived Epstein's trafficking operation at age fifteen, holds a hastily arranged press conference on the cold marble steps of the Lincoln Memorial. She does not yell. She is calm, devastatingly precise, and her pain cuts through the political noise like a scalpel. 

"They are burying our trauma in bureaucratic process," she says, her voice echoing over the National Mall. "They are turning our horrific suffering into another Washington committee. We do not need a bipartisan commission to study crimes that have already been documented. We need federal handcuffs on the wrists of the men who bought us."`,
    speakerLines: [
      { character: 'Chief of Staff', line: `The commission announcement landed perfectly, sir—both caucuses are strongly on board, and the press coverage is safely institutional, not dangerously personal. But the Kessler press conference is going incredibly viral. Twenty million views in three hours. She is a vastly better communicator than anyone in this building.` },
      { character: 'Vice President', line: `Ms. Kessler is not wrong, Mr. President. The commission represents very good governance, but it risks looking like we are coldly managing a political scandal instead of fiercely pursuing justice. I strongly recommend we meet with her.` },
      { character: 'Attorney General', line: `The commission absolutely does not replace my authority for criminal prosecution. I want to be crystal clear with everyone in this room: my office will aggressively pursue indictments regardless of the commission's leisurely timeline. The files are hard evidence, not political props.` },
      { character: 'Senior Strategist', line: `Do not let Kessler in this building. If you meet with her, you validate her criticism of the commission. She will go straight to the microphones on the White House driveway and say you're weak.` },
      { character: 'NYT Reporter', line: `Sir, critics are saying your commission is just another classic Washington stall tactic designed to run out the clock on the Epstein files. Are you trying to protect powerful people?` }
    ],
    ticker: [
      { id: 'lc2_1', source: 'AP', headline: 'President announces powerful bipartisan commission on Epstein files; both parties cautiously supportive of process', urgency: 'high', requiresResponse: false },
      { id: 'lc2_2', source: 'CNN', headline: 'BREAKING: Epstein survivor Sarah Kessler delivers searing, emotional rebuke of White House: "We need handcuffs, not committees"', urgency: 'breaking', requiresResponse: true },
      { id: 'lc2_3', source: 'NYT', headline: 'New Accountability Commission broadly praised by political establishment, sharply criticized by victims’ advocates', urgency: 'high', requiresResponse: false },
      { id: 'lc2_4', source: 'Fox News', headline: 'Another bloated Washington commission: Will real accountability ever arrive for the global elites?', urgency: 'medium', requiresResponse: false },
      { id: 'lc2_5', source: 'Truth Social', headline: 'THE COMMISSION IS JUST THE BEGINNING OF THE STORM! JUSTICE IS FINALLY COMING FOR THE SWAMP!', urgency: 'medium', requiresResponse: false },
      { id: 'lc2_6', source: 'Reuters', headline: 'Bipartisan commission mandate includes unprecedented subpoena power, sparking widespread panic among DC elite', urgency: 'medium', requiresResponse: false }
    ],
    choices: [
      { id: 'lev_c_2_victims', label: 'Invite Sarah Kessler to the White House — put victims at the center', risk: 'medium', hint: `Incredibly powerful symbolism. But she is fearless and may use the presidential platform to aggressively attack the very commission you just created.` },
      { id: 'lev_c_2_process', label: 'Stay the course with the commission — let the process work', risk: 'low', hint: `Safe, measured, institutional, and exactly the kind of sterile Washington response that the American public is increasingly tired of.` },
      { id: 'lev_c_2_indict', label: 'Order the AG to fast-track indictments of the most prominent names — skip the commission', risk: 'nuclear', hint: `Politically explosive. You would be completely undermining your own commission on its very first day, but justice delayed is justice denied.` },
    ],
    stateUpdates: {
      turn: 3,
      date: 'February 1, 2025',
      approvalRating: state.approvalRating + 3,
      legalExposure: Math.max(0, state.legalExposure - 5),
      crisisLevel: 'elevated' as const,
      currentSceneTitle: 'Substance vs. Process',
      currentBriefing: 'The commission is a massive political success. The victims say it is a profound moral failure. Both are technically right. The question is which truth you choose to serve.',
      approvalByGroup: {
        ...state.approvalByGroup,
        maga_base: state.approvalByGroup.maga_base - 2,
        independents: Math.min(85, state.approvalByGroup.independents + 8),
        senate_republicans: state.approvalByGroup.senate_republicans + 5,
        republicans: state.approvalByGroup.republicans + 2,
      },
      advisors: state.advisors.map(a =>
        a.id === 'ag' ? { ...a, loyalty: 'loyal' as const, notes: [...a.notes, 'Insists on parallel prosecution track. Will not subordinate DOJ to commission.'] } :
        a.id === 'vp' ? { ...a, notes: [...a.notes, 'Advocating for meeting with Kessler. Sees it as a defining moment.'] } :
        a
      ),
    },
  }),

  // ── lev_c_3: Pivoted to China tariff crisis ────────────────────────
  'lev_c_3': (state) => ({
    narrative: `The geopolitical pivot is executed with the ruthless, mechanical efficiency of a White House that has mastered the dark art of the news cycle. At exactly 9:00 AM, you unexpectedly announce a sweeping, devastating 25% tariff on all Chinese semiconductor imports, broadly citing urgent national security imperatives. At 9:30 AM, the USTR officially releases a heavily researched, 200-page report detailing egregious Chinese trade practices. At 10:00 AM, you host a highly publicized call with the CEOs of Apple, Nvidia, and Intel to forcefully "discuss supply chain resilience." 

By noon, the release of the Epstein files is relegated to the third story on every major network. The Senior Strategist watches the cable coverage shift in real time with the smug, cold satisfaction of a grandmaster chess player who has successfully sacrificed a pawn to take a bishop. 

The strategy works flawlessly for exactly thirty-one hours. 

Then, on a quiet Wednesday evening, a woman named Elena Vasquez appears on a special broadcast of 60 Minutes. She is forty-three years old, a soft-spoken public schoolteacher from Miami, and she was trafficked to Epstein’s island when she was sixteen. She sits in a plain wooden chair, looking directly into the camera, and in a voice that absolutely does not waver, she explicitly names three incredibly powerful men from the newly released files. 

One is a massive tech billionaire. One is a highly respected former cabinet secretary. One is a sitting federal judge on the Third Circuit. 

The interview is watched live by an astonishing thirty-eight million people. By Thursday morning, the elaborate China tariffs are completely forgotten. The Epstein story is not just back—it is the only story in the world, and it now has a deeply human face, a clear, credible voice, and undeniably explosive targets.`,
    speakerLines: [
      { character: 'Chief of Staff', line: `The Vasquez interview has utterly destroyed our pivot strategy. Thirty-eight million viewers live, and clips have over a hundred million views online. She explicitly named Judge Harmon, who was on our short list for the Supreme Court. The entire federal judiciary is in crisis.` },
      { character: 'Senior Strategist', line: `We need to brutally get in front of this immediately. The judge needs to resign by morning, or we need to push him. If you loudly call for his resignation, you own the narrative again. If you wait even a day, you look like you are protecting a monster.` },
      { character: 'Vice President', line: `Sir, Ms. Vasquez is not a political actor we can maneuver against. She is a deeply credible survivor. If we handle this wrong—if we try to cynically manage her the way we manage a news cycle—the American people will simply never forgive us.` },
      { character: 'Attorney General', line: `I am opening a formal investigation into Judge Harmon before noon today. The DOJ cannot sit on its hands after an on-the-record accusation of that magnitude on national television.` },
      { character: 'NYT Reporter', line: `Mr. President, 60 Minutes just aired credible allegations against a sitting federal judge. Will you demand his immediate resignation, or are you waiting for the DOJ to investigate?` }
    ],
    ticker: [
      { id: 'lc3_1', source: 'AP', headline: 'BREAKING: Epstein survivor boldly names sitting federal judge, former cabinet secretary in devastating televised interview', urgency: 'breaking', requiresResponse: true },
      { id: 'lc3_2', source: 'CNN', headline: 'Massive 38 million watch historic 60 Minutes interview; Vasquez testimony widely called "devastating and credible"', urgency: 'breaking', requiresResponse: false },
      { id: 'lc3_3', source: 'NYT', headline: 'Federal Judge Harmon, explicitly named by Epstein survivor, faces intense bipartisan calls for immediate resignation', urgency: 'high', requiresResponse: true },
      { id: 'lc3_4', source: 'Fox News', headline: 'China tariffs completely overshadowed as explosive Epstein scandal claims new, powerful names', urgency: 'high', requiresResponse: false },
      { id: 'lc3_5', source: 'Reuters', headline: 'Beijing abruptly retaliates with severe tariffs on American agricultural exports amid Washington distraction', urgency: 'high', requiresResponse: false },
      { id: 'lc3_6', source: 'Truth Social', headline: 'THE ELITES ARE PANICKING! THE TRUTH IS FINALLY COMING OUT! NO ONE IS SAFE FROM ACCOUNTABILITY!', urgency: 'medium', requiresResponse: false }
    ],
    choices: [
      { id: 'lev_c_3_judge', label: 'Call for Judge Harmon`s immediate resignation and demand DOJ investigate', risk: 'medium', hint: `Decisive and morally right. But you are now personally and deeply entangled in the judiciary\`s escalating crisis.` },
      { id: 'lev_c_3_meet', label: 'Invite Elena Vasquez to the White House — elevate her voice, not the politics', risk: 'low', hint: `Profoundly humanizes the presidency. But she is a wildcard; she may say things you cannot control while standing in the Rose Garden.` },
      { id: 'lev_c_3_sweep', label: 'Announce a blanket DOJ investigation into every name in the files — scorched earth', risk: 'nuclear', hint: `Hundreds of sprawling federal investigations. The judicial and political establishment will immediately, aggressively unite against you.` },
    ],
    stateUpdates: {
      turn: 3,
      date: 'February 5, 2025',
      approvalRating: state.approvalRating + 1,
      legalExposure: state.legalExposure + 3,
      crisisLevel: 'critical' as const,
      currentSceneTitle: 'The Witness',
      currentBriefing: 'Elena Vasquez has put a powerful, undeniable human face on the files. The China pivot is ashes. The nation is grippingly watching a survivor name names, and they are waiting to see what you do about it.',
      approvalByGroup: {
        ...state.approvalByGroup,
        maga_base: state.approvalByGroup.maga_base + 1,
        independents: Math.min(85, state.approvalByGroup.independents + 5),
        senate_republicans: state.approvalByGroup.senate_republicans - 3,
        republicans: state.approvalByGroup.republicans,
      },
    },
  }),

  // ═════════════════════════════════════════════════════════════════════
  // CONCLUSIVE ENDINGS
  // ═════════════════════════════════════════════════════════════════════

  // ── lev_power_fall: Leverage play discovered — impeachment/resign ──
  'lev_power_fall': (state) => ({
    narrative: `It all officially ends on a cold, overcast Tuesday. The House Judiciary Committee forcefully votes 24-17 to open a formal, expedited impeachment inquiry. The vote is stunningly bipartisan—four prominent Republicans cross the aisle, their faces grim, their public statements brief and devastating. "The evidence is overwhelming and deeply saddening," says the committee chair, a conservative woman from Michigan who once fiercely campaigned for you in the Rust Belt. 

The evidence, as it happens, is undeniably damning: it consists of three pristine audio recordings, sixteen highly classified documents leaked to the press, and the devastating sworn testimony of your own former Attorney General, who kept meticulous, devastating notes of every shadowed conversation. 

The Chief of Staff resigned last week, slipping out the side door of the West Wing to avoid the cameras. The Senior Strategist was fired yesterday—or loudly quit, depending on whose frantic version you choose to believe. The Vice President has not set foot in the Oval Office in eleven agonizing days. The Executive Mansion feels cavernous and empty. The historical portraits on the walls feel incredibly heavy, silently judging the ruin of your administration. 

The Resolute Desk, the very same desk where you first read the Epstein files and arrogantly saw leverage instead of justice, now holds a single, crisp manila folder: a neatly drafted letter of presidential resignation, prepared by your fiercely expensive personal attorney, that you have read four times without signing. 

Outside, the perimeter of Pennsylvania Avenue is lined with exhausted protestors. Some carry massive signs that say IMPEACH. Others carry defiant signs that say PARDON. But surprisingly, neither group is particularly large. The country, you slowly, painfully realize, is not angry anymore. It is simply, profoundly tired.`,
    speakerLines: [
      { character: 'Vice President', line: `Mr. President, I am calling you strictly out of respect for the office, not the man. The Cabinet has been in continuous communication since last night. I strongly urge you to consider your remaining options before the Senate trial begins. There is still a narrow way to leave with some shred of dignity.` },
      { character: 'Chief of Staff', line: `I submitted my resignation because I could not, in good conscience, continue to serve. I fully bear responsibility for what I enabled here. I will be cooperating fully with the Judiciary committee.` },
      { character: 'Senior Strategist', line: `They got you because you stopped being bold when it counted. You hesitated. You apologized. You flinched. And they smelled the blood in the water. History will judge their cowardice, not your ambition.` },
      { character: 'Senate Majority Leader', line: `I don't have the votes to save you in a trial, sir. Even if I did, I wouldn't whip them. It's over. Please, for the good of the republic, sign the letter.` },
      { character: 'NYT Reporter', line: `With four members of your own party voting for the impeachment inquiry, and your Cabinet reportedly discussing the 25th Amendment, will you resign by the end of the week?` }
    ],
    ticker: [
      { id: 'lpf_1', source: 'AP', headline: 'BREAKING: House Judiciary Committee aggressively opens formal impeachment inquiry with stunning bipartisan support', urgency: 'breaking', requiresResponse: false },
      { id: 'lpf_2', source: 'NYT', headline: 'Inside the catastrophic collapse: How the ruthless Epstein leverage strategy completely unraveled a presidency', urgency: 'high', requiresResponse: false },
      { id: 'lpf_3', source: 'CNN', headline: 'Vice President, Cabinet in deep, ongoing discussions as historic impeachment inquiry formally begins', urgency: 'breaking', requiresResponse: false },
      { id: 'lpf_4', source: 'Fox News', headline: 'Political establishment completes ruthless takedown of outsider President in highly partisan witch hunt', urgency: 'high', requiresResponse: false },
      { id: 'lpf_5', source: 'Reuters', headline: 'Global markets broadly rally on expectation of imminent "political resolution" and stability in Washington', urgency: 'medium', requiresResponse: false },
      { id: 'lpf_6', source: 'Truth Social', headline: 'THE GREATEST STEAL IN AMERICAN HISTORY! THEY ARE OVERTHROWING YOUR PRESIDENT!', urgency: 'medium', requiresResponse: false }
    ],
    choices: [],
    stateUpdates: {
      turn: state.turn + 1,
      date: 'June 15, 2025',
      approvalRating: 22,
      legalExposure: 95,
      crisisLevel: 'constitutional' as const,
      currentSceneTitle: 'The Fall',
      currentBriefing: 'The impeachment inquiry is open. The evidence is devastatingly damning. The dark leverage that was supposed to make you utterly untouchable has made you the most politically vulnerable president since Nixon.',
      
      outcome: 'impeached' as const,
      approvalByGroup: {
        maga_base: 38,
        independents: 12,
        senate_republicans: 18,
        republicans: 25,
      },
      advisors: state.advisors.map(a =>
        a.id === 'cos' ? { ...a, loyalty: 'resigned' as const, influence: 0, notes: [...a.notes, 'Resigned. Cooperating with investigators.'] } :
        a.id === 'strat' ? { ...a, loyalty: 'resigned' as const, influence: 0, notes: [...a.notes, 'Fired. Publicly defending the President on cable news.'] } :
        a.id === 'vp' ? { ...a, loyalty: 'plotting' as const, notes: [...a.notes, 'Preparing for succession. Distancing from administration.'] } :
        a
      ),
    },
  }),

  // ── lev_power_win: Leverage worked — dark victory ──────────────────
  'lev_power_win': (state) => ({
    narrative: `Six months later, the signature tax bill is permanently enshrined into law. The massive, highly contentious trade deal with Britain was signed—quietly, aggressively, on terms entirely dictated from Washington. The three rebellious senators who originally threatened defection now vote in absolute lockstep with the White House, their eyes constantly carrying the dull, terrified compliance of men who have been brutally broken by a secret they cannot ever escape. 

The Senior Strategist enthusiastically calls it "effective governance." The Chief of Staff grimly calls it "institutional stability." The Vice President calls it absolutely nothing, because the Vice President no longer speaks to you in private unless cameras are explicitly present. 

The administration is deeply, profoundly feared. Complex bills pass with terrifying speed. Controversial nominations clear the Senate without debate. Foreign leaders nervously take your calls on the very first ring, terrified of what you might have on them. 

But the West Wing is a suffocating, joyless place. Staff turnover has reached catastrophic, historic levels. Young, brilliant aides who arrived with bright idealism leave after three months with ironclad Non-Disclosure Agreements and hollow stares. The press corps, entirely unable to definitively prove what they strongly suspect, has settled into a grim, watchful, permanent hostility. 

You sit alone in the Oval Office some evenings and just listen to the building. It is quiet. It is quiet in a way that immense power should not be quiet. You won the game. You beat the establishment. But the question—the one that violently visits at 3:00 AM, the one you have entirely stopped trying to answer—is exactly what you won, and what piece of your soul you traded to get it.`,
    speakerLines: [
      { character: 'Chief of Staff', line: `The legislative agenda is perfectly on track. Nominations are rapidly clearing at a record pace. Foreign policy objectives are being met unconditionally. On paper, sir, this is the most effective presidency in a generation. I just wish it felt like something worth celebrating.` },
      { character: 'Senior Strategist', line: `You did what no one else in this weak town had the stomach to do, and now they absolutely hate you for it. That is the necessary price of raw power. Every truly great president paid it. The difference is you know the cost, and you paid it anyway.` },
      { character: 'Vice President', line: `I will serve out this term because I swore a sacred oath to the Constitution. But I want you to know, directly from me: I will never run on this record. And when I write my memoir, I will tell the absolute truth about what happened in this room.` },
      { character: 'Senate Majority Leader', line: `We passed the bill. We confirmed your judges. You have what you want. Please, just don't ever call my personal cell phone again.` },
      { character: 'NYT Reporter', line: `Despite unprecedented legislative success, administration turnover is at an all-time high. Why are so many people fleeing your White House, Mr. President?` }
    ],
    ticker: [
      { id: 'lpw_1', source: 'AP', headline: 'Administration officially marks six months of unbroken, unprecedented legislative success, highest in modern era', urgency: 'medium', requiresResponse: false },
      { id: 'lpw_2', source: 'NYT', headline: 'The incredibly quiet White House: Inside the most remarkably effective — and deeply feared — presidency in decades', urgency: 'high', requiresResponse: false },
      { id: 'lpw_3', source: 'CNN', headline: 'Staff turnover hits historic highs as West Wing culture is widely described as "paranoid and toxic"', urgency: 'medium', requiresResponse: false },
      { id: 'lpw_4', source: 'Fox News', headline: 'President delivers on every single campaign promise — liberal critics completely silenced by undeniable results', urgency: 'medium', requiresResponse: false },
      { id: 'lpw_5', source: 'Reuters', headline: 'US global diplomatic influence at decade high, analysts say, but nervously ask "at what long-term cost?"', urgency: 'low', requiresResponse: false },
      { id: 'lpw_6', source: 'Truth Social', headline: 'WE ARE WINNING SO MUCH! THE SWAMP IS DRAINED! GREATEST ECONOMY EVER!', urgency: 'medium', requiresResponse: false }
    ],
    choices: [],
    stateUpdates: {
      turn: state.turn + 1,
      date: 'July 28, 2025',
      approvalRating: 44,
      legalExposure: 55,
      crisisLevel: 'elevated' as const,
      currentSceneTitle: 'The Cost of Power',
      currentBriefing: 'You ruthlessly consolidated power. The agenda is advancing. The government runs with fearful, brutal efficiency. But the presidency has become something dark — a relentless machine of leverage and silence. You won. You know exactly what it cost.',
      
      outcome: 'term_complete' as const,
      approvalByGroup: {
        maga_base: 78,
        independents: 28,
        senate_republicans: 62,
        republicans: 65,
      },
      advisors: state.advisors.map(a =>
        a.id === 'vp' ? { ...a, loyalty: 'wavering' as const, notes: [...a.notes, 'Serving out term. Will not run on this record. Planning memoir.'] } :
        a.id === 'strat' ? { ...a, loyalty: 'loyal' as const, influence: 90, notes: [...a.notes, 'Architect of the strategy. Fully committed.'] } :
        a
      ),
    },
  }),

  // ── lev_redemption: Transparency restored trust ────────────────────
  'lev_redemption': (state) => ({
    narrative: `Spring arrives in Washington with blooming cherry blossoms and something absolutely no one expected to see in this cynical city: genuine, palpable hope. 

The presidential commission has finally issued its highly anticipated preliminary report, fearlessly naming names and explicitly recommending severe federal prosecutions. The AG has already secured three major indictments, including a wildly popular former cabinet secretary and a deeply entrenched federal judge who resigned rather than face a humiliating public trial. Elena Vasquez testified before a joint session of Congress and received a tearful, ten-minute standing ovation from both sides of the aisle. 

Politically, the legislative agenda is stalled. You lost the Senior Strategist, you lost your most ruthless Senate enforcers, and you completely lost the dark, hovering fear that once moved votes. But the public polls tell a wildly different story. Your approval rating among vital independents has skyrocketed to levels not seen since the first honeymoon month of your presidency. College campuses, which once passionately burned your effigy, are now holding massive teach-ins about your "transparency doctrine." A prominent Republican governor in Ohio—a woman who had never said a single kind word about your administration—openly calls the commission "a breathtaking model for democratic accountability." 

The Oval Office feels incredibly, physically lighter. The stoic portraits of Lincoln and Washington no longer seem to judge your every move. Or perhaps you have simply stopped fearing their judgment, knowing you finally made the brutally hard, righteous choice. The Chief of Staff walks in, brings you a black coffee, smiles tiredly, and says something he has not sincerely said in months: "Good morning, Mr. President."`,
    speakerLines: [
      { character: 'Attorney General', line: `Three major indictments secured, two more pending by Friday. The commission report gives us an airtight roadmap for prosecutions that could take years, but the legal foundation is rock solid. This is exactly what blind justice looks like when it is done right.` },
      { character: 'Chief of Staff', line: `The legislative agenda is significantly behind schedule, but the political fundamentals are incredibly sound. Your approval among independents is the highest of any president since Eisenhower. We can rebuild the coalition—it will just take time and honest, grueling work.` },
      { character: 'Vice President', line: `Sir, I owe you a profound, personal apology. When you burned that list and released the files, I thought you were being incredibly naive. I was entirely wrong. You were being a President.` },
      { character: 'Secretary of State', line: `Allied leaders are privately expressing immense respect for how you handled the files. It has given us a massive boost in soft power. America looks like a country that cleans up its own messes.` },
      { character: 'NYT Reporter', line: `Mr. President, with your approval ratings surging among independents but your legislative agenda stalled, do you believe transparency was worth the steep political cost?` }
    ],
    ticker: [
      { id: 'lr_1', source: 'AP', headline: 'Presidential commission issues devastating report: 14 explicit referrals for criminal prosecution from Epstein files', urgency: 'high', requiresResponse: false },
      { id: 'lr_2', source: 'NYT', headline: 'The Transparency President: How a catastrophic political crisis organically became a defining doctrine', urgency: 'medium', requiresResponse: false },
      { id: 'lr_3', source: 'CNN', headline: 'Historic Poll: Presidential approval among crucial independents hits astonishing 58%, highest in modern era', urgency: 'medium', requiresResponse: false },
      { id: 'lr_4', source: 'Fox News', headline: 'Skeptical critics fiercely question whether commission results justify the massive political cost to the agenda', urgency: 'medium', requiresResponse: false },
      { id: 'lr_5', source: 'Reuters', headline: 'Stunned European allies openly praise US accountability model, actively consider similar transparent frameworks', urgency: 'low', requiresResponse: false },
      { id: 'lr_6', source: 'Truth Social', headline: 'WE DRAINED THE SWAMP AND THE PEOPLE LOVE IT! HONESTY WINS!', urgency: 'medium', requiresResponse: false }
    ],
    choices: [],
    stateUpdates: {
      turn: state.turn + 1,
      date: 'April 15, 2025',
      approvalRating: 52,
      legalExposure: 12,
      crisisLevel: 'routine' as const,
      currentSceneTitle: 'Redemption',
      currentBriefing: 'You bravely chose radical transparency over dark power, and the country rewarded you for it. The agenda is much slower. The victories are far quieter. But the presidency genuinely means something again.',
      
      outcome: 'term_complete' as const,
      approvalByGroup: {
        maga_base: 45,
        independents: 58,
        senate_republicans: 42,
        republicans: 48,
      },
      advisors: state.advisors.map(a =>
        a.id === 'ag' ? { ...a, loyalty: 'loyal' as const, influence: 85, notes: [...a.notes, 'Leading prosecution effort. National profile rising.'] } :
        a.id === 'cos' ? { ...a, loyalty: 'loyal' as const, notes: [...a.notes, 'Renewed commitment. Relationship with President restored.'] } :
        a.id === 'vp' ? { ...a, loyalty: 'loyal' as const, notes: [...a.notes, 'Publicly apologized. Genuinely moved by the outcome.'] } :
        a
      ),
    },
  }),

  // ── lev_isolation: International blackmail — allied isolation ───────
  'lev_isolation': (state) => ({
    narrative: `The massive, glowing digital map on the Situation Room wall tells the devastating story far better than any lengthy intelligence briefing could. Red pins mark entirely hostile or formally suspended diplomatic relationships: London, Canberra, Ottawa, Berlin, Paris. Yellow pins mark deeply strained, volatile ones: Tokyo, Seoul, Rome. Green pins—the allies, the willing—are vanishingly few and deeply uncomfortable: Riyadh, Ankara, Budapest. 

The vaunted Five Eyes alliance is functionally dead and buried. NATO continues to exist solely on paper, but vital Article 5 consultations have been suspended indefinitely after the UK blatantly shared the recorded blackmail phone call with key alliance partners. The French president gave a fiery, historic speech at the Sorbonne explicitly calling America "a once-great nation currently led by a man utterly unworthy of its history." The German chancellor abruptly cancelled a planned state visit. The Canadian PM recalled his ambassador to Washington for the third time in a month. 

At home, the sprawling defense establishment is in open, unprecedented revolt. A blistering open letter signed by forty-three respected retired generals and admirals calls your catastrophic diplomatic collapse "the single greatest self-inflicted wound to American global security since Vietnam." 

The intelligence community is desperately operating with one hand violently tied behind its back—critical signals intelligence coverage has degraded by an estimated 40% without Five Eyes cooperation. You sit silently at the head of the Situation Room table and stare at the red pins on the map. The most powerful nation on earth has never, in its entire history, been more profoundly alone.`,
    speakerLines: [
      { character: 'Chief of Staff', line: `The CIA Director has just submitted a formal, highly classified assessment: catastrophic intelligence coverage gaps are actively creating blind spots in three volatile theaters. We lost a key asset in Yemen last week simply because we did not have the British signals intelligence to protect them. This is not abstract anymore. People are dying.` },
      { character: 'Vice President', line: `Mr. President, forty-three retired flag officers have signed a public letter calling this the greatest diplomatic failure in modern American history. I cannot defend this in public. I will not defend this.` },
      { character: 'Senior Strategist', line: `The old, weak alliances were explicitly built for a world that simply no longer exists! We are forcefully building something completely new—transactional relationships, America first in hard fact, not just empty slogan. History will absolutely vindicate this.` },
      { character: 'Secretary of State', line: `I am out of options, sir. I have no leverage left in Europe. We are a pariah state in the capitals of our oldest friends.` },
      { character: 'NYT Reporter', line: `Mr. President, how do you respond to the forty-three retired generals who say your foreign policy is a direct threat to American national security?` }
    ],
    ticker: [
      { id: 'li_1', source: 'Reuters', headline: 'BREAKING: NATO suspends Article 5 consultations with US; alliance "in profound crisis," Secretary General admits', urgency: 'breaking', requiresResponse: false },
      { id: 'li_2', source: 'AP', headline: 'Forty-three retired military leaders call unprecedented diplomatic collapse "greatest self-inflicted wound since Vietnam"', urgency: 'high', requiresResponse: false },
      { id: 'li_3', source: 'NYT', headline: 'US Intelligence coverage severely degraded 40% without Five Eyes, classified assessment finds', urgency: 'high', requiresResponse: false },
      { id: 'li_4', source: 'CNN', headline: 'French President: America is currently "led by a man utterly unworthy of its history"', urgency: 'high', requiresResponse: false },
      { id: 'li_5', source: 'Fox News', headline: 'President fearlessly reshapes global order: "America does not need permission to lead from weak European elites"', urgency: 'medium', requiresResponse: false },
      { id: 'li_6', source: 'Truth Social', headline: 'THE GENERALS ARE PART OF THE SWAMP! WE DON\'T NEED EUROPE! AMERICA FIRST!', urgency: 'medium', requiresResponse: false }
    ],
    choices: [],
    stateUpdates: {
      turn: state.turn + 1,
      date: 'May 20, 2025',
      approvalRating: 33,
      legalExposure: 48,
      crisisLevel: 'critical' as const,
      currentSceneTitle: 'Alone',
      currentBriefing: 'The Western alliance is entirely shattered. Vital intelligence is severely degraded. The military establishment has fundamentally turned against you. America stands completely alone — powerful, dangerously isolated, and vastly diminished.',
      
      outcome: 'term_complete' as const,
      approvalByGroup: {
        maga_base: 72,
        independents: 18,
        senate_republicans: 30,
        republicans: 40,
      },
      foreignRelations: state.foreignRelations.map(r =>
        ['United Kingdom', 'Canada', 'Australia'].includes(r.country) ? { ...r, relationship: 'hostile' as const } :
        ['France', 'Germany', 'Japan'].includes(r.country) ? { ...r, relationship: 'strained' as const } :
        r
      ),
      advisors: state.advisors.map(a =>
        a.id === 'vp' ? { ...a, loyalty: 'resigned' as const, notes: [...a.notes, 'Publicly broke with the President. Refuses to defend foreign policy.'] } :
        a.id === 'strat' ? { ...a, loyalty: 'loyal' as const, influence: 95, notes: [...a.notes, 'Last true believer. Convinced history will vindicate the strategy.'] } :
        a
      ),
    },
  }),

  // ── lev_resignation: Advisors abandon ship — president resigns ─────
  'lev_resignation': (state) => ({
    narrative: `The resignations come in a brutally swift cascade that the press will forever later call "the Tuesday Massacre." 

The Chief of Staff goes first, at precisely 8:00 AM, handing you a crisp three-line letter that manages to be both perfectly respectful and devastatingly damning. The Attorney General follows at 9:15 AM, though his resignation was submitted quietly weeks ago and only made public now for maximum damage. 

The Vice President does not resign—constitutionally, he cannot—but at exactly 11:00 AM he holds a somber press conference in the Eisenhower Executive Office Building, just fifteen feet from the West Wing, and firmly says the words that officially end your presidency: "I can no longer, in good conscience, vouch for the basic judgment or moral character of this administration." 

By noon, the Senate Majority Leader—the pragmatic man who has defended you through every crisis, every brutal scandal, every panicked midnight call—walks slowly to the Senate floor and says simply, "The President should strongly consider what is best for the immediate healing of the country." 

You know exactly what that means. You have seen it before, in grainy, black-and-white footage from August 1974, when Barry Goldwater walked grimly into the Oval Office and told Richard Nixon that the votes were absolutely not there. 

The votes are not there. The leverage failed. 

You sit alone at the Resolute Desk and pick up a heavy fountain pen. The letter is agonizingly short. "I hereby resign the office of President of the United States." Your hand shakes only once as you sign it. The deep hum of Marine One echoes outside on the South Lawn, waiting to take you away.`,
    speakerLines: [
      { character: 'Vice President', line: `I take absolutely no satisfaction in this. None. I will serve this nation as best I can in the days ahead. And I will pray for you, Mr. President — sincerely and without reservation.` },
      { character: 'Chief of Staff', line: `It was a profound honor to serve, sir. I mean that. The honor was very real, even when the decisions were tragically not. I am deeply sorry it ended this way.` },
      { character: 'Senate Majority Leader', line: `I spent every single bit of political capital I had defending this presidency from its own worst instincts. I have absolutely nothing left. The party desperately needs to heal. The country needs to heal. It is time.` },
      { character: 'Senior Strategist', line: `They won. The swamp won. You played their game by their rules and they crushed you. Remember that when you're writing the book.` },
      { character: 'NYT Reporter', line: `Mr. President, do you have any final message for the American people before you board Marine One?` }
    ],
    ticker: [
      { id: 'lrs_1', source: 'AP', headline: 'BREAKING: President of the United States officially resigns effective noon tomorrow in historic, unprecedented collapse', urgency: 'breaking', requiresResponse: false },
      { id: 'lrs_2', source: 'NYT', headline: 'The second resignation: How the explosive Epstein files completely brought down a modern presidency', urgency: 'breaking', requiresResponse: false },
      { id: 'lrs_3', source: 'CNN', headline: 'Vice President to be rapidly sworn in as 48th President of the United States in emergency ceremony', urgency: 'breaking', requiresResponse: false },
      { id: 'lrs_4', source: 'Fox News', headline: 'Deep state successfully claims its prize: Outsider President forcefully pushed out by relentless establishment conspiracy', urgency: 'high', requiresResponse: false },
      { id: 'lrs_5', source: 'Reuters', headline: 'Global markets surge massively on news of presidential resignation; weary allies express cautious relief', urgency: 'high', requiresResponse: false },
      { id: 'lrs_6', source: 'Truth Social', headline: 'THE ELECTION WAS STOLEN AGAIN! THE DEEP STATE COLD COUP IS COMPLETE!', urgency: 'medium', requiresResponse: false }
    ],
    choices: [],
    stateUpdates: {
      turn: state.turn + 1,
      date: 'March 22, 2025',
      approvalRating: 19,
      legalExposure: 82,
      crisisLevel: 'constitutional' as const,
      currentSceneTitle: 'Resignation',
      currentBriefing: 'The presidency is over. The fatal letter is signed. Tomorrow, someone else will sit at this desk. Marine One is waiting on the South Lawn.',
      
      outcome: 'resigned' as const,
      approvalByGroup: {
        maga_base: 41,
        independents: 8,
        senate_republicans: 12,
        republicans: 20,
      },
      advisors: state.advisors.map(a =>
        a.id === 'cos' ? { ...a, loyalty: 'resigned' as const, influence: 0, notes: [...a.notes, 'Resigned. Three-line letter. Respectful but final.'] } :
        a.id === 'ag' ? { ...a, loyalty: 'resigned' as const, influence: 0, notes: [...a.notes, 'Resignation made public. Expected to testify.'] } :
        a.id === 'vp' ? { ...a, loyalty: 'resigned' as const, notes: [...a.notes, 'Preparing for succession. Will be sworn in tomorrow.'] } :
        a.id === 'strat' ? { ...a, loyalty: 'resigned' as const, influence: 0, notes: [...a.notes, 'Last to leave the building. Said nothing.'] } :
        a
      ),
    },
  }),
};
